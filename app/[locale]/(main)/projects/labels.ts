import { getTranslations } from "next-intl/server";
import { yearsOf } from "@/components/projects/project-frame";

type ProjectsT = Awaited<ReturnType<typeof getTranslations<"projects">>>;

/** "2023–2025", "Since 2024", "Until 2025", or null — years kept as plain text so no locale groups them ("2,023"). */
export function yearsLabel(t: ProjectsT, startDate: string | null, endDate: string | null): string | null {
  const { start, end } = yearsOf(startDate, endDate);
  if (start && end) return start === end ? String(start) : t("years.range", { start: String(start), end: String(end) });
  if (start) return t("years.since", { start: String(start) });
  if (end) return t("years.until", { end: String(end) });
  return null;
}

/** The stage in the reader's language; null for none or an unknown value. */
export function stageLabel(t: ProjectsT, stage: string | null): string | null {
  if (!stage) return null;
  const key = `stage.${stage}` as Parameters<ProjectsT>[0];
  return t.has(key) ? t(key) : null;
}
