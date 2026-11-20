import type { Block } from "payload";
import { localizedText } from "@/payload/fields/localized";
import { sectionPaddingField, uploadField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";

/** `picture-layout` — 1–12 pictures in a grid, a feature layout, a pair or full width
 *  (components/blocks/picture-layout.tsx). Visitors can click a picture to enlarge it. */
export const pictures: Block = {
  slug: "pictures",
  interfaceName: "PicturesBlock",
  labels: { singular: "Picture layout", plural: "Picture layouts" },
  admin: pickerAdmin("picture-layout", "Text & media", "Pictures in a grid, a feature layout, a pair or full width"),
  fields: moreOptions([
    localizedText("heading", { label: "Heading (optional)" }),
    {
      name: "layout",
      label: "Layout",
      type: "select",
      defaultValue: "grid",
      options: [
        { label: "Grid — pictures the same size", value: "grid" },
        { label: "Feature — the first picture large, the rest beside it", value: "feature" },
        { label: "Side by side — two at a time", value: "pair" },
        { label: "Full width — one under another", value: "full" },
      ],
    },
    {
      name: "items",
      label: "Pictures",
      type: "array",
      minRows: 1,
      maxRows: 12,
      labels: { singular: "Picture", plural: "Pictures" },
      fields: [
        uploadField("image", "media", { required: true, label: "Picture" }),
        localizedText("alt", { label: "Describe the picture", admin: { description: "For people using screen readers. Leave empty if the caption says it." } }),
        localizedText("caption", { label: "Caption (optional)" }),
        { name: "credit", type: "text", label: "Credit (optional)", admin: { description: "Who took or made it." } },
      ],
    },
    sectionPaddingField("padding"),
  ]),
};
