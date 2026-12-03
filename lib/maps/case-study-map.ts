/**
 * Where a case study's default picture lives — the new map art cropped around
 * its place (app/[locale]/(main)/research-and-action/case-studies/[slug]/map.png).
 * Every surface shows the editor's own picture when there is one and falls
 * back to this.
 */
export function caseStudyMapSrc(locale: string, slug: string): string {
  return `/${locale}/research-and-action/case-studies/${encodeURIComponent(slug)}/map.png`;
}

/** A case study's slug as either shape the content layer hands out — the
 *  plain string or Sanity's `{ current }` — or null. */
export function slugText(slug: unknown): string | null {
  if (typeof slug === "string") return slug || null;
  if (slug && typeof slug === "object" && typeof (slug as { current?: unknown }).current === "string") {
    return (slug as { current: string }).current || null;
  }
  return null;
}
