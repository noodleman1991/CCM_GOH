import "server-only";
import { getReaderDocument, getReaderDocumentSlugs, type ReaderDocumentView } from "@/lib/content/reader";
import type { Locale } from "@/lib/content/types";
import { GLOBAL_AGENDA, resolveReaderPath } from "@/lib/reader/resolve-path";

/**
 * The document and chapter a /reader address means, with the document's
 * record (2026-11-20). The Global Agenda keeps today's titles until an editor
 * gives it a record (a Reader document at the address "global-agenda");
 * `undefined` when the address means nothing.
 */
export async function locateReader(
  locale: string,
  slug: string[] | undefined,
): Promise<{ doc: string; chapter: string | null; document: ReaderDocumentView | null } | undefined> {
  const where = resolveReaderPath(slug, await getReaderDocumentSlugs());
  if (!where) return undefined;
  const document = await getReaderDocument(where.doc, locale as Locale);
  if (!document && where.doc !== GLOBAL_AGENDA) return undefined;
  return { ...where, document };
}
