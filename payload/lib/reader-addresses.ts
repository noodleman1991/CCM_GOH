import type { Validate } from "payload";
import { GLOBAL_AGENDA } from "@/lib/reader/resolve-path";

/**
 * /reader/<x> opens the document at x, or else the Global Agenda chapter at
 * x (lib/reader/resolve-path.ts), so a document and an Agenda chapter
 * sharing an address would hide the chapter (2026-11-22). Each side checks
 * the other when it is saved; drafts count, since they go live later.
 */

type Payloadish = {
  find: (args: Record<string, unknown>) => Promise<{ docs: unknown[] }>;
  findByID: (args: Record<string, unknown>) => Promise<unknown>;
};
const payloadOf = (req: unknown) => (req as { payload: Payloadish }).payload;

const idOf = (value: unknown): string | number | null =>
  typeof value === "string" || typeof value === "number"
    ? value
    : value && typeof value === "object" && "id" in value
      ? ((value as { id: string | number }).id ?? null)
      : null;

/** For a reader document's address: no Global Agenda chapter may have it. */
export const freeOfAgendaChapters: Validate<string> = async (value, { req }) => {
  if (typeof value !== "string" || !value.trim() || value === GLOBAL_AGENDA) return true;
  const found = await payloadOf(req).find({
    collection: "docsChapters",
    where: {
      and: [{ slug: { equals: value } }, { or: [{ collection: { equals: GLOBAL_AGENDA } }, { "document.slug": { equals: GLOBAL_AGENDA } }] }],
    },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
    pagination: false,
    req,
  });
  return found.docs.length > 0
    ? `A Global Agenda chapter already has the address /reader/${value}. Choose another, so both can still be found.`
    : true;
};

/** For a chapter's address: a Global Agenda chapter may not take a reader document's. */
export const freeOfDocuments: Validate<string> = async (value, { data, req }) => {
  if (typeof value !== "string" || !value.trim()) return true;
  const payload = payloadOf(req);
  const documentId = idOf((data as Record<string, unknown> | undefined)?.document);
  if (documentId !== null) {
    const doc = (await payload
      .findByID({ collection: "readerDocuments", id: documentId, depth: 0, draft: true, overrideAccess: true, disableErrors: true, req })
      .catch(() => null)) as { slug?: unknown } | null;
    // A chapter of any other document lives at /reader/<document>/<chapter>: nothing to hide.
    if (doc?.slug !== GLOBAL_AGENDA) return true;
  }
  const found = await payload.find({
    collection: "readerDocuments",
    where: { slug: { equals: value } },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
    pagination: false,
    req,
  });
  return found.docs.length > 0
    ? `A reader document already has the address /reader/${value}. Choose another for this chapter, so both can still be found.`
    : true;
};
