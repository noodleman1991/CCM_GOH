import "server-only";
import { query } from "@/lib/content/internal/payload-source";
import type { Locale } from "@/lib/content/types";

export interface PageCrumb {
  slug: string;
  title: string;
}

/** The addresses above a page, from the top: "a/b/c" → ["a", "a/b"]. */
export function addressPrefixes(slug: string): string[] {
  const parts = slug.split("/").filter(Boolean);
  return parts.slice(0, -1).map((_, i) => parts.slice(0, i + 1).join("/"));
}

/**
 * A page's breadcrumb trail (2026-11-20): the published pages above it, from
 * the top, and its own title — one query for every level. An address with no
 * page of its own (older pages wrote "research-and-action/…" by hand) is
 * skipped, not shown as a dead link.
 */
export async function pageTrail(slug: string, locale: Locale): Promise<{ ancestors: PageCrumb[]; title: string | null }> {
  const prefixes = addressPrefixes(slug);
  if (prefixes.length === 0) return { ancestors: [], title: null };
  const wanted = [...prefixes, slug];
  const result = await query<{ docs?: Array<{ slug?: unknown; title?: unknown }> }>({
    type: "find",
    collection: "pages",
    where: { slug: { in: wanted } },
    locale,
    depth: 0,
    limit: wanted.length,
    pagination: false,
    select: { slug: true, title: true },
  });
  const bySlug = new Map<string, string>();
  for (const doc of result?.docs ?? []) {
    if (typeof doc.slug === "string" && typeof doc.title === "string" && doc.title.trim()) bySlug.set(doc.slug, doc.title.trim());
  }
  return {
    ancestors: prefixes.flatMap((p) => (bySlug.has(p) ? [{ slug: p, title: bySlug.get(p)! }] : [])),
    title: bySlug.get(slug) ?? null,
  };
}

/** The published pages above this one, from the top. */
export async function pageAncestors(slug: string, locale: Locale): Promise<PageCrumb[]> {
  return (await pageTrail(slug, locale)).ancestors;
}
