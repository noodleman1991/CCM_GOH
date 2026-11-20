/** The hub output types a workspace can produce/link (Sanity documents).
 *  `label` is a developer-facing name; the UI renders `typedCards.type.<type>` (Slice 14). */
export const OUTPUT_TYPES = [
  { type: "caseStudy", label: "Case study", route: "/research-and-action/case-studies", submitRoute: "/research-and-action/case-studies/submit" },
  { type: "livedExperience", label: "Lived experience", route: "/lived-experiences", submitRoute: "/lived-experiences/submit" },
  { type: "researchOutput", label: "Research output", route: "/research-and-action/research-outputs", submitRoute: "/research-and-action/research-outputs/submit" },
  { type: "event", label: "Event", route: "/events", submitRoute: "/events/suggest" },
] as const;

const TYPE_SET = new Set(OUTPUT_TYPES.map((o) => o.type));
export function isOutputType(v: string): boolean {
  return TYPE_SET.has(v as (typeof OUTPUT_TYPES)[number]["type"]);
}

export function outputDetailHref(type: string, slug: string): string {
  const def = OUTPUT_TYPES.find((o) => o.type === type);
  return def ? `${def.route}/${slug}` : "#";
}

/** Start a new output of this type from a workspace (the real submit flow;
 *  ?workspace= links the result back here). */
export function outputCreateHref(type: string, collaborationId: string): string | null {
  const def = OUTPUT_TYPES.find((o) => o.type === type);
  return def ? `${def.submitRoute}?workspace=${encodeURIComponent(collaborationId)}` : null;
}

/** Reopen a not-yet-published output in its submit form. */
export function outputEditHref(type: string, sanityId: string, collaborationId: string): string | null {
  const def = OUTPUT_TYPES.find((o) => o.type === type);
  return def
    ? `${def.submitRoute}?edit=${encodeURIComponent(sanityId)}&workspace=${encodeURIComponent(collaborationId)}`
    : null;
}

/** "Untitled" is the placeholder every output starts with (and what an
 *  empty title falls back to) — the UI words it per type instead. */
export function isUntitledOutput(title: string | null | undefined): boolean {
  const v = (title ?? "").trim();
  return v === "" || v.toLowerCase() === "untitled";
}

const STATUSES = new Set(["draft", "pending", "revision", "approved"]);
export function mapSanityStatus(status: string | null | undefined): "draft" | "pending" | "revision" | "approved" {
  return status && STATUSES.has(status) ? (status as "draft" | "pending" | "revision" | "approved") : "draft";
}

export type OutputRow = { id: string; sanityId: string; sanityType: string; title: string; status: string };
// title/status are GROQ-projected scalars: Sanity emits `null` (not an
// omitted key) for a missing field, so both are nullable as well as optional.
export type OutputDoc = { _id: string; title?: string | null; status?: string | null; slug?: string | null };
export type EnrichedOutput = OutputRow & { slug: string | null };

/** Merge live Sanity docs onto cached workspace-output rows (drafts.-prefix
 *  tolerant on either side). Live title/status win; missing doc keeps the
 *  cached row so the workspace still renders when Sanity is unreachable. */
export function mergeOutputDocs(rows: OutputRow[], docs: OutputDoc[]): EnrichedOutput[] {
  const norm = (id: string) => id.replace(/^drafts\./, "");
  const byId = new Map(docs.map((d) => [norm(d._id), d]));
  return rows.map((row) => {
    const d = byId.get(norm(row.sanityId));
    return {
      ...row,
      title: d?.title || row.title,
      status: d?.status !== undefined ? mapSanityStatus(d.status) : row.status,
      slug: d?.slug ?? null,
    };
  });
}
