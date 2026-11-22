import { describe, expect, it, vi } from "vitest";
import { renderToStaticMarkup } from "react-dom/server";

const loaded = vi.hoisted(() => [] as string[]);
vi.mock("server-only", () => ({}));
vi.mock("jsdom", async (importOriginal) => {
  loaded.push("jsdom");
  return await importOriginal();
});

import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import ChartSection from "@/components/blocks/data/chart-section";

const row = { blockType: "chart", id: "c1", chartType: "bar", data: "Gazi 72, Vanga 64", alt: "Gazi lost most", caption: "Income lost" };

/**
 * The chart engine sanitizes with jsdom, a large module. Reading a page's
 * sections happens on every page, so it must not load jsdom; only a page
 * that shows a chart does (2026-11-22).
 */
describe("the chart engine loads only where a chart is shown", () => {
  it("reading a page with a Chart section loads no jsdom", () => {
    const [block] = (pageBlocks([row]) ?? []) as Array<Record<string, unknown>>;
    expect(block).toMatchObject({ _type: "chart-section", alt: "Gazi lost most", caption: "Income lost" });
    expect(loaded).toEqual([]);
  });

  it("showing it draws the chart", async () => {
    const [block] = (pageBlocks([row]) ?? []) as Array<Record<string, unknown>>;
    const out = renderToStaticMarkup(await ChartSection({ ...(block as object), locale: "en" }));
    expect(out).toContain("<svg");
    expect(out).toContain("Income lost");
    expect(loaded).toEqual(["jsdom"]);
  });

  it("shows nothing when the data can't be drawn", async () => {
    expect(await ChartSection({ chart: { chartType: "bar", data: "" }, locale: "en" })).toBeNull();
  });
});
