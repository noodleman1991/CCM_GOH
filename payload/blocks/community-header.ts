import type { Block } from "payload";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { imageField, linksArrayField, sectionPaddingField } from "@/payload/blocks/shared";
import { pickerAdmin } from "@/payload/blocks/picker";
import { moreOptions } from "@/payload/blocks/more-options";

/** The header's accent colours — all from the CCM palette (lib/ccm-colors.ts). */
export const HEADER_ACCENTS = [
  { value: "gold", label: "Gold" },
  { value: "sky", label: "Sky blue" },
  { value: "aqua", label: "Aqua" },
  { value: "green", label: "Green" },
  { value: "amber", label: "Amber" },
] as const;

/**
 * `community-header` — the community's own header (components/blocks/community-header.tsx).
 * Community pages only. Every word and the picture can be set here; anything
 * left empty falls back to the community's own details (name, tagline) and,
 * for a regional community, to its map.
 */
export const communityHeader: Block = {
  slug: "communityHeader",
  interfaceName: "CommunityHeaderBlock",
  labels: { singular: "Community header", plural: "Community headers" },
  admin: pickerAdmin("community-header", "Openings", "The community's own header: its name, picture and ways to join"),
  fields: moreOptions([
    localizedText("kicker", {
      label: "Small line above the heading (optional)",
      admin: { description: "Empty: “Regional Community of Practice”, or “Community of practice” for other communities." },
    }),
    localizedText("title", {
      label: "Heading (optional)",
      admin: { description: "Empty: the community's name." },
    }),
    localizedTextarea("intro", {
      label: "Intro (optional)",
      admin: { description: "Empty: the community's tagline, or a standard welcome line." },
    }),
    {
      ...linksArrayField("links", { maxRows: 2 }),
      label: "Buttons (optional)",
      admin: { description: "Up to two. Empty: “Get involved”." },
    },
    {
      ...imageField("image"),
      label: "Picture (optional)",
      admin: { description: "Empty: a regional community shows its region on the map." },
    },
    {
      name: "accent",
      label: "Accent colour",
      type: "select",
      defaultValue: "gold",
      options: [...HEADER_ACCENTS],
      admin: { description: "Colours the small line, the picture's frame and the numbers." },
    },
    {
      name: "showNumbers",
      label: "Show the community's numbers",
      type: "checkbox",
      defaultValue: true,
      admin: { description: "Members, case studies and stories, counted live. Zeros are never shown." },
    },
    sectionPaddingField("padding"),
  ]),
};
