import type { ContentKind } from "@/lib/analytics/events";

/**
 * The content kind a locale-free path belongs to (Slice 11). Detail routes
 * only — a listing or any other page is "page". Shared by the external-link
 * reporter and anything else that needs to say where an event came from
 * without sending the path itself.
 */
const PREFIXES: Array<[prefix: string, kind: ContentKind]> = [
  ["/research-and-action/case-studies/", "case_study"],
  ["/research-and-action/research-outputs/", "research_output"],
  ["/lived-experiences/", "lived_experience"],
  ["/events/", "event"],
  ["/news/", "news"],
  ["/reader", "agenda"],
];

export function contentKindForPath(pathUnlocalized: string): ContentKind {
  for (const [prefix, kind] of PREFIXES) if (pathUnlocalized.startsWith(prefix)) return kind;
  return "page";
}

/** Strip the locale segment so /en/news and /ar/news roll up together. */
export function unlocalizedPath(pathname: string): string {
  return pathname.replace(/^\/(en|es|fr|ar)(?=\/|$)/, "") || "/";
}
