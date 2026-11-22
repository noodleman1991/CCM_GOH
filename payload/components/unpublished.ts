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
  pages: { kind: "Page", name: "title", untitled: "Untitled page" },
  projects: { kind: "Project", name: "name", untitled: "Untitled project" },
  projectPages: { kind: "Project page", name: "title", untitled: "Untitled project page" },
  readerDocuments: { kind: "Reader document", name: "title", untitled: "Untitled document" },
} as const;
export type UnpublishedKind = keyof typeof UNPUBLISHED_KINDS;

export type UnpublishedRow = {
  kind: string;
  label: string;
  href: string;
  updatedAt: string;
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
      neverPublished: !published.has(String(d.id)),
    }));
}

/** The newest `n` rows, newest first. */
export function newestUnpublished(rows: UnpublishedRow[], n: number): UnpublishedRow[] {
  return [...rows].sort((a, b) => (a.updatedAt < b.updatedAt ? 1 : a.updatedAt > b.updatedAt ? -1 : 0)).slice(0, n);
}

/**
 * The list and its count across every kind (2026-11-22). Each kind is read a
 * page at a time, so the count comes from each read's total, never from the
 * rows read; a missing or short total still counts what was listed.
 */
export function unpublishedSummary(
  lists: ReadonlyArray<{ rows: UnpublishedRow[]; totalDocs?: number }>,
  n: number,
): { rows: UnpublishedRow[]; total: number } {
  const total = lists.reduce((sum, { rows, totalDocs }) => sum + Math.max(totalDocs ?? 0, rows.length), 0);
  return { rows: newestUnpublished(lists.flatMap((l) => l.rows), n), total };
}
