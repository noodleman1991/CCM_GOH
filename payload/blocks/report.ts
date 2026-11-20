import type { Block } from "payload";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";

/** `report` — one report, featured: its cover, summary and the ways to read it
 *  (components/blocks/report-spotlight.tsx, 2026-11-20). The report is read
 *  when the page is shown, so it stays current and an unpublished one never shows. */
export const report: Block = {
  slug: "report",
  interfaceName: "ReportBlock",
  labels: { singular: "Report", plural: "Report sections" },
  admin: pickerAdmin("report", "Data & reports", "One report with its cover, summary and the ways to read it"),
  fields: moreOptions([
    {
      name: "item",
      type: "relationship",
      relationTo: ["researchOutputs", "readerDocuments"],
      required: true,
      // The page reads the report when it renders; the section itself stores only which one (review fix 2026-11-21).
      maxDepth: 0,
      label: "Report",
      admin: { description: "The report to feature: a research output, or a document in the reader." },
    },
    localizedText("heading", { label: "Heading (optional)", admin: { description: "Shown above the report, e.g. “Our latest report”." } }),
    localizedTextarea("blurb", {
      label: "Why read it (optional)",
      admin: { description: "A sentence or two in your words. Leave empty to use the report's own summary." },
    }),
    sectionPaddingField("padding"),
  ]),
};
