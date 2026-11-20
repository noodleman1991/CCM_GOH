import { existsSync } from "node:fs";
import { describe, expect, it } from "vitest";
import type { Block, Field } from "payload";
import { chart, dataTable, keyFigures, pictures, textSection } from "@/payload/blocks";
import { SECTION_GROUPS, SECTION_PICTURES } from "@/payload/blocks/picker";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";

type AnyField = Record<string, any>; // eslint-disable-line @typescript-eslint/no-explicit-any

/** Every named field of a block, looking inside unnamed containers (collapsibles, rows). */
function named(fields: Field[]): AnyField[] {
  return fields.flatMap((f) => {
    const any = f as AnyField;
    if ("name" in f) return [any];
    return Array.isArray(any.fields) ? named(any.fields) : [];
  });
}
const field = (block: Block, name: string) => named(block.fields).find((f) => f.name === name);

describe("the new data and picture sections (admin)", () => {
  it("have plain names in the right picker groups", () => {
    expect([textSection, pictures, dataTable, chart, keyFigures].map((b) => [b.slug, b.labels?.singular, b.admin?.group])).toEqual([
      ["textSection", "Text", "Text & media"],
      ["pictures", "Picture layout", "Text & media"],
      ["dataTable", "Data table", "Data & reports"],
      ["chart", "Chart", "Data & reports"],
      ["keyFigures", "Key figures", "Data & reports"],
    ]);
  });

  it("put 'Data & reports' between Content and Maps", () => {
    expect(SECTION_GROUPS).toEqual(["Openings", "Text & media", "Content", "Data & reports", "Maps", "Calls to action", "Logos & quotes"]);
  });

  it("are offered everywhere the section library is", () => {
    expect(HOMEPAGE_SECTIONS.map((b) => b.slug)).toEqual(expect.arrayContaining(["textSection", "pictures", "dataTable", "chart", "keyFigures"]));
  });

  it("each has a picture in the picker", () => {
    for (const key of ["text", "picture-layout", "data-table", "chart", "key-figures"] as const) {
      expect(existsSync(`public${SECTION_PICTURES[key]}`)).toBe(true);
    }
  });

  it("limit pictures to 12 and key figures to 2–6", () => {
    expect(field(pictures, "items")?.maxRows).toBe(12);
    expect(field(pictures, "items")?.minRows).toBe(1);
    expect([field(keyFigures, "items")?.minRows, field(keyFigures, "items")?.maxRows]).toEqual([2, 6]);
  });

  it("offer the four picture layouts, grid first", () => {
    expect(field(pictures, "layout")?.options.map((o: { value: string }) => o.value)).toEqual(["grid", "feature", "pair", "full"]);
    expect(field(pictures, "layout")?.defaultValue).toBe("grid");
  });

  it("table: paste box is translatable and required, highlight is set from the preview", () => {
    expect(field(dataTable, "data")).toMatchObject({ type: "textarea", localized: true, required: true });
    expect(field(dataTable, "preview")?.admin?.components?.Field).toBe("@/payload/components/table-preview#TablePreview");
    expect(field(dataTable, "highlight")?.admin?.hidden).toBe(true);
    expect(field(dataTable, "firstColumnLabels")?.defaultValue).toBe(true);
  });

  it("chart: the engine's chart types, bar first, and alt text required", () => {
    expect(field(chart, "chartType")?.options.map((o: { value: string }) => o.value)).toEqual([
      "bar",
      "groupedBar",
      "stackedBar",
      "line",
      "area",
      "pie",
      "donut",
    ]);
    expect(field(chart, "alt")).toMatchObject({ localized: true, required: true });
    expect(field(chart, "data")).toMatchObject({ type: "textarea", localized: true, required: true });
  });

  it("text: rich text with a reading width by default", () => {
    expect(field(textSection, "body")).toMatchObject({ type: "richText", localized: true, required: true });
    expect(field(textSection, "width")?.defaultValue).toBe("reading");
  });
});
