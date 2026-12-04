import { NextRequest, NextResponse } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { fetchOrcid, OrcidImportError } from "@/lib/integrations/orcid";
import { fetchOpenAlexWorks } from "@/lib/integrations/openalex";
import { parseOrcidId } from "@/lib/integrations/orcid-id";
import { mergeImportedWorks } from "@/lib/integrations/merge-works";
import type { ImportedWork } from "@/lib/integrations/types";
import { reportError } from "@/lib/errors/report";

/**
 * Fetch a researcher's public works + current affiliation from their ORCID
 * record, with OpenAlex filling in behind. Returns them for the profile editor
 * to PREFILL — the member reviews and chooses what to save; nothing is written.
 *
 * Every outcome carries a `code` the editor turns into words in the member's
 * language: 400 invalid | checksum (the iD itself is wrong), 404 not_found (no
 * such record), 503 unavailable (ORCID didn't answer), 500 failed.
 */
export async function GET(request: NextRequest) {
  const { userId } = await auth();
  if (!userId) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  const parsed = parseOrcidId(request.nextUrl.searchParams.get("orcid"));
  if (!parsed.ok) {
    const code = parsed.reason === "checksum" ? "checksum" : "invalid";
    return NextResponse.json({ error: "Invalid ORCID iD", code }, { status: 400 });
  }
  const orcid = parsed.id;

  try {
    const [orcidResult, openAlexWorks] = await Promise.all([
      fetchOrcid(orcid),
      // OpenAlex is the optional supplement: a failure (timeout, or a refusal
      // once the shared keyless budget is spent) degrades to ORCID-only and
      // is reported.
      fetchOpenAlexWorks(orcid).catch((error: unknown) => {
        reportError(error, { route: "profile/import/orcid", tags: { source: "openalex" } });
        return [] as ImportedWork[];
      }),
    ]);

    return NextResponse.json({
      works: mergeImportedWorks(orcidResult.works, openAlexWorks),
      affiliations: orcidResult.affiliations,
    });
  } catch (error) {
    if (error instanceof OrcidImportError && error.kind === "not_found") {
      // The member's typo, not something an operator can act on.
      return NextResponse.json({ error: "No ORCID record", code: "not_found" }, { status: 404 });
    }
    reportError(error, { route: "profile/import/orcid" });
    const upstream =
      error instanceof OrcidImportError ||
      (error instanceof DOMException && (error.name === "TimeoutError" || error.name === "AbortError")) ||
      (error instanceof TypeError && /fetch failed/i.test(error.message));
    return upstream
      ? NextResponse.json({ error: "ORCID unavailable", code: "unavailable" }, { status: 503 })
      : NextResponse.json({ error: "Import failed", code: "failed" }, { status: 500 });
  }
}
