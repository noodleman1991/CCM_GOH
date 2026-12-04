import type { ImportedWork } from "./types";

/** Titles arrive with markup (OpenAlex keeps <i>, <sub>); a profile shows text. */
export function cleanTitle(raw: string): string {
  return raw.replace(/<[^>]*>/g, "").replace(/\s+/g, " ").trim();
}

/** A DOI in any of its shapes ("https://doi.org/10.1/X", "doi:10.1/x") → "10.1/x". */
export function bareDoi(raw: string | null | undefined): string | null {
  const m = (raw ?? "").trim().match(/(10\.\d+(?:\.\d+)*\/\S+)$/i);
  return m ? m[1].toLowerCase() : null;
}

/** Same paper, different punctuation/case: "Heat and Mind." ≡ "heat and mind". */
function titleKey(title: string): string {
  return cleanTitle(title).toLowerCase().replace(/[^\p{L}\p{N}]+/gu, " ").trim();
}

const newestFirst = (a: ImportedWork, b: ImportedWork) => (b.year ?? 0) - (a.year ?? 0);

/**
 * The member's ORCID record is their own curated list, so it leads (newest
 * first, undated last). OpenAlex attributes papers by the iD publishers deposit,
 * which picks up other people's work — on ORCID's own test record every one of
 * its newest results was a stranger's — so it only fills in behind, and never
 * repeats a paper already listed (same DOI, or same title ignoring case,
 * punctuation and markup).
 */
export function mergeImportedWorks(orcidWorks: ImportedWork[], openAlexWorks: ImportedWork[], cap = 30): ImportedWork[] {
  const dois = new Set<string>();
  const titles = new Set<string>();
  const out: ImportedWork[] = [];
  const take = (w: ImportedWork) => {
    const key = titleKey(w.title);
    const doi = w.doi?.toLowerCase();
    if (!key || titles.has(key) || (doi && dois.has(doi))) return;
    titles.add(key);
    if (doi) dois.add(doi);
    out.push(w);
  };
  [...orcidWorks].sort(newestFirst).forEach(take);
  [...openAlexWorks].sort(newestFirst).forEach(take);
  return out.slice(0, cap);
}
