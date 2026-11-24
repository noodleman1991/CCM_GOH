import type { Block } from "payload";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { pickerAdmin } from "@/payload/blocks/picker";

/**
 * `community-directory` — a grid of community cards for a page (Pages only):
 * the regional communities, or the communities of shared experience. Each
 * card takes its name, tagline and picture from that community's own record;
 * this section holds only its heading, intro and which group it lists.
 * Rendered by components/blocks/community-directory.tsx.
 */
export const communityDirectory: Block = {
  slug: "communityDirectory",
  interfaceName: "CommunityDirectoryBlock",
  labels: { singular: "Community cards", plural: "Community cards" },
  admin: pickerAdmin("community-carousel", "Content", "A grid of community cards: the regional communities or the communities of shared experience"),
  fields: [
    {
      name: "group",
      type: "select",
      label: "Which communities",
      required: true,
      defaultValue: "regional",
      options: [
        { label: "Regional communities", value: "regional" },
        { label: "Communities of shared experience", value: "shared" },
      ],
      admin: { description: "Names, taglines and pictures come from each community's own page in the CMS." },
    },
    localizedText("heading", { label: "Heading (optional)" }),
    localizedTextarea("intro", { label: "Intro (optional)" }),
  ],
};
