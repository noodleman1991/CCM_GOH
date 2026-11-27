/**
 * The admin home's Create row and "Not published yet" list (2026-11-20) —
 * pure, safe for any admin component (payload-admin-client-import-gotcha).
 */
type Row = Record<string, unknown>;

/** What an editor can start from the admin home, in their words. */
export const CREATE_CARDS: ReadonlyArray<{ label: string; description: string; href: string }> = [
  { label: "New page", description: "A page on the site, or under another page", href: "/admin/collections/pages/create" },
  { label: "New project", description: "A project with its own pages", href: "/admin/collections/projects/create" },
  { label: "News post", description: "An update for the News page", href: "/admin/collections/newsPosts/create" },
  { label: "Event", description: "Something happening, online or in person", href: "/admin/collections/events/create" },
  { label: "Reader document", description: "A report to read online, chapter by chapter", href: "/admin/collections/readerDocuments/create" },
  { label: "Upload pictures", description: "Photos and illustrations for any page", href: "/admin/collections/media/create" },
];

/** The kinds of content that are reviewed before they go live. */
export const UNPUBLISHED_KINDS = {
  pages: { kind: "Page", plural: "Pages", name: "title", untitled: "Untitled page" },
  projects: { kind: "Project", plural: "Projects", name: "name", untitled: "Untitled project" },
  projectPages: { kind: "Project page", plural: "Project pages", name: "title", untitled: "Untitled project page" },
  readerDocuments: { kind: "Reader document", plural: "Reader documents", name: "title", untitled: "Untitled document" },
} as const;
export type UnpublishedKind = keyof typeof UNPUBLISHED_KINDS;

export type UnpublishedRow = {
  kind: string;
  label: string;
  href: string;
  updatedAt: string;
  /** Who saved it last, by name ("" before names were recorded, 2026-11-27). */
  by: string;
  /** True when visitors can't see any version yet; false when an earlier version is live. */
  neverPublished: boolean;
};

const str = (v: unknown) => (typeof v === "string" ? v.trim() : "");

/**
 * Of the newest versions of `kind` (read with `draft: true`), the ones that are
 * drafts. `published` holds the ids that have a live version.
 */
export function unpublishedRows(docs: Row[], kind: UnpublishedKind, published: ReadonlySet<string> = new Set()): UnpublishedRow[] {
  const { kind: label, name, untitled } = UNPUBLISHED_KINDS[kind];
  return docs
    .filter((d) => d._status === "draft")
    .map((d) => ({
      kind: label,
      label: str(d[name]) || untitled,
      href: `/admin/collections/${kind}/${String(d.id)}`,
      updatedAt: str(d.updatedAt),
      by: str(d.lastEditedBy),
      neverPublished: !published.has(String(d.id)),
    }));
}

/** The newest `n` rows, newest first. */
export function newestUnpublished(rows: UnpublishedRow[], n: number): UnpublishedRow[] {
  return [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0)).slice(0, n);
}

export type DraftsSummary = {
  total: number;
  neverPublished: number;
  changesNotLive: number;
  /** Every kind, in UNPUBLISHED_KINDS order, said as "3 pages"; `href` opens that kind's drafts, or is null when there are none. */
  byKind: Array<{ kind: UnpublishedKind; text: string; count: number; href: string | null }>;
  /** The newest `n`, newest first. */
  rows: UnpublishedRow[];
};

/**
 * The Drafts panel's numbers (2026-11-24). Each kind's drafts are read in
 * full, so every count comes from the rows themselves.
 */
export function draftsSummary(lists: ReadonlyArray<{ kind: UnpublishedKind; rows: UnpublishedRow[] }>, n: number): DraftsSummary {
  const all = lists.flatMap((l) => l.rows);
  const neverPublished = all.filter((r) => r.neverPublished).length;
  const byKind = (Object.keys(UNPUBLISHED_KINDS) as UnpublishedKind[]).map((kind) => {
    const count = lists.filter((l) => l.kind === kind).reduce((sum, l) => sum + l.rows.length, 0);
    const { kind: one, plural } = UNPUBLISHED_KINDS[kind];
    return { kind, text: `${count} ${(count === 1 ? one : plural).toLowerCase()}`, count, href: count > 0 ? `/admin/collections/${kind}?where[_status][equals]=draft` : null };
  });
  return { total: all.length, neverPublished, changesNotLive: all.length - neverPublished, byKind, rows: newestUnpublished(all, n) };
}
