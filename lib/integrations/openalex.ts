import type { ImportedWork } from "./types";
import { orcidUrl } from "./orcid-id";
import { bareDoi, cleanTitle } from "./merge-works";

/**
 * OpenAlex — fetches a researcher's works by their ORCID iD. The supplement to
 * the member's own ORCID record (see mergeImportedWorks for why it only fills
 * in behind). The mapping is the testable core; the fetch is a thin wrapper.
 *
 * Without a key every caller on a shared IP shares one small daily budget, and
 * Vercel's IPs are shared — set OPENALEX_API_KEY (free, openalex.org/settings/api)
 * for the hub's own budget. A refusal throws, so the import route reports it.
 *
 * Docs: https://docs.openalex.org/api-entities/works
 */

const OPENALEX_BASE = "https://api.openalex.org";
// OpenAlex asks callers to identify themselves via a mailto for the polite pool.
const MAILTO = process.env.OPENALEX_MAILTO || "hello@connectingclimateminds.org";
const OPENALEX_TIMEOUT_MS = 10_000;

/** Subset of an OpenAlex work object that the mapper reads. */
interface OpenAlexWork {
  id?: string | null;
  title?: string | null;
  display_name?: string | null;
  doi?: string | null;
  publication_year?: number | null;
  primary_location?: {
    source?: { display_name?: string | null } | null;
    landing_page_url?: string | null;
  } | null;
  host_venue?: { display_name?: string | null } | null;
}

/** Map one OpenAlex work object → our ImportedWork. */
export function mapOpenAlexWork(w: OpenAlexWork | null | undefined): ImportedWork | null {
  const title = cleanTitle(w?.title || w?.display_name || "");
  if (!title) return null;
  const venue =
    w?.primary_location?.source?.display_name ||
    w?.host_venue?.display_name ||
    "";
  const link: string | null = w?.doi || w?.primary_location?.landing_page_url || w?.id || null;
  return {
    title,
    description: venue || "",
    link,
    doi: bareDoi(w?.doi),
    year: typeof w?.publication_year === "number" ? w.publication_year : null,
    sourceId: String(w?.id || link || title),
  };
}

/** Fetch + map a researcher's works from OpenAlex by ORCID iD. */
export async function fetchOpenAlexWorks(orcid: string, limit = 25): Promise<ImportedWork[]> {
  const id = orcidUrl(orcid);
  if (!id) return [];
  const key = process.env.OPENALEX_API_KEY;
  const url =
    `${OPENALEX_BASE}/works?filter=author.orcid:${encodeURIComponent(id)},is_paratext:false` +
    `&per_page=${Math.min(limit, 50)}&sort=publication_date:desc&mailto=${encodeURIComponent(MAILTO)}` +
    (key ? `&api_key=${encodeURIComponent(key)}` : "");

  const res = await fetch(url, {
    headers: { Accept: "application/json" },
    signal: AbortSignal.timeout(OPENALEX_TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`OpenAlex answered ${res.status}`);
  const json = await res.json();
  const works: OpenAlexWork[] = Array.isArray(json?.results) ? json.results : [];
  return works.map(mapOpenAlexWork).filter((w): w is ImportedWork => w !== null);
}
