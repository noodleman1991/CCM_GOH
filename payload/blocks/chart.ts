import type { Block } from "payload";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";
import { urlValidate } from "@/payload/fields/validation";

/** The chart engine's types (lib/story-blocks/chart-svg.ts), as editors read them. */
export const CHART_TYPE_OPTIONS = [
  { label: "Bars", value: "bar" },
  { label: "Bars side by side (several series)", value: "groupedBar" },
  { label: "Stacked bars", value: "stackedBar" },
  { label: "Line", value: "line" },
  { label: "Area", value: "area" },
  { label: "Pie", value: "pie" },
  { label: "Donut", value: "donut" },
];

/** `chart-section` — a chart drawn from pasted data by the hub's chart engine
 *  (components/blocks/data/chart-figure.tsx). */
export const chart: Block = {
  slug: "chart",
  interfaceName: "ChartSectionBlock",
  labels: { singular: "Chart", plural: "Charts" },
  admin: pickerAdmin("chart", "Data & reports", "A chart drawn from data you paste, one series highlighted"),
  fields: moreOptions([
    localizedText("heading", { label: "Title", admin: { description: "Shown above the chart." } }),
    { name: "chartType", label: "Kind of chart", type: "select", required: true, defaultValue: "bar", options: CHART_TYPE_OPTIONS },
    localizedTextarea("data", {
      label: "Data",
      required: true,
      admin: {
        rows: 6,
        description:
          "Paste from a spreadsheet: names in the first column, one column of numbers per series, column names in the first row. Or type pairs like: Gazi 72, Vanga 64.",
      },
    }),
    // What the chart will read from the paste, said back (2026-11-22).
    { name: "readBack", type: "ui", admin: { components: { Field: "@/payload/components/chart-data-preview#ChartDataPreview" } } },
    localizedText("highlight", {
      label: "Series to highlight (optional)",
      admin: { description: "Type the column name of the series that tells the story. It turns amber; the rest stay blue." },
    }),
    localizedText("unit", { label: "Unit (optional)", admin: { description: "e.g. %, households, °C — shown under the title." } }),
    localizedTextarea("alt", {
      label: "What the chart shows",
      required: true,
      admin: { description: "One or two sentences for people using screen readers, e.g. 'Most households in Gazi lost income after the 2023 floods.'" },
    }),
    {
      type: "collapsible",
      label: "Notes on the chart (optional)",
      admin: { initCollapsed: true },
      fields: [
        {
          name: "annotations",
          label: "Notes pinned to a point",
          type: "array",
          maxRows: 4,
          labels: { singular: "Note", plural: "Notes" },
          fields: [
            { name: "atLabel", type: "text", required: true, label: "At (the name in the first column)" },
            { name: "text", type: "text", required: true, maxLength: 80, label: "Note" },
          ],
        },
        {
          name: "threshold",
          type: "group",
          label: "Target line",
          fields: [
            { name: "value", type: "number", label: "Value" },
            { name: "label", type: "text", label: "Label" },
          ],
        },
      ],
    },
    localizedText("caption", { label: "Caption (optional)" }),
    localizedText("source", { label: "Source (optional)" }),
    { name: "sourceUrl", type: "text", label: "Source link (optional)", validate: urlValidate },
    sectionPaddingField("padding"),
  ]),
};
