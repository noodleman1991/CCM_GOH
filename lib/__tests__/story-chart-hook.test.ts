import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";
import { createElement } from "react";

vi.mock("server-only", () => ({}));
// The renderer's own dependencies that need the Next runtime (same stubs as portable-text-renderer-code.test.tsx).
vi.mock("@/i18n/navigation", () => ({ Link: ({ children }: { children: unknown }) => children }));
vi.mock("@/components/cookie-consent/youtube-consent-gate", () => ({ YouTubeConsentGate: () => null }));
vi.mock("@/components/ui/zoomable-image", () => ({ ZoomableImage: () => null }));

import { renderChartFields } from "@/payload/hooks/render-story-chart";
import { richTextEmbedBlocks, richTextStoryChart } from "@/payload/blocks/rich-text-embeds";
import PortableTextRenderer from "@/components/portable-text-renderer";

type AnyField = { name?: string; hooks?: { beforeChange?: unknown[] } };
const chartField = (name: string) => (richTextStoryChart.fields as AnyField[]).find((f) => f.name === name);

describe("a chart added in the CMS is drawn when it is saved", () => {
  it("draws from pasted data", async () => {
    const result = await renderChartFields({ chartType: "bar", pastedData: "A 1, B 2" });
    expect(result.status).toBe("ok");
    expect(result.svg).toContain("<svg");
  });

  it("uses a paste once, so the next save keeps the editor's highlight (review fix 2026-11-21)", async () => {
    const row: Record<string, unknown> = { chartType: "line", pastedData: "Year\tNorth\tSouth\n2022\t1\t2\n2023\t3\t4" };
    await renderChartFields(row);
    expect(row.pastedData).toBeNull();
    // The editor ticks the story series, then saves again.
    (row.series as Array<Record<string, unknown>>)[1].highlight = true;
    await renderChartFields(row);
    expect((row.series as Array<Record<string, unknown>>).map((s) => s.highlight ?? false)).toEqual([false, true]);
  });

  it("keeps a series' highlight when a new paste names it again", async () => {
    const row: Record<string, unknown> = {
      chartType: "line",
      series: [{ name: "North", values: [1], highlight: true }],
      pastedData: "Year\tNorth\tSouth\n2022\t5\t6",
    };
    await renderChartFields(row);
    expect(row.series).toEqual([
      { name: "North", values: [5], highlight: true },
      { name: "South", values: [6] },
    ]);
  });

  it("draws from the rows below when nothing is pasted", async () => {
    const result = await renderChartFields({ chartType: "bar", labels: ["A", "B"], series: [{ name: "v", values: [1, 2] }] });
    expect(result.status).toBe("ok");
  });

  it("fills the rows below from the paste, so the editor sees what was read", async () => {
    const sibling: Record<string, unknown> = { chartType: "bar", pastedData: "Place\t2022\t2023\nGazi\t60\t72" };
    await renderChartFields(sibling);
    expect(sibling.labels).toEqual(["Gazi"]);
    expect(sibling.series).toEqual([
      { name: "2022", values: [60] },
      { name: "2023", values: [72] },
    ]);
  });

  it("marks a chart with nothing to draw as failed, so the site withholds it", async () => {
    expect(await renderChartFields({ chartType: "bar" })).toEqual({ svg: null, status: "failed" });
  });

  it("runs on every save through the stored fields' hooks", () => {
    expect(chartField("renderedSvg")?.hooks?.beforeChange?.length).toBe(1);
    expect(chartField("renderStatus")?.hooks?.beforeChange?.length).toBe(1);
    expect(chartField("pastedData")).toBeTruthy();
  });
});

describe("tables and key figures inside rich text", () => {
  it("are offered in the editor", () => {
    expect(richTextEmbedBlocks.map((b) => b.slug)).toEqual(expect.arrayContaining(["dataTable", "keyFigures"]));
  });

  it("render on the site", () => {
    const value = [
      { _type: "dataTable", _key: "t", data: "Region\tShare\nSSA\t72%", highlight: "column:Share" },
      { _type: "keyFigures", _key: "k", items: [{ id: "a", value: "72%", label: "lost income" }, { id: "b", value: "3", label: "regions" }] },
    ];
    const out = renderToStaticMarkup(createElement(PortableTextRenderer, { value: value as never, locale: "en" }));
    expect(out).toContain("<table");
    expect(out).toContain('data-highlight="column"');
    expect(out).toContain("lost income");
  });
});
