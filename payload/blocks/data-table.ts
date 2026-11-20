import type { Block } from "payload";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";
import { urlValidate } from "@/payload/fields/validation";

/** The table's own fields — shared with the table inside rich text (rich-text-embeds.ts). */
export function dataTableFields({ localized }: { localized: boolean }) {
  const text = localized ? localizedText : (name: string, opts: object = {}) => ({ name, type: "text" as const, ...opts });
  const area = localized ? localizedTextarea : (name: string, opts: object = {}) => ({ name, type: "textarea" as const, ...opts });
  return [
    area("data", {
      label: "Table",
      required: true,
      admin: {
        description: "Paste from a spreadsheet: select the cells in Excel or Google Sheets, copy, and paste here. The first row is the header.",
        rows: 6,
      },
    }),
    {
      name: "preview",
      type: "ui" as const,
      admin: { components: { Field: "@/payload/components/table-preview#TablePreview" } },
    },
    { name: "highlight", type: "text" as const, admin: { hidden: true } },
    {
      name: "firstColumnLabels",
      type: "checkbox" as const,
      label: "The first column names each row",
      defaultValue: true,
      admin: { description: "Keeps it in view when the table scrolls sideways on a phone." },
    },
    text("caption", { label: "Caption (optional)" }),
    text("source", { label: "Source (optional)" }),
    { name: "sourceUrl", type: "text" as const, label: "Source link (optional)", validate: urlValidate },
  ];
}

/** `data-table` — a table pasted from a spreadsheet, with one column or row
 *  highlighted (components/blocks/data/data-table.tsx). */
export const dataTable: Block = {
  slug: "dataTable",
  interfaceName: "DataTableBlock",
  labels: { singular: "Data table", plural: "Data tables" },
  admin: pickerAdmin("data-table", "Data & reports", "A table pasted from a spreadsheet, one column or row highlighted"),
  fields: moreOptions([localizedText("heading", { label: "Heading (optional)" }), ...dataTableFields({ localized: true }), sectionPaddingField("padding")]),
};
