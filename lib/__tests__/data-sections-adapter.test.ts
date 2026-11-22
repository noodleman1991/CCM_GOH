import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));

import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { chartData, chartSectionSvg } from "@/lib/data/chart-section";

type Row = Record<string, unknown>;
const one = (row: Row) => (pageBlocks([row]) ?? [])[0] as Row | undefined;

const media = { id: "m1", url: "https://cdn.example.org/a.jpg", mimeType: "image/jpeg", width: 1200, height: 800, alt: "Boats" };

describe("data and picture sections reach the site in their components' shape", () => {
  it("a data table keeps its pasted data for the component to parse", () => {
    const block = one({ blockType: "dataTable", id: "t1", heading: "Losses", data: "x\ty\n1\t2", firstColumnLabels: true, highlight: "column:y" });
    expect(block?._key).toEqual(expect.any(String));
    expect(block).toMatchObject({ _type: "data-table", heading: "Losses", data: "x\ty\n1\t2", firstColumnLabels: true, highlight: "column:y" });
  });

  it("a data table with nothing pasted is left out", () => {
    expect(one({ blockType: "dataTable", id: "t2", data: "  " })).toBeUndefined();
  });

  it("a chart arrives with what to draw; the page draws it (2026-11-22)", () => {
    const block = one({ blockType: "chart", id: "c1", chartType: "bar", data: "Gazi 72, Vanga 64", highlight: "Value", alt: "Gazi lost most" });
    expect(block?._type).toBe("chart-section");
    expect(block?.chart).toMatchObject({ chartType: "bar", data: "Gazi 72, Vanga 64", highlight: "Value" });
    expect(chartSectionSvg(block?.chart as object)).toContain("<svg");
    expect(block?.alt).toBe("Gazi lost most");
  });

  it("a chart with no usable data is left out", () => {
    expect(one({ blockType: "chart", id: "c2", chartType: "bar", data: "" })).toBeUndefined();
  });

  it("pictures without an image are dropped, and a layout with none left is left out", () => {
    const block = one({
      blockType: "pictures",
      id: "p1",
      layout: "feature",
      items: [{ id: "i1", image: media, caption: "Harbour", credit: "A. Person" }, { id: "i2", image: null }],
    });
    expect(block?._type).toBe("picture-layout");
    expect(block?.layout).toBe("feature");
    expect((block?.items as Row[]).length).toBe(1);
    expect((block?.items as Row[])[0]).toMatchObject({ caption: "Harbour", credit: "A. Person" });
    expect(one({ blockType: "pictures", id: "p2", items: [{ id: "i3", image: null }] })).toBeUndefined();
  });

  it("key figures keep their order", () => {
    const block = one({
      blockType: "keyFigures",
      id: "k1",
      items: [
        { id: "a", value: "72%", label: "lost income" },
        { id: "b", value: "1,204", label: "households", note: "2023" },
      ],
    });
    expect(block?._type).toBe("key-figures");
    expect((block?.items as Row[]).map((i) => i.value)).toEqual(["72%", "1,204"]);
    expect((block?.items as Row[])[1].note).toBe("2023");
  });

  it("text arrives as the Portable Text the renderer reads", () => {
    const body = {
      root: {
        type: "root",
        version: 1,
        children: [{ type: "paragraph", version: 1, children: [{ type: "text", version: 1, text: "Hello", format: 0 }] }],
      },
    };
    const block = one({ blockType: "textSection", id: "x1", body, width: "wide" });
    expect(block?._type).toBe("text-section");
    expect(block?.width).toBe("wide");
    expect(JSON.stringify(block?.body)).toContain("Hello");
  });
});

describe("chartSectionSvg", () => {
  it("highlights the series named by the editor, whatever its case", () => {
    const svg = chartSectionSvg({ chartType: "groupedBar", data: "Place\t2022\t2023\nGazi\t60\t72\nVanga\t50\t64", highlight: "2023" });
    expect(svg).toContain("<svg");
    expect(chartSectionSvg({ chartType: "groupedBar", data: "Place\t2022\t2023\nGazi\t60\t72", highlight: "2023" })).not.toBe(
      chartSectionSvg({ chartType: "groupedBar", data: "Place\t2022\t2023\nGazi\t60\t72", highlight: null }),
    );
  });
  it("is null for nothing to draw", () => {
    expect(chartSectionSvg({ chartType: "bar", data: "words only" })).toBeNull();
  });
});

describe("chartData — the first row of a spreadsheet paste is always its column names", () => {
  it("keeps years as series names, not data", () => {
    expect(chartData("Place\t2022\t2023\nGazi\t60\t72\nVanga\t50\t64")).toEqual({
      labelColumn: "Place",
      labels: ["Gazi", "Vanga"],
      series: [
        { name: "2022", values: [60, 50] },
        { name: "2023", values: [72, 64] },
      ],
    });
  });
  it("still reads loose pairs", () => {
    expect(chartData("Gazi 72, Vanga 64").labels).toEqual(["Gazi", "Vanga"]);
  });
});
