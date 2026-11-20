import type { Block, CollectionConfig } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { imageField } from "@/payload/blocks/shared";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { documentIdField } from "@/payload/fields/document-id";
import { slugField } from "@/payload/fields/slug";
import { sectionsField } from "@/payload/fields/sections";
import { livePreviewAt } from "@/payload/fields/live-preview";
import { withChapter } from "@/payload/blocks/chapter";
import { withShortEnumNames } from "@/payload/fields/short-enum-names";
import { communityHeader } from "@/payload/blocks";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";

/** What a special community's page can hold: its header plus the whole
 *  homepage library, each with a "Page menu" setting. No members list — that
 *  section lists a region's members. */
export const SPECIAL_COMMUNITY_SECTIONS: Block[] = [communityHeader, ...HOMEPAGE_SECTIONS]
  .map(withChapter)
  .map(withShortEnumNames);

/**
 * Communities of shared experience rather than of place — Indigenous
 * communities, Youth, Small farmers & fisher peoples (special communities
 * spec 2026-11-20). One record per community: its details and its page, at
 * `/communities/<address>`, beside the seven regional communities.
 *
 * Kept apart from `regionalCommunities` on purpose: about thirty readers
 * (forms, the carousel, the sidebar, search, the atlas) assume that list is
 * exactly the seven regions.
 */
export const SpecialCommunities: CollectionConfig = {
  slug: "specialCommunities",
  defaultSort: "orderRank",
  labels: { singular: "Special community", plural: "Special communities" },
  admin: {
    group: "Site pages",
    useAsTitle: "name",
    defaultColumns: ["name", "slug", "_status"],
    description: "Communities of shared experience — Indigenous communities, Youth, Small farmers & fisher peoples: their details and their pages.",
    livePreview: livePreviewAt((data, locale) => `/${locale}/communities/${String(data.slug ?? "")}`),
  },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 },
  access: {
    read: publishedOnly,
    readVersions: isEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  fields: [
    documentIdField,
    slugField("name"),
    {
      type: "collapsible",
      label: "Details",
      admin: { initCollapsed: true },
      fields: [
        localizedText("name", { required: true }),
        localizedTextarea("tagline", {
          label: "Tagline",
          maxLength: 160,
          admin: { description: "One line about this community, shown on its card in menus and lists." },
        }),
        {
          name: "audiences",
          label: "Who this community is",
          type: "relationship",
          relationTo: "tags",
          hasMany: true,
          filterOptions: { category: { equals: "audience" } },
          admin: {
            description: "The audience tags that mark this community's content (e.g. Farmers and Fisher People). Used for the numbers in the header.",
          },
        },
        {
          ...imageField("cardImage"),
          label: "Card picture",
          admin: { description: "Shown on this community's card in lists." },
        },
        { name: "active", type: "checkbox", defaultValue: true, admin: { description: "Untick to take it out of menus and lists (the page stays reachable by its address)." } },
        { name: "orderRank", type: "number", label: "Order", defaultValue: 0, admin: { description: "Lower numbers come first in menus." } },
      ],
    },
    ...sectionsField({ blocks: SPECIAL_COMMUNITY_SECTIONS }),
    localizedText("meta_title", { label: "Meta Title" }),
    localizedTextarea("meta_description", { label: "Meta Description" }),
    { name: "noindex", type: "checkbox", defaultValue: false, label: "No Index" },
    imageField("ogImage"),
  ],
};
