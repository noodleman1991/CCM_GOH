/** The Global Research and Action Agenda: the reader's first document, at /reader itself. */
export const GLOBAL_AGENDA = "global-agenda";

/**
 * What a /reader address means (2026-11-20).
 *
 *   /reader                      → the Global Agenda, its first chapter
 *   /reader/<chapter>            → a Global Agenda chapter (its addresses stay as they were)
 *   /reader/<document>           → another document, its first chapter
 *   /reader/<document>/<chapter> → one of that document's chapters
 *
 * Null for anything deeper, a chapter under a Global Agenda chapter, or
 * /reader/global-agenda (the Agenda's record lives at /reader itself).
 */
export function resolveReaderPath(
  segments: string[] | undefined,
  documentSlugs: string[],
): { doc: string; chapter: string | null } | null {
  const [first, second, ...rest] = segments ?? [];
  if (!first) return { doc: GLOBAL_AGENDA, chapter: null };
  if (rest.length > 0) return null;
  // The Global Agenda lives at /reader itself, record or not: one address.
  if (first === GLOBAL_AGENDA) return null;
  if (documentSlugs.includes(first)) return { doc: first, chapter: second ?? null };
  return second ? null : { doc: GLOBAL_AGENDA, chapter: first };
}

/** The address of a document, or of one of its chapters. */
export function readerHref(doc: string, chapter?: string | null): string {
  const base = doc === GLOBAL_AGENDA ? "/reader" : `/reader/${doc}`;
  return chapter ? `${base}/${chapter}` : base;
}
