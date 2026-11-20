import "server-only";
import { activeBackend } from "@/lib/content/internal/backend";
import { safe } from "@/lib/content/internal/safe";
import { reportSpotlight, type ReportKind, type ReportSpotlightView } from "@/lib/content/internal/payload/reports";
import type { Locale } from "@/lib/content/types";

export type { ReportKind, ReportSpotlightView };

/** A report to feature in the Report section (2026-11-20); null unless published. */
export async function getReportSpotlight(kind: ReportKind, id: string, locale: Locale): Promise<ReportSpotlightView | null> {
  if (activeBackend("system") !== "payload") return null;
  return safe("report spotlight", null, () => reportSpotlight(kind, id, locale));
}
