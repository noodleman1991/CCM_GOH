"use server";

import { prisma } from "@/lib/prisma";
import { getActor } from "@/lib/authz";
import { authorizeCollab } from "@/lib/collaboration/service";
import { LIMITS } from "@/lib/validation/limits";
import { lengthProblem } from "@/lib/collaboration/errors";
import { docMentionIds, isStorableDocContent, onlyCommentMarksChanged } from "@/lib/collaboration/doc-content";
import { createNotification } from "@/lib/notifications/service";
import { portableTextToTiptap } from "@/components/forms/editor/pt-convert";

type Result<T = unknown> = ({ ok: true } & T) | { ok: false; error: string };

async function canEdit(collaborationId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await authorizeCollab(collaborationId, "collab:editDoc");
    return { ok: true };
  } catch {
    return { ok: false, error: "Not permitted." };
  }
}

async function canCommentOn(collaborationId: string): Promise<{ ok: true } | { ok: false; error: string }> {
  try {
    await authorizeCollab(collaborationId, "collab:comment");
    return { ok: true };
  } catch {
    return { ok: false, error: "Not permitted." };
  }
}

/** Create a new (empty) document in the workspace. */
export async function createDoc(collaborationId: string): Promise<Result<{ docId: string; updatedAt: string }>> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in." };
  const auth = await canEdit(collaborationId);
  if (!auth.ok) return auth;

  const count = await prisma.collaborationDoc.count({ where: { collaborationId } });
  const doc = await prisma.collaborationDoc.create({
    // "" not the schema's English "Untitled" default: the UI shows the
    // reader's own word for untitled.
    data: { collaborationId, createdById: actor.id, order: count, title: "", content: { type: "doc", content: [] } },
    select: { id: true, updatedAt: true },
  });
  return { ok: true, docId: doc.id, updatedAt: doc.updatedAt.toISOString() };
}

/** A doc is only addressable through the collaboration it belongs to — see the
 *  same note in lib/actions/plans.ts (cross-workspace IDOR). */
const OUT_OF_SCOPE = { ok: false as const, error: "Not found in this workspace." };

export async function renameDoc(
  collaborationId: string,
  docId: string,
  title: string
): Promise<Result<{ updatedAt: string }>> {
  const auth = await canEdit(collaborationId);
  if (!auth.ok) return auth;
  const t = title.trim();
  const problem = await lengthProblem(t, LIMITS.collaboration.doc);
  if (problem) return problem;
  const r = await prisma.collaborationDoc.updateMany({
    where: { id: docId, collaborationId },
    data: { title: t },
  });
  if (r.count === 0) return OUT_OF_SCOPE;
  const after = await prisma.collaborationDoc.findFirst({
    where: { id: docId, collaborationId },
    select: { updatedAt: true },
  });
  return { ok: true, updatedAt: (after?.updatedAt ?? new Date()).toISOString() };
}

export type UpdateDocResult =
  | { ok: true; updatedAt: string }
  | { ok: false; error: string; conflict?: { updatedAt: string } };

/**
 * Save a doc's content (editor JSON; legacy Portable Text arrays accepted).
 *
 * `baseUpdatedAt` is the version the editor started from. If someone else
 * saved since, the write is refused with `conflict` so the client can offer
 * "load theirs / keep mine" instead of silently overwriting a teammate.
 * Passing no base (Keep mine) writes unconditionally.
 *
 * Newly @mentioned members are notified once, linked to the doc.
 */
export async function updateDocContent(
  collaborationId: string,
  docId: string,
  content: unknown,
  baseUpdatedAt?: string | null
): Promise<UpdateDocResult> {
  const actor = await getActor();
  const editor = await canEdit(collaborationId);
  // Commenters may only add/remove comment anchors (checked below).
  const commenter = editor.ok ? editor : await canCommentOn(collaborationId);
  if (!commenter.ok) return commenter;
  if (!isStorableDocContent(content)) return { ok: false, error: "Invalid content." };

  const current = await prisma.collaborationDoc.findFirst({
    where: { id: docId, collaborationId },
    select: { content: true, updatedAt: true, title: true },
  });
  if (!current) return OUT_OF_SCOPE;
  if (baseUpdatedAt && current.updatedAt.getTime() > new Date(baseUpdatedAt).getTime()) {
    return { ok: false, error: "Someone else edited this doc.", conflict: { updatedAt: current.updatedAt.toISOString() } };
  }
  // Legacy Portable Text docs are compared in the editor's shape.
  const currentDoc = Array.isArray(current.content) ? portableTextToTiptap(current.content as never) : current.content;
  if (!editor.ok && (!baseUpdatedAt || !onlyCommentMarksChanged(currentDoc, content))) {
    return { ok: false, error: "Not permitted." };
  }

  const r = await prisma.collaborationDoc.updateMany({
    // Compare-and-set on the version we just read: a save that lands between
    // the read and this write is a conflict too, not a lost update.
    where: { id: docId, collaborationId, ...(baseUpdatedAt ? { updatedAt: current.updatedAt } : {}) },
    data: { content: content as never },
  });
  if (r.count === 0) {
    const latest = await prisma.collaborationDoc.findFirst({ where: { id: docId, collaborationId }, select: { updatedAt: true } });
    if (!latest) return OUT_OF_SCOPE;
    return { ok: false, error: "Someone else edited this doc.", conflict: { updatedAt: latest.updatedAt.toISOString() } };
  }
  const saved = await prisma.collaborationDoc.findFirst({ where: { id: docId, collaborationId }, select: { updatedAt: true } });

  // @mentions added in this save → one notification each (members only).
  const before = new Set(docMentionIds(current.content));
  const added = docMentionIds(content).filter((id) => !before.has(id) && id !== actor?.id);
  if (added.length > 0) {
    const members = await prisma.collaborationMember.findMany({
      where: { collaborationId, userId: { in: added } },
      select: { userId: true },
    });
    await Promise.all(
      members.map((m) =>
        createNotification({
          recipientId: m.userId,
          type: "MENTION",
          actorId: actor?.id ?? null,
          entityType: "collaborationDoc",
          entityId: docId,
          snippet: current.title,
        })
      )
    );
  }

  return { ok: true, updatedAt: (saved?.updatedAt ?? new Date()).toISOString() };
}

export async function deleteDoc(collaborationId: string, docId: string): Promise<Result> {
  const auth = await canEdit(collaborationId);
  if (!auth.ok) return auth;
  const r = await prisma.collaborationDoc.deleteMany({ where: { id: docId, collaborationId } });
  if (r.count === 0) return OUT_OF_SCOPE;
  return { ok: true };
}
