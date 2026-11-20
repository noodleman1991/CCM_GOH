import type { CollectionAfterChangeHook, CollectionBeforeChangeHook, Validate } from "payload";

/**
 * Sub-pages (2026-11-20). A page with a parent lives under the parent's
 * address: parent "research-and-action" + "toolkits" =
 * /research-and-action/toolkits. Editors pick the parent; the address follows.
 *
 * Older pages wrote the "/" into their slug by hand and have no parent. Their
 * address is left exactly as it is — it changes only when a parent is picked,
 * changed or cleared.
 */

export const PARENT_LOOP_MESSAGE = "A page can't sit under itself or one of its own sub-pages.";

/** The last part of an address: "a/b/c" → "c". */
export function leafOf(slug: string): string {
  const parts = slug.split("/").filter(Boolean);
  return parts[parts.length - 1] ?? slug;
}

/** A parent's address and a page's own part. */
export function joinAddress(parentSlug: string | null | undefined, leaf: string): string {
  return parentSlug ? `${parentSlug.replace(/\/+$/, "")}/${leaf}` : leaf;
}

const idOf = (value: unknown): string | null =>
  typeof value === "string" || typeof value === "number"
    ? String(value)
    : value && typeof value === "object" && "id" in value
      ? String((value as { id: unknown }).id)
      : null;

type PayloadLike = {
  findByID: (args: Record<string, unknown>) => Promise<unknown>;
  find: (args: Record<string, unknown>) => Promise<{ docs: unknown[] }>;
  update: (args: Record<string, unknown>) => Promise<unknown>;
};

async function slugOf(payload: PayloadLike, id: string, req: unknown): Promise<string | null> {
  const doc = (await payload
    .findByID({ collection: "pages", id, depth: 0, overrideAccess: true, disableErrors: true, req })
    .catch(() => null)) as { slug?: unknown } | null;
  return typeof doc?.slug === "string" ? doc.slug : null;
}

/** True when `parentSlug` is the page's own address or sits under it. */
const loops = (parentSlug: string, ownSlug: string) => parentSlug === ownSlug || parentSlug.startsWith(`${ownSlug}/`);

/** Before a page is saved: its address follows its parent. */
export const composeAddress: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const mentionsParent = data && "parent" in data;
  const parent = idOf(mentionsParent ? data.parent : originalDoc?.parent);
  const slug = typeof data?.slug === "string" && data.slug ? data.slug : typeof originalDoc?.slug === "string" ? originalDoc.slug : null;
  if (!slug) return data;

  if (parent) {
    const parentSlug = await slugOf(req.payload as unknown as PayloadLike, parent, req);
    // A loop is left as it is: the parent field's check refuses the save next
    // (Payload runs this hook before field checks, so it mustn't compose one).
    const stored = typeof originalDoc?.slug === "string" ? originalDoc.slug : null;
    if (parentSlug && !(stored && loops(parentSlug, stored))) data.slug = joinAddress(parentSlug, leafOf(slug));
    return data;
  }
  // Cleared just now: back to the top level.
  if (mentionsParent && idOf(originalDoc?.parent)) data.slug = leafOf(slug);
  return data;
};

/**
 * The parent field's check: not the page itself, nor one of its own
 * sub-pages. Judged by the page's STORED address — the one its sub-pages sit
 * under — because by the time Payload checks fields, this save's hooks may
 * already have rewritten `data.slug`.
 */
export const validateParent: Validate = async (value, { id, data, req }) => {
  const parent = idOf(value);
  if (!parent) return true;
  if (id !== undefined && parent === String(id)) return PARENT_LOOP_MESSAGE;
  const payload = req.payload as unknown as PayloadLike;
  const stored = id !== undefined ? await slugOf(payload, String(id), req) : null;
  const given = (data as { slug?: unknown } | undefined)?.slug;
  const own = stored ?? (typeof given === "string" && given ? given : null);
  if (!own) return true;
  const parentSlug = await slugOf(payload, parent, req);
  return parentSlug && loops(parentSlug, own) ? PARENT_LOOP_MESSAGE : true;
};

/** Deeper than any real menu: past this, something is wrong with the data, so stop. */
const MAX_CASCADE_DEPTH = 10;

/**
 * After a page is published at a new address, its sub-pages move with it
 * (and theirs, through this same hook). A draft save moves nothing: the live
 * addresses change when the change goes live.
 */

export const cascadeAddress: CollectionAfterChangeHook = async ({ doc, previousDoc, req, context }) => {
  const depth = Number((context as { cascadeDepth?: unknown } | undefined)?.cascadeDepth ?? 0);
  if (depth >= MAX_CASCADE_DEPTH) return doc;
  const published = (doc as { _status?: unknown })._status === undefined || (doc as { _status?: unknown })._status === "published";
  const before = (previousDoc as { slug?: unknown } | undefined)?.slug;
  const now = (doc as { slug?: unknown }).slug;
  if (!published || typeof now !== "string" || typeof before !== "string" || before === now) return doc;

  const payload = req.payload as unknown as PayloadLike;
  const children = (await payload.find({
    collection: "pages",
    where: { parent: { equals: (doc as { id: unknown }).id } },
    depth: 0,
    limit: 200,
    pagination: false,
    overrideAccess: true,
    req,
  })) as { docs: Array<{ id: unknown; slug?: unknown }> };

  for (const child of children.docs) {
    if (typeof child.slug !== "string") continue;
    await payload.update({
      collection: "pages",
      id: child.id,
      data: { slug: joinAddress(now, leafOf(child.slug)) },
      depth: 0,
      overrideAccess: true,
      req,
      context: { ...(context ?? {}), cascadingAddress: true, cascadeDepth: depth + 1 },
    });
  }
  return doc;
};
