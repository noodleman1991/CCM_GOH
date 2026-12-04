import type { ImportedWork, ImportedAffiliation, ImportResult } from "./types";
import { canonicalOrcidId } from "./orcid-id";
import { bareDoi, cleanTitle } from "./merge-works";

/**
 * ORCID Public API — the researcher-identity source. Reads publicly-visible
 * works + affiliations (employment / education) for a given ORCID iD. No
 * per-user OAuth needed for public data; the Public API base is open.
 *
 * The mapping functions are the tested core; fetchOrcid is a thin wrapper.
 * Docs: https://info.orcid.org/documentation/
 */

const ORCID_PUBLIC_BASE = process.env.ORCID_API_BASE || "https://pub.orcid.org/v3.0";
/** Per-request cap (audit M8: none before). A timeout throws like any other
 *  network failure; the import route maps that to 503 "unavailable". */
const ORCID_TIMEOUT_MS = 10_000;

/**
 * Why an import couldn't read the record. `not_found` is the member's typo (an
 * iD can pass its check character and still belong to nobody); `unavailable` is
 * ORCID refusing or erroring, which is ours to notice.
 */
export class OrcidImportError extends Error {
  constructor(
    readonly kind: "not_found" | "unavailable",
    readonly status: number,
  ) {
    super(`ORCID record request failed: ${kind} (${status})`);
    this.name = "OrcidImportError";
  }
}

/** Subsets of the ORCID Public API payloads that the mappers read. */
interface OrcidExternalId {
  "external-id-type"?: string | null;
  "external-id-value"?: string | null;
  "external-id-url"?: { value?: string | null } | null;
  /** "self" = this work's own id; "part-of" = e.g. the book a chapter is in. */
  "external-id-relationship"?: string | null;
}

interface OrcidWorkSummary {
  "put-code"?: number | string | null;
  title?: { title?: { value?: string | null } | null } | null;
  "journal-title"?: { value?: string | null } | null;
  "publication-date"?: { year?: { value?: string | number | null } | null } | null;
  "external-ids"?: { "external-id"?: OrcidExternalId[] | null } | null;
  url?: { value?: string | null } | null;
}

interface OrcidWorksGroup {
  group?: Array<{ "work-summary"?: OrcidWorkSummary[] | null } | null> | null;
}

interface OrcidDate {
  year?: { value?: string | number | null } | null;
}

interface OrcidAffiliationSummary {
  organization?: { name?: string | null } | null;
  "role-title"?: string | null;
  "start-date"?: OrcidDate | null;
  "end-date"?: OrcidDate | null;
}

interface OrcidAffiliationsGroup {
  "affiliation-group"?: Array<{
    summaries?: Array<{
      "employment-summary"?: OrcidAffiliationSummary | null;
      "education-summary"?: OrcidAffiliationSummary | null;
    } | null> | null;
  } | null> | null;
}

const yearOf = (d: OrcidDate | null | undefined): number | null => {
  const y = Number(d?.year?.value);
  return d?.year?.value && Number.isFinite(y) ? y : null;
};

/** Map an ORCID `works` group → ImportedWork[]. */
export function mapOrcidWorks(worksGroup: OrcidWorksGroup | null | undefined): ImportedWork[] {
  const groups = worksGroup?.group || [];
  const out: ImportedWork[] = [];
  for (const g of groups) {
    const summary = g?.["work-summary"]?.[0];
    if (!summary) continue;
    const title = cleanTitle(summary?.title?.title?.value || "");
    if (!title) continue;
    const journal: string = summary?.["journal-title"]?.value || "";
    // The work's OWN DOI only: a chapter also lists its book's DOI ("part-of"),
    // and linking or de-duping on that would conflate every chapter in the book.
    const extIds = summary?.["external-ids"]?.["external-id"] || [];
    const own = extIds.find(
      (e) =>
        String(e?.["external-id-type"]).toLowerCase() === "doi" &&
        (e?.["external-id-relationship"] ?? "self") === "self",
    );
    const doi = bareDoi(own?.["external-id-value"] || own?.["external-id-url"]?.value);
    const url = summary?.url?.value?.trim() || "";
    const link = doi ? `https://doi.org/${doi}` : url ? (/^https?:\/\//i.test(url) ? url : `https://${url}`) : null;
    out.push({
      title,
      description: journal || "",
      link,
      doi,
      year: yearOf(summary?.["publication-date"]),
      sourceId: String(summary?.["put-code"] || title),
    });
  }
  return out;
}

/** Map an ORCID affiliations group (employments/educations) → ImportedAffiliation[]. */
export function mapOrcidAffiliations(group: OrcidAffiliationsGroup | null | undefined): ImportedAffiliation[] {
  const summaries = group?.["affiliation-group"] || [];
  const out: ImportedAffiliation[] = [];
  for (const ag of summaries) {
    const s = ag?.summaries?.[0];
    const kind = s?.["employment-summary"] ? "employment" : s?.["education-summary"] ? "education" : null;
    const summary = s?.["employment-summary"] || s?.["education-summary"];
    if (!kind || !summary) continue;
    const org: string = summary?.organization?.name || "";
    if (!org) continue;
    out.push({
      organization: org,
      role: summary?.["role-title"] || null,
      kind,
      current: !yearOf(summary?.["end-date"]),
      startYear: yearOf(summary?.["start-date"]),
    });
  }
  return out;
}

/**
 * Where the member is now, best first: a current job before current studies,
 * newest start first. A past job never prefills "organisation" — the record
 * lists history, and its first entry is not necessarily today's.
 */
export function currentAffiliations(affiliations: ImportedAffiliation[]): ImportedAffiliation[] {
  const rank = (a: ImportedAffiliation) => (a.kind === "employment" ? 0 : 1);
  return affiliations
    .filter((a) => a.current)
    .sort((a, b) => rank(a) - rank(b) || (b.startYear ?? 0) - (a.startYear ?? 0));
}

/**
 * Fetch + map public works + current affiliations for an ORCID iD. Throws
 * OrcidImportError when the record can't be read (missing, or ORCID erroring);
 * a missing affiliations list just means none to prefill.
 */
export async function fetchOrcid(orcid: string): Promise<ImportResult> {
  const id = canonicalOrcidId(orcid);
  if (!id) throw new OrcidImportError("not_found", 400);

  const headers = { Accept: "application/json" };
  // One signal per request: a shared signal would abort all three the moment
  // the first one timed out, which is the same outcome but a worse trace.
  const get = (segment: string) =>
    fetch(`${ORCID_PUBLIC_BASE}/${id}/${segment}`, {
      headers,
      signal: AbortSignal.timeout(ORCID_TIMEOUT_MS),
    });
  const [worksRes, empRes, eduRes] = await Promise.all([
    get("works"),
    get("employments"),
    get("educations"),
  ]);

  if (worksRes.status === 404) throw new OrcidImportError("not_found", 404);
  if (!worksRes.ok) throw new OrcidImportError("unavailable", worksRes.status);

  const works = mapOrcidWorks(await worksRes.json());
  const employments = empRes.ok ? mapOrcidAffiliations(await empRes.json()) : [];
  const educations = eduRes.ok ? mapOrcidAffiliations(await eduRes.json()) : [];

  return { works, affiliations: currentAffiliations([...employments, ...educations]) };
}
