import type { CollectionAfterChangeHook } from "payload";
import { saveKeepingDrafts } from "@/payload/lib/save-keeping-drafts";

/**
 * When a reader document is published at a new address, its chapters' hidden
 * key (`collection`) follows (2026-11-22). The reader finds a document's
 * chapters by that key or by the document's own address, so a key left on
 * the old address would hand those chapters to any new document published
 * there later, and would let a chapter's address clash unnoticed with one
 * of its own document's.
 *
 * Only on publish: while the new address is a draft, the live document, and
 * so its chapters, are still at the old one. A chapter's own unpublished
 * edits stay unpublished (saveKeepingDrafts); `collection` isn't translated.
 */
type Row = { id: string | number; collection?: unknown };

export const keepChapterKeys: CollectionAfterChangeHook = async ({ doc, req }) => {
  if (doc?._status && doc._status !== "published") return doc;
  const slug = typeof doc?.slug === "string" ? doc.slug : "";
  if (!slug || doc?.id === undefined) return doc;

  const read = (draft: boolean) =>
    req.payload
      .find({
        collection: "docsChapters",
        where: { document: { equals: doc.id } },
        select: { collection: true } as never,
        pagination: false,
        depth: 0,
        draft,
        overrideAccess: true,
        req,
      })
      .then((r) => r.docs as unknown as Row[]);
  const [live, latest] = await Promise.all([read(false), read(true)]);

  const stale = new Set([...live, ...latest].filter((c) => c.collection !== slug).map((c) => c.id));
  for (const id of stale) {
    await saveKeepingDrafts(req.payload as unknown as Parameters<typeof saveKeepingDrafts>[0], {
      collection: "docsChapters",
      id,
      data: { collection: slug },
      req,
    });
  }
  return doc;
};
