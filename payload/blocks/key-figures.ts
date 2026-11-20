import type { Block } from "payload";
import { localizedText } from "@/payload/fields/localized";
import { sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";

/** The figures' own fields — shared with key figures inside rich text (rich-text-embeds.ts). */
export function keyFigureItemsField({ localized }: { localized: boolean }) {
  const text = localized ? localizedText : (name: string, opts: object = {}) => ({ name, type: "text" as const, ...opts });
  return {
    name: "items",
    label: "Figures",
    type: "array" as const,
    minRows: 2,
    maxRows: 6,
    labels: { singular: "Figure", plural: "Figures" },
    fields: [
      text("value", { required: true, label: "Figure", admin: { description: "e.g. 72%, 1,204, $3m, Over 300" } }),
      text("label", { required: true, label: "What it counts" }),
      text("note", { label: "Small print (optional)" }),
    ],
  };
}

/** `key-figures` — two to six big numbers that count up as they come into view
 *  (components/blocks/data/key-figures.tsx). */
export const keyFigures: Block = {
  slug: "keyFigures",
  interfaceName: "KeyFiguresBlock",
  labels: { singular: "Key figures", plural: "Key figures sections" },
  admin: pickerAdmin("key-figures", "Data & reports", "Two to six big numbers that count up into view"),
  fields: moreOptions([
    localizedText("heading", { label: "Heading (optional)" }),
    keyFigureItemsField({ localized: true }),
    localizedText("source", { label: "Source (optional)" }),
    sectionPaddingField("padding"),
  ]),
};
