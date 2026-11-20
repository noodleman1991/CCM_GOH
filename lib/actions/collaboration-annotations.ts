"use server";

import { prisma } from "@/lib/prisma";
import { getActor } from "@/lib/authz";
import { authorizeCollab } from "@/lib/collaboration/service";
import type { Prisma } from "@/generated/prisma";
import {
  MAX_ANNOTATIONS,
  MAX_ANNOTATIONS_JSON,
  mergeAnnotationChanges,
  toStoredItems,
  type StoredItem,
} from "@/lib/collaboration/annotations";

type Result<T = unknown> = ({ ok: true } & T) | { ok: false; error: string };

/** The collaboration a file belongs to (for authorization). */
async function fileCollab(fileId: string): Promise<string | null> {
  const f = await prisma.collaborationFile.findUnique({
    where: { id: fileId },
    select: { collaborationId: true },
  });
  return f?.collaborationId ?? null;
}

/** Load a file's shared annotations (read = collab:readFiles). */
export async function loadAnnotations(fileId: string): Promise<Result<{ items: StoredItem[] }>> {
  const collaborationId = await fileCollab(fileId);
  if (!collaborationId) return { ok: false, error: "Not found." };
  try {
    await authorizeCollab(collaborationId, "collab:readFiles");
  } catch {
    return { ok: false, error: "Not permitted." };
  }
  const row = await prisma.collaborationFileAnnotations.findUnique({
    where: { fileId },
    select: { data: true },
  });
  return { ok: true, items: toStoredItems(row?.data ?? []) };
}

/**
 * Apply one person's annotation changes (write = collab:annotate, COMMENTER+).
 * Only the changes travel, and they're merged into the current list, so two
 * people marking up the same PDF don't erase each other. Your annotations are
 * yours; editors can change anyone's. Returns the merged list.
 */
export async function saveAnnotationChanges(
  fileId: string,
  changes: { upserts: unknown; deletes: unknown }
): Promise<Result<{ items: StoredItem[]; rejected: string[] }>> {
  const actor = await getActor();
  if (!actor) return { ok: false, error: "Sign in." };
  const collaborationId = await fileCollab(fileId);
  if (!collaborationId) return { ok: false, error: "Not found." };
  let role: string | null;
  try {
    ({ role } = await authorizeCollab(collaborationId, "collab:annotate"));
  } catch {
    return { ok: false, error: "Not permitted." };
  }

  const upserts = toStoredItems(changes?.upserts);
  const deletes = Array.isArray(changes?.deletes)
    ? changes.deletes.filter((d): d is string => typeof d === "string" && d.length > 0 && d.length <= 128).slice(0, MAX_ANNOTATIONS)
    : [];
  if (JSON.stringify(upserts).length > MAX_ANNOTATIONS_JSON) return { ok: false, error: "Too many annotations at once." };

  const user = await prisma.user.findUnique({
    where: { id: actor.id },
    select: { firstName: true, lastName: true, username: true },
  });
  const name = user ? [user.firstName, user.lastName].filter(Boolean).join(" ") || user.username || null : null;
  const who = { id: actor.id, name, canModerate: role === "EDITOR" || role === "OWNER" };

  // Compare-and-set on updatedAt; retry if someone else saved in between.
  for (let attempt = 0; attempt < 4; attempt++) {
    const row = await prisma.collaborationFileAnnotations.findUnique({
      where: { fileId },
      select: { data: true, updatedAt: true },
    });
    const merged = mergeAnnotationChanges(toStoredItems(row?.data ?? []), { upserts, deletes }, who);
    if (merged.items.length > MAX_ANNOTATIONS) return { ok: false, error: "This file has too many annotations." };
    const data = merged.items as unknown as Prisma.InputJsonValue;
    if (JSON.stringify(data).length > MAX_ANNOTATIONS_JSON) return { ok: false, error: "This file has too many annotations." };

    if (!row) {
      try {
        await prisma.collaborationFileAnnotations.create({ data: { fileId, data, updatedById: actor.id } });
        return { ok: true, ...merged };
      } catch {
        continue; // someone created it first — merge into theirs
      }
    }
    const res = await prisma.collaborationFileAnnotations.updateMany({
      where: { fileId, updatedAt: row.updatedAt },
      data: { data, updatedById: actor.id },
    });
    if (res.count === 1) return { ok: true, ...merged };
  }
  return { ok: false, error: "Someone else is saving notes on this file. Try again in a moment." };
}
