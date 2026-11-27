"use server";

import { headers } from "next/headers";
import { z } from "zod";
import { prisma } from "@/lib/prisma";
import { getActor } from "@/lib/authz";
import { assertRateLimit, RateLimitError } from "@/lib/rate-limit";
import { ipActorKey } from "@/lib/rate-limit-actor";
import { isCommentTargetValid, collaborationIdForTarget } from "@/lib/comments/target";
import { authorizeCollab } from "@/lib/collaboration/service";
import { moderateBody } from "@/lib/comments/moderation";
import { verifyTurnstile, turnstileConfigured } from "@/lib/turnstile";
import { isCommentTargetType, isWorkspaceCommentTarget } from "@/lib/comments/types";
import { sanitizeCommentRich, extractPlainText } from "@/lib/comments/rich";
import { parseMentions } from "@/lib/comments/mentions";
import { createNotification } from "@/lib/notifications/service";
import { emitLifecycle } from "@/lib/notifications/emit";
import type { CommentStatus, CommentTargetType } from "@/generated/prisma";
import { captureAfterResponse } from "@/lib/analytics/server";

/**
 * Best-effort engagement fan-out after a visible comment is created:
 *  - resolve @mentions to users, store Mention rows, notify them
 *  - notify the parent comment's author of a reply
 */
async function fanOutEngagement(params: {
  commentId: string;
  authorId: string;
  body: string;
  parentId: string | null;
}): Promise<void> {
  // Mentions
  const usernames = parseMentions(params.body);
  if (usernames.length > 0) {
    const users = await prisma.user.findMany({
      where: { username: { in: usernames } },
      select: { id: true },
    });
    for (const u of users) {
      if (u.id === params.authorId) continue;
      await prisma.mention.create({
        data: { commentId: params.commentId, mentionedUserId: u.id },
      }).catch(() => {}); // unique [commentId, mentionedUserId]
      await createNotification({
        recipientId: u.id,
        type: "MENTION",
        actorId: params.authorId,
        entityType: "comment",
        entityId: params.commentId,
        snippet: params.body.slice(0, 280),
      });
    }
  }

  // Reply notification to the parent author
  if (params.parentId) {
    const parent = await prisma.comment.findUnique({
      where: { id: params.parentId },
      select: { authorId: true },
    });
    if (parent?.authorId && parent.authorId !== params.authorId) {
      await createNotification({
        recipientId: parent.authorId,
        type: "COMMENT_REPLY",
        actorId: params.authorId,
        entityType: "comment",
        entityId: params.commentId,
        snippet: params.body.slice(0, 280),
      });
    }
  }
}


/**
 * For a comment on a workspace target: is the actor still allowed to take part
 * (collab:comment), and is the workspace members-only? Non-workspace targets
 * pass through. Removed members must not keep editing or reacting by id.
 */
async function workspaceGate(
  targetType: string | null | undefined,
  targetId: string | null | undefined
): Promise<{ ok: true; privateWorkspace: boolean } | { ok: false }> {
  if (!targetType || !targetId || !isWorkspaceCommentTarget(targetType)) return { ok: true, privateWorkspace: false };
  const collaborationId = await collaborationIdForTarget(targetType, targetId);
  if (!collaborationId) return { ok: false };
  try {
    await authorizeCollab(collaborationId, "collab:comment");
  } catch {
    return { ok: false };
  }
  const collab = await prisma.collaboration.findUnique({ where: { id: collaborationId }, select: { visibility: true } });
  return { ok: true, privateWorkspace: collab?.visibility === "MEMBERS" };
}

const baseSchema = z.object({
  targetType: z.string().refine(isCommentTargetType, "Invalid target type"),
  targetId: z.string().min(1).max(256),
  parentId: z.string().cuid().optional(),
  body: z.string().trim().max(4000).default(""),
  page: z.number().int().positive().optional(),
  // Anonymous-only fields. No email is collected: anonymous comments never
  // notify, the address was never displayed, and holding it would create PII
  // unreachable by export/erasure (GDPR data minimization).
  authorName: z.string().trim().min(1).max(80).optional(),
  turnstileToken: z.string().optional(),
  // Optional rich body (Portable Text). Sanitized server-side; the plain
  // `body` is re-derived from it so moderation/@mentions never diverge.
  bodyRich: z.unknown().optional(),
});

export type PostCommentInput = z.infer<typeof baseSchema>;

export type PostCommentResult =
  | { ok: true; status: CommentStatus; id: string; held: boolean }
  | { ok: false; error: string; code?: "RATE_LIMIT" | "BLOCKED" | "TURNSTILE" | "TARGET" | "VALIDATION" | "DEPTH" };

/**
 * Post a comment. Pipeline:
 *  1. validate input
 *  2. rate-limit (anon ≪ authed) BEFORE any external call
 *  3. anonymous → require Turnstile (fail closed if unconfigured)
 *  4. validate the target is public (GROQ/DB), cached
 *  5. enforce one-level nesting
 *  6. wordlist: block → REMOVED_BY_MOD (never shown); review/anon → PENDING; else VISIBLE
 */
export async function postComment(input: PostCommentInput): Promise<PostCommentResult> {
  const parsed = baseSchema.safeParse(input);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid input", code: "VALIDATION" };
  }
  const data = parsed.data;

  // Rich bodies: sanitize (text-level marks + safe links only) and make the
  // plain body the extraction of the rich one — one source of truth.
  const rich = data.bodyRich !== undefined ? sanitizeCommentRich(data.bodyRich) : null;
  const body = rich ? extractPlainText(rich) : data.body;
  if (!body.trim()) return { ok: false, error: "Comment cannot be empty", code: "VALIDATION" };

  const actor = await getActor();
  const isAnon = !actor;

  // 2. rate-limit
  // Anonymous key is the hashed client IP (audit M5): it used to be a hash of
  // `authorName`, which the caller picks, so every new display name was a fresh
  // 3-per-10-minutes budget. The IP is the one thing a browser cannot rotate
  // per request; hashing keeps the raw address out of the rate-limit store.
  const actorKey = actor?.id ?? ipActorKey(await headers());
  try {
    await assertRateLimit(actorKey, "comment:create", {
      limit: isAnon ? 3 : 20,
      windowSeconds: isAnon ? 600 : 300,
    });
  } catch (e) {
    if (e instanceof RateLimitError) return { ok: false, error: "Too many comments — please wait a bit.", code: "RATE_LIMIT" };
    throw e;
  }

  // 3. anonymous gate
  if (isAnon) {
    if (!data.authorName) return { ok: false, error: "Please add your name.", code: "VALIDATION" };
    if (!turnstileConfigured()) {
      return { ok: false, error: "Anonymous commenting is currently unavailable. Please sign in.", code: "TURNSTILE" };
    }
    const human = await verifyTurnstile(data.turnstileToken);
    if (!human) return { ok: false, error: "Verification failed. Please try again.", code: "TURNSTILE" };
  }

  // 4. target validity
  const validTarget = await isCommentTargetValid(data.targetType as CommentTargetType, data.targetId);
  if (!validTarget) return { ok: false, error: "This content is no longer available for comments.", code: "TARGET" };

  // 4b. Collaboration targets require membership permission to comment — the
  // workspace's visibility/role rules, not just "the thread exists".
  let privateWorkspace = false;
  if (isWorkspaceCommentTarget(data.targetType)) {
    const collaborationId = await collaborationIdForTarget(data.targetType, data.targetId);
    if (!collaborationId) return { ok: false, error: "Not available.", code: "TARGET" };
    try {
      await authorizeCollab(collaborationId, "collab:comment");
    } catch {
      return { ok: false, error: "You don't have permission to comment here.", code: "TARGET" };
    }
    const collab = await prisma.collaboration.findUnique({
      where: { id: collaborationId },
      select: { visibility: true },
    });
    privateWorkspace = collab?.visibility === "MEMBERS";
  }

  // 5. one-level nesting
  let depth = 0;
  if (data.parentId) {
    const parent = await prisma.comment.findUnique({
      where: { id: data.parentId },
      select: { depth: true, targetType: true, targetId: true },
    });
    if (!parent || parent.targetType !== data.targetType || parent.targetId !== data.targetId) {
      return { ok: false, error: "Invalid reply target.", code: "TARGET" };
    }
    if (parent.depth >= 1) {
      return { ok: false, error: "Replies can only go one level deep.", code: "DEPTH" };
    }
    depth = 1;
  }

  // 6. moderation
  const verdict = await moderateBody(body);
  let status: CommentStatus;
  if (verdict.tier === "block") {
    status = "REMOVED_BY_MOD";
  } else if (isAnon || (verdict.tier === "review" && !privateWorkspace)) {
    // A members-only workspace is a team's own room: its messages aren't
    // public, so the "hold for review" tier would only stall a conversation
    // among signed-in members. Block-tier terms still never show.
    status = "PENDING";
  } else {
    status = "VISIBLE";
  }

  const created = await prisma.comment.create({
    data: {
      targetType: data.targetType as CommentTargetType,
      targetId: data.targetId,
      parentId: data.parentId ?? null,
      depth,
      authorId: actor?.id ?? null,
      authorName: isAnon ? data.authorName : null,
      body,
      bodyRich: rich ?? undefined,
      status,
      page: data.page ?? null,
      flags:
        verdict.tier === "block"
          ? { create: { reason: "BLOCKWORD", term: verdict.term } }
          : verdict.tier === "review"
            ? { create: { reason: "WORDLIST", term: verdict.term } }
            : undefined,
    },
    select: { id: true, status: true },
  });

  // A blocked comment is silently dropped from the author's view too — tell them
  // it didn't meet guidelines rather than confirming a post.
  if (created.status === "REMOVED_BY_MOD") {
    return { ok: false, error: "Your comment couldn't be posted as it may violate the community guidelines.", code: "BLOCKED" };
  }

  // Engagement: mentions + reply notifications (only for visible comments, and
  // only for signed-in authors — anonymous comments don't notify). Best-effort.
  if (created.status === "VISIBLE" && actor) {
    await fanOutEngagement({
      commentId: created.id,
      authorId: actor.id,
      body,
      parentId: data.parentId ?? null,
    }).catch(() => {});

    // X3: a reply in a workspace thread notifies everyone in that thread
    // (creator + prior commenters), not just the parent-comment author.
    if (data.targetType === "collaborationThread") {
      const [thread, priorAuthors] = await Promise.all([
        prisma.collaborationThread.findUnique({
          where: { id: data.targetId },
          select: { title: true, createdById: true, collaborationId: true },
        }),
        prisma.comment.findMany({
          where: { targetType: "collaborationThread", targetId: data.targetId, authorId: { not: null } },
          select: { authorId: true },
          distinct: ["authorId"],
        }),
      ]);
      if (thread) {
        await emitLifecycle({
          kind: "thread_reply",
          participantIds: [thread.createdById, ...priorAuthors.map((c) => c.authorId!)].filter((id) => id !== actor.id),
          actorId: actor.id,
          collaborationId: thread.collaborationId,
          threadId: data.targetId,
          threadTitle: thread.title,
        });
      }
    }

    // A comment on a task reaches whoever is on it: the assignee and anyone
    // who commented there before (never the author themself).
    if (data.targetType === "collaborationTask") {
      const [task, priorAuthors] = await Promise.all([
        prisma.task.findUnique({
          where: { id: data.targetId },
          select: { title: true, assigneeId: true, stage: { select: { plan: { select: { collaborationId: true } } } } },
        }),
        prisma.comment.findMany({
          where: { targetType: "collaborationTask", targetId: data.targetId, authorId: { not: null }, id: { not: created.id } },
          select: { authorId: true },
          distinct: ["authorId"],
        }),
      ]);
      if (task) {
        // Someone already @mentioned in this comment hears about it once, as a mention.
        // (Same lookup fanOutEngagement uses, so the two agree on who that is.)
        const mentioned = parseMentions(body);
        const mentionedIds = mentioned.length
          ? (await prisma.user.findMany({ where: { username: { in: mentioned } }, select: { id: true } })).map((u) => u.id)
          : [];
        await emitLifecycle({
          kind: "task_comment",
          participantIds: [task.assigneeId, ...priorAuthors.map((c) => c.authorId)]
            .filter((id): id is string => !!id && id !== actor.id && !mentionedIds.includes(id)),
          actorId: actor.id,
          collaborationId: task.stage.plan.collaborationId,
          taskId: data.targetId,
          taskTitle: task.title,
        });
      }
    }
  }

  captureAfterResponse({
      event: "comment_posted",
      distinctId: actor?.id,
      properties: {
        target_kind: data.targetType,
        anonymous: isAnon,
        has_mentions: parseMentions(body).length > 0,
        is_reply: Boolean(data.parentId),
      },
    });

  return {
    ok: true,
    id: created.id,
    status: created.status,
    held: created.status === "PENDING",
  };
}

// --- edit / delete / react / report ------------------------------------------

export async function editComment(
  id: string,
  body: string
): Promise<{ ok: true; held: boolean } | { ok: false; error: string }> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in to edit." };
  const trimmed = body.trim();
  if (trimmed.length < 1 || trimmed.length > 4000) return { ok: false, error: "Invalid length." };

  const existing = await prisma.comment.findUnique({
    where: { id },
    select: { authorId: true, status: true, targetType: true, targetId: true },
  });
  if (!existing || existing.authorId !== actor.id) return { ok: false, error: "Not permitted." };
  if (existing.status === "REMOVED_BY_MOD" || existing.status === "DELETED_BY_AUTHOR") {
    return { ok: false, error: "This comment can no longer be edited." };
  }
  const gate = await workspaceGate(existing.targetType, existing.targetId);
  if (!gate.ok) return { ok: false, error: "Not permitted." };

  // Re-run the wordlist on edit so an approved comment can't be edited into an
  // abusive one. Same rule as posting: in a members-only workspace the
  // "review" tier doesn't hold a message back from the team.
  const verdict = await moderateBody(trimmed);
  if (verdict.tier === "block") return { ok: false, error: "Your edit may violate the community guidelines." };
  const newStatus = verdict.tier === "review" && !gate.privateWorkspace ? "PENDING" : existing.status;

  await prisma.comment.update({
    where: { id },
    data: {
      body: trimmed,
      status: newStatus,
      ...(verdict.tier === "review" ? { flags: { create: { reason: "WORDLIST", term: verdict.term } } } : {}),
    },
  });
  return { ok: true, held: newStatus === "PENDING" };
}

export async function deleteComment(id: string): Promise<{ ok: boolean; error?: string }> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in." };
  const c = await prisma.comment.findUnique({
    where: { id },
    select: { authorId: true, _count: { select: { replies: true } } },
  });
  if (!c || c.authorId !== actor.id) return { ok: false, error: "Not permitted." };

  if (c._count.replies > 0) {
    // Tombstone: keep the row so the thread stays intact.
    await prisma.comment.update({ where: { id }, data: { status: "DELETED_BY_AUTHOR", body: "" } });
  } else {
    await prisma.comment.delete({ where: { id } });
  }
  return { ok: true };
}

export async function toggleReaction(
  commentId: string,
  emoji: string
): Promise<{ ok: boolean; error?: string }> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in to react." };
  if (emoji.length > 8) return { ok: false, error: "Invalid." };

  // Every new reaction writes a row and a notification to the comment author;
  // a loop over toggleReaction was an unbounded notification cannon. 60 per 5
  // minutes is far above a human clicking, far below a script.
  try {
    await assertRateLimit(actor.id, "comment:react", { limit: 60, windowSeconds: 300 });
  } catch (e) {
    if (e instanceof RateLimitError) return { ok: false, error: "Too many reactions — please slow down." };
    throw e;
  }

  const target = await prisma.comment.findUnique({
    where: { id: commentId },
    select: { authorId: true, targetType: true, targetId: true },
  });
  if (!target) return { ok: false, error: "Not available." };
  if (!(await workspaceGate(target.targetType, target.targetId)).ok) return { ok: false, error: "Not permitted." };

  const existing = await prisma.reaction.findUnique({
    where: { commentId_userId_emoji: { commentId, userId: actor.id, emoji } },
  });
  if (existing) {
    await prisma.reaction.delete({ where: { id: existing.id } });
  } else {
    await prisma.reaction.create({ data: { commentId, userId: actor.id, emoji } });
    captureAfterResponse({
      event: "reaction_added",
      distinctId: actor.id,
      properties: { target_kind: "comment", reaction: emoji },
    });
    // Notify the comment author (best-effort, skips self).
    if (target.authorId) {
      await createNotification({
        recipientId: target.authorId,
        type: "REACTION",
        actorId: actor.id,
        entityType: "comment",
        entityId: commentId,
      }).catch(() => {});
    }
  }
  return { ok: true };
}

export async function reportComment(
  commentId: string,
  reason: string
): Promise<{ ok: boolean; error?: string }> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in to report." };

  // Reports land in the staff moderation queue; a script could bury it. A
  // genuine reporter files a handful per session, not ten a minute.
  try {
    await assertRateLimit(actor.id, "comment:report", { limit: 10, windowSeconds: 600 });
  } catch (e) {
    if (e instanceof RateLimitError) return { ok: false, error: "Too many reports — please slow down." };
    throw e;
  }

  try {
    await prisma.commentReport.create({
      data: { commentId, reporterId: actor.id, reason: reason.slice(0, 500) },
    });
  } catch (err) {
    // unique [commentId, reporterId] — already reported; treat as success.
    // Only that case (Prisma P2002): a bare catch also swallowed connection
    // errors and told the reporter their report was filed when it was not.
    if ((err as { code?: string }).code !== "P2002") throw err;
  }
  return { ok: true };
}
