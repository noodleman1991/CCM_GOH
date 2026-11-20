import type { FieldHook } from "payload";
import { chartData } from "@/lib/data/chart-data";

type Sibling = Record<string, unknown>;
export type ChartRender = { svg: string | null; status: "ok" | "failed" };

/**
 * Draws a rich-text chart when it is saved in the CMS (2026-11-20).
 *
 * The members' story editor sends its charts to /api/story-blocks/render and
 * stores the SVG; a chart added in the CMS had nothing to fill `renderedSvg`,
 * so the site — which only shows a chart whose status is "ok" — withheld every
 * one of them. Now the stored fields draw themselves on save, through the same
 * engine (lazily imported: it brings jsdom).
 *
 * "Paste data", when filled, replaces the rows below it, so the editor sees
 * exactly what was read from the paste — once: the box is emptied after use,
 * so later saves keep the editor's changes to the rows, and a series the new
 * paste names again keeps its highlight (review fix 2026-11-21).
 */
export async function renderChartFields(sibling: Sibling): Promise<ChartRender> {
  const pasted = typeof sibling.pastedData === "string" ? sibling.pastedData.trim() : "";
  if (pasted) {
    const parsed = chartData(pasted);
    if (parsed.series.length > 0) {
      const before = Array.isArray(sibling.series) ? (sibling.series as Sibling[]) : [];
      const highlighted = new Set(before.filter((s) => s?.highlight === true).map((s) => s.name));
      sibling.labels = parsed.labels;
      sibling.series = parsed.series.map((s) => ({ name: s.name, values: s.values, ...(highlighted.has(s.name) ? { highlight: true } : {}) }));
      sibling.pastedData = null;
    }
  }
  const { renderStoryBlock } = await import("@/lib/story-blocks/render");
  const result = renderStoryBlock("chart", {
    chartType: sibling.chartType ?? "bar",
    title: sibling.title ?? undefined,
    unit: sibling.unit ?? undefined,
    data: Array.isArray(sibling.data) ? sibling.data : undefined,
    labels: Array.isArray(sibling.labels) ? sibling.labels : undefined,
    series: Array.isArray(sibling.series) ? sibling.series : undefined,
    annotations: Array.isArray(sibling.annotations) ? sibling.annotations : undefined,
    threshold: sibling.threshold && typeof (sibling.threshold as Sibling).value === "number" ? sibling.threshold : undefined,
  });
  return result.status === "ok" ? { svg: result.svg, status: "ok" } : { svg: null, status: "failed" };
}

/** One render per save, shared by the two stored fields (they run back to back on the same row). */
const pending = new WeakMap<object, Promise<ChartRender>>();
function renderOnce(sibling: Sibling): Promise<ChartRender> {
  let p = pending.get(sibling);
  if (!p) {
    p = renderChartFields(sibling);
    pending.set(sibling, p);
  }
  return p;
}

export const renderedSvgHook: FieldHook = async ({ siblingData }) => (await renderOnce(siblingData as Sibling)).svg;
export const renderStatusHook: FieldHook = async ({ siblingData }) => (await renderOnce(siblingData as Sibling)).status;
