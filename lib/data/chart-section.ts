import "server-only";
import { chartData } from "@/lib/data/chart-data";
import { renderStoryBlock } from "@/lib/story-blocks/render";
import type { ChartInput, ChartType } from "@/lib/story-blocks/chart-svg";

export { chartData };

/** The Chart section's settings, as the page reads them (one language). */
export interface ChartSectionSettings {
  chartType?: unknown;
  data?: unknown;
  highlight?: unknown;
  heading?: unknown;
  unit?: unknown;
  annotations?: unknown;
  threshold?: unknown;
}

const TYPES: ChartType[] = ["bar", "groupedBar", "stackedBar", "line", "area", "pie", "donut"];
const str = (v: unknown) => (typeof v === "string" && v.trim() ? v.trim() : undefined);

/**
 * The Chart section drawn by the hub's chart engine — the same one the
 * members' studio and rich-text charts use — from the data the editor
 * pasted. The series whose name matches "Series to highlight" (any case)
 * becomes the story series. `null` when there is nothing to draw.
 */
export function chartSectionSvg(settings: ChartSectionSettings): string | null {
  const parsed = chartData(typeof settings.data === "string" ? settings.data : "");
  if (parsed.series.length === 0) return null;
  const wanted = str(settings.highlight)?.toLowerCase();
  const chartType = TYPES.includes(settings.chartType as ChartType) ? (settings.chartType as ChartType) : "bar";
  const annotations = (Array.isArray(settings.annotations) ? settings.annotations : [])
    .map((a) => ({ atLabel: str((a as Record<string, unknown>)?.atLabel), text: str((a as Record<string, unknown>)?.text) }))
    .filter((a): a is { atLabel: string; text: string } => Boolean(a.atLabel && a.text));
  const t = settings.threshold && typeof settings.threshold === "object" ? (settings.threshold as Record<string, unknown>) : {};
  const input: ChartInput = {
    chartType,
    title: str(settings.heading),
    unit: str(settings.unit),
    labels: parsed.labels,
    series: parsed.series.map((s) => ({ ...s, highlight: wanted !== undefined && s.name.toLowerCase() === wanted })),
    ...(annotations.length > 0 ? { annotations } : {}),
    ...(typeof t.value === "number" ? { threshold: { value: t.value, ...(str(t.label) ? { label: str(t.label) } : {}) } } : {}),
  };
  const result = renderStoryBlock("chart", input);
  return result.status === "ok" ? result.svg : null;
}
