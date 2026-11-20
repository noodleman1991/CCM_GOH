import type { Block } from "payload";
import { localizedRichText } from "@/payload/fields/localized";
import { sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";

/** `text-section` — writing in the full editor: headings, lists, links, pictures,
 *  video, info boxes, charts, tables and key figures (components/blocks/text-section.tsx). */
export const textSection: Block = {
  slug: "textSection",
  interfaceName: "TextSectionBlock",
  labels: { singular: "Text", plural: "Text sections" },
  admin: pickerAdmin("text", "Text & media", "Writing with headings, lists, links, pictures, charts and tables"),
  fields: moreOptions([
    localizedRichText("body", {
      label: "Text",
      required: true,
      admin: { description: "Type / to add a heading, picture, video, chart, table or key figures." },
    }),
    {
      name: "width",
      label: "Width",
      type: "select",
      defaultValue: "reading",
      options: [
        { label: "Reading width (best for text)", value: "reading" },
        { label: "Wide", value: "wide" },
      ],
    },
    sectionPaddingField("padding"),
  ]),
};
