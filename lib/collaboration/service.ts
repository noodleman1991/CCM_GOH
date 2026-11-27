import "server-only";
import { cache } from "react";
import { prisma, safeQuery } from "@/lib/prisma";
import { getActor, isStaff } from "@/lib/authz";
import { canInCollab, type CollabAction } from "./authz";
import { getOutputSummaries, getOutputStatuses } from "@/lib/content/discovery";
import { mapSanityStatus, mergeOutputDocs, type EnrichedOutput, type OutputDoc } from "@/lib/collaboration/outputs";
import { emitLifecycle } from "@/lib/notifications/emit";
import type { CollaborationRole } from "@/generated/prisma";

/** Resolve the actor's membership role in a collaboration (null if not a member). */
export async function getMembershipRole(
  collaborationId: string,
  userId: string
): Promise<CollaborationRole | null> {
  const r = await safeQuery(() =>
    prisma.collaborationMember.findUnique({
      where: { collaborationId_userId: { collaborationId, userId } },
      select: { role: true },
    })
  );
  return r.success && r.data ? r.data.role : null;
}

/**
 * Authorize a collaboration action for the current actor. Throws on failure.
 * Loads the workspace visibility + the actor's membership and applies the
 * membership/staff rules from ./authz.
 */
export async function authorizeCollab(
  collaborationId: string,
  action: CollabAction
): Promise<{ actorId: string | null; role: CollaborationRole | null }> {
  const actor = await getActor();

  const r = await safeQuery(() =>
    prisma.collaboration.findUnique({
      where: { id: collaborationId },
      select: { visibility: true },
    })
  );
  if (!r.success || !r.data) throw new Error("Collaboration not found");

  const role = actor ? await getMembershipRole(collaborationId, actor.id) : null;
  const ok = canInCollab(action, {
    membershipRole: role,
    visibility: r.data.visibility,
    isStaff: isStaff(actor),
  });
  if (!ok) throw new Error("Forbidden");
  return { actorId: actor?.id ?? null, role };
}

/** Workspaces the user can see: their memberships + PUBLIC ones. */
export async function listVisibleCollaborations(userId: string | null) {
  const r = await safeQuery(() =>
    prisma.collaboration.findMany({
      where: {
        status: { not: "ARCHIVED" },
        OR: [
          { visibility: "PUBLIC" },
          ...(userId ? [{ members: { some: { userId } } }] : []),
        ],
      },
      orderBy: { updatedAt: "desc" },
      select: {
        id: true,
        title: true,
        description: true,
        visibility: true,
        status: true,
        updatedAt: true,
        _count: { select: { members: true, threads: { where: { archivedAt: null } }, files: true } },
      },
      take: 50,
    })
  );
  return r.success ? r.data : [];
}

/** A user's PUBLIC, non-archived workspaces — for display on their profile. */
export async function listPublicWorkspacesForUser(userId: string) {
  const r = await safeQuery(() =>
    prisma.collaboration.findMany({
      where: {
        visibility: "PUBLIC",
        status: { not: "ARCHIVED" },
        members: { some: { userId } },
      },
      orderBy: { updatedAt: "desc" },
      take: 6,
      select: { id: true, title: true },
    })
  );
  return r.success ? r.data : [];
}

/** Threads in a workspace (caller must have authorized read). */
export type ThreadSummary = {
  id: string;
  title: string;
  createdAt: Date;
  /** Visible messages in the thread. */
  messageCount: number;
  /** The newest visible message — names only, never contact details. */
  last: { authorId: string | null; authorName: string | null; body: string; createdAt: Date } | null;
};

/**
 * Open threads with their latest message, newest activity first. Two indexed
 * queries ([targetType, targetId, status, createdAt]) however many threads.
 */
export async function listThreads(collaborationId: string): Promise<ThreadSummary[]> {
  const r = await safeQuery(async () => {
    const threads = await prisma.collaborationThread.findMany({
      where: { collaborationId, archivedAt: null },
      orderBy: { updatedAt: "desc" },
      select: { id: true, title: true, createdAt: true },
      take: 100,
    });
    if (threads.length === 0) return [];
    const visible = {
      targetType: "collaborationThread" as const,
      targetId: { in: threads.map((th) => th.id) },
      status: "VISIBLE" as const,
    };
    const stats = await prisma.comment.groupBy({
      by: ["targetId"],
      where: visible,
      _count: { _all: true },
      _max: { createdAt: true },
    });
    const newest = stats.filter((st) => st._max.createdAt);
    const lastRows = newest.length
      ? await prisma.comment.findMany({
          where: {
            ...visible,
            OR: newest.map((st) => ({ targetId: st.targetId, createdAt: st._max.createdAt! })),
          },
          select: {
            targetId: true,
            body: true,
            createdAt: true,
            authorId: true,
            authorName: true,
            author: { select: { firstName: true, lastName: true, username: true } },
          },
        })
      : [];
    const countBy = new Map(stats.map((st) => [st.targetId, st._count._all]));
    const lastBy = new Map(lastRows.map((row) => [row.targetId, row]));
    const summaries: ThreadSummary[] = threads.map((th) => {
      const row = lastBy.get(th.id);
      return {
        ...th,
        messageCount: countBy.get(th.id) ?? 0,
        last: row
          ? {
              authorId: row.authorId,
              authorName: row.author
                ? [row.author.firstName, row.author.lastName].filter(Boolean).join(" ") || row.author.username || null
                : row.authorName,
              body: row.body.slice(0, 160),
              createdAt: row.createdAt,
            }
          : null,
      };
    });
    const activity = (s: ThreadSummary) => (s.last?.createdAt ?? s.createdAt).getTime();
    return summaries.sort((a, b) => activity(b) - activity(a));
  });
  return r.success ? r.data : [];
}

/** Full workspace detail (caller must have already authorized read).
 *  Request-memoized: generateMetadata and the page share one read. */
export const getCollaboration = cache(async (id: string) => {
  const r = await safeQuery(() =>
    prisma.collaboration.findUnique({
      where: { id },
      include: {
        members: {
          orderBy: { joinedAt: "asc" },
          include: { user: { select: { id: true, username: true, firstName: true, lastName: true, image: true } } },
        },
        _count: {
          select: {
            // Archived threads leave the list, so they leave the count too.
            threads: { where: { archivedAt: null } },
            files: true,
            media: true,
            members: true,
            docs: true,
            outputs: true,
          },
        },
      },
    })
  );
  return r.success ? r.data : null;
});

/** Workspace documents (ordered) — title + Portable Text content. */
export async function getDocs(collaborationId: string) {
  const r = await safeQuery(() =>
    prisma.collaborationDoc.findMany({
      where: { collaborationId },
      orderBy: { order: "asc" },
      select: { id: true, title: true, content: true, updatedAt: true },
    })
  );
  return r.success ? r.data : [];
}

/** The research plan (ordered stages → tasks) for a collaboration's Home tab. */
export async function getPlan(collaborationId: string) {
  const r = await safeQuery(() =>
    prisma.plan.findUnique({
      where: { collaborationId },
      include: {
        stages: {
          orderBy: { order: "asc" },
          include: {
            tasks: {
              orderBy: { order: "asc" },
              select: {
                id: true,
                title: true,
                description: true,
                status: true,
                dueDate: true,
                assignee: { select: { id: true, firstName: true, lastName: true, username: true } },
              },
            },
          },
        },
      },
    })
  );
  return r.success ? r.data : null;
}

/** How many visible comments each task has (for the board's cards). */
export async function getTaskCommentCounts(taskIds: string[]): Promise<Map<string, number>> {
  if (taskIds.length === 0) return new Map();
  const r = await safeQuery(() =>
    prisma.comment.groupBy({
      by: ["targetId"],
      where: { targetType: "collaborationTask", targetId: { in: taskIds }, status: "VISIBLE" },
      _count: { _all: true },
    })
  );
  return new Map((r.success ? r.data : []).map((row) => [row.targetId, row._count._all]));
}

/** The hub outputs (Sanity drafts) this workspace is producing, enriched with
 *  live title/status/slug from Sanity in one query (cached row values remain
 *  the fallback when Sanity is unreachable). */
export async function getOutputs(collaborationId: string): Promise<EnrichedOutput[]> {
  const r = await safeQuery(() =>
    prisma.workspaceOutput.findMany({
      where: { collaborationId },
      orderBy: { createdAt: "asc" },
      select: { id: true, sanityId: true, sanityType: true, title: true, status: true },
    })
  );
  if (!r.success || r.data.length === 0) return [];
  const rows = r.data;
  let docs: OutputDoc[] = [];
  try {
    docs = await getOutputSummaries(rows.map((x) => x.sanityId.replace(/^drafts\./, "")));
  } catch {
    // Sanity unreachable — cached row values still render.
  }
  return mergeOutputDocs(rows, docs);
}

/** Refresh cached title/status of the linked outputs from Sanity (system of
 *  record). No-op if there are no outputs or Sanity is unreachable. */
export async function refreshOutputStatuses(collaborationId: string): Promise<void> {
  const r = await safeQuery(() =>
    prisma.workspaceOutput.findMany({
      where: { collaborationId },
      select: { id: true, sanityId: true, status: true, title: true },
    })
  );
  if (!r.success || r.data.length === 0) return;
  const rows = r.data;
  const ids = rows.map((x) => x.sanityId);
  try {
    const docs = await getOutputStatuses(ids);
    const byId = new Map(docs.map((d) => [d._id.replace(/^drafts\./, ""), d]));
    const changed: { title: string; status: string; sanityId: string }[] = [];
    await Promise.all(
      rows.map((row) => {
        const d = byId.get(row.sanityId.replace(/^drafts\./, ""));
        if (!d) return Promise.resolve();
        const nextStatus = mapSanityStatus(d.status);
        const nextTitle = d.title || row.title;
        // Only write what moved — this runs on every workspace view.
        if (nextStatus === row.status && nextTitle === row.title) return Promise.resolve();
        // Compare-and-set on the status we read: when several views refresh at
        // once, exactly one wins the flip and notifies (concurrent refreshes
        // used to each send the same "output status" notification).
        return prisma.workspaceOutput
          .updateMany({
            where: { id: row.id, status: row.status },
            data: { title: nextTitle, status: nextStatus },
          })
          .then((r) => {
            if (r.count === 1 && nextStatus !== row.status) {
              changed.push({ title: nextTitle, status: nextStatus, sanityId: row.sanityId });
            }
          });
      })
    );
    // X3: a pipeline move (submitted → approved/revision…) notifies the whole
    // workspace. Detected here because Studio review actions change the doc
    // out-of-band — this refresh is where the app first SEES the change.
    if (changed.length > 0) {
      const members = await prisma.collaborationMember.findMany({
        where: { collaborationId },
        select: { userId: true },
      });
      const memberIds = members.map((m) => m.userId);
      await Promise.all(
        changed.map((c) =>
          emitLifecycle({
            kind: "output_status",
            memberIds,
            collaborationId,
            outputTitle: c.title,
            status: c.status,
            sanityId: c.sanityId,
          })
        )
      );

      // X5 Follow contract: a newly-approved output notifies the project's
      // followers — that is what "Follow" means (no fan-out, no button).
      const published = changed.filter((c) => c.status === "approved");
      if (published.length > 0) {
        const followers = await prisma.follow.findMany({
          where: { targetType: "PROJECT", targetId: collaborationId },
          select: { userId: true },
        });
        if (followers.length > 0) {
          await Promise.all(
            published.map((c) =>
              emitLifecycle({
                kind: "followed_publish",
                followerIds: followers.map((f) => f.userId),
                entityType: "collaboration",
                entityId: collaborationId,
                title: c.title,
              })
            )
          );
        }
      }
    }
  } catch {
    // Sanity unreachable — keep the cached values (they remain the fallback).
  }
}

export type ActivityItem = {
  kind: "doc" | "output" | "taskDone" | "thread" | "file" | "member";
  /** The thing's own title (doc / output / task / thread / file / member name). */
  title: string;
  /** Output status for kind=output; null otherwise. */
  status: string | null;
  at: string;
  /** Where "open" lands, as workspace tab + focus. */
  tab: "docs" | "outputs" | "plan" | "threads" | "files" | "members";
  focus?: { doc?: string; thread?: string; task?: string; file?: string };
};

/** Recent activity for the Home tab, across everything a team does in the
 *  workspace. Structured (kind + title) so the client words it per locale. */
export async function getActivity(collaborationId: string): Promise<ActivityItem[]> {
  const take = 5;
  const [docsR, outputsR, tasksR, threadsR, filesR, membersR] = await Promise.all([
    safeQuery(() =>
      prisma.collaborationDoc.findMany({
        where: { collaborationId },
        orderBy: { updatedAt: "desc" },
        take,
        select: { id: true, title: true, updatedAt: true },
      })
    ),
    safeQuery(() =>
      prisma.workspaceOutput.findMany({
        where: { collaborationId },
        orderBy: { updatedAt: "desc" },
        take,
        select: { title: true, status: true, updatedAt: true },
      })
    ),
    safeQuery(() =>
      prisma.task.findMany({
        where: { status: "DONE", stage: { plan: { collaborationId } } },
        orderBy: { updatedAt: "desc" },
        take,
        select: { id: true, title: true, updatedAt: true },
      })
    ),
    safeQuery(() =>
      prisma.collaborationThread.findMany({
        where: { collaborationId, archivedAt: null },
        orderBy: { createdAt: "desc" },
        take,
        select: { id: true, title: true, createdAt: true },
      })
    ),
    safeQuery(() =>
      prisma.collaborationFile.findMany({
        where: { collaborationId },
        orderBy: { createdAt: "desc" },
        take,
        select: { id: true, fileName: true, createdAt: true },
      })
    ),
    safeQuery(() =>
      prisma.collaborationMember.findMany({
        where: { collaborationId },
        orderBy: { joinedAt: "desc" },
        take,
        select: { joinedAt: true, user: { select: { firstName: true, lastName: true, username: true } } },
      })
    ),
  ]);
  const rows = <T,>(r: { success: true; data: T[] } | { success: false }) => (r.success ? r.data : []);
  const items: ActivityItem[] = [
    ...rows(docsR).map((d) => ({
      kind: "doc" as const, title: d.title, status: null, at: d.updatedAt.toISOString(), tab: "docs" as const, focus: { doc: d.id },
    })),
    ...rows(outputsR).map((o) => ({
      kind: "output" as const, title: o.title, status: o.status, at: o.updatedAt.toISOString(), tab: "outputs" as const,
    })),
    ...rows(tasksR).map((x) => ({
      kind: "taskDone" as const, title: x.title, status: null, at: x.updatedAt.toISOString(), tab: "plan" as const, focus: { task: x.id },
    })),
    ...rows(threadsR).map((x) => ({
      kind: "thread" as const, title: x.title, status: null, at: x.createdAt.toISOString(), tab: "threads" as const, focus: { thread: x.id },
    })),
    ...rows(filesR).map((x) => ({
      kind: "file" as const, title: x.fileName, status: null, at: x.createdAt.toISOString(), tab: "files" as const, focus: { file: x.id },
    })),
    ...rows(membersR).map((m) => ({
      kind: "member" as const,
      title: [m.user.firstName, m.user.lastName].filter(Boolean).join(" ") || m.user.username || "",
      status: null,
      at: m.joinedAt.toISOString(),
      tab: "members" as const,
    })),
  ];
  return items.sort((a, b) => (a.at < b.at ? 1 : -1)).slice(0, 8);
}
