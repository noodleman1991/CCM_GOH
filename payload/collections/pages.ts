import type { CollectionConfig } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { imageField } from "@/payload/blocks/shared";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import {
  atlasEmbed,
  carousel1,
  carousel2,
  communityDirectory,
  contentFeed,
  cta1,
  eventsCalendar,
  faqs,
  formNewsletter,
  gridRow,
  hero1,
  hero2,
  logoCloud1,
  peopleWidget,
  regionMap,
  sectionHeader,
  splitRow,
  submitStoryBanner,
  timelineRow,
} from "@/payload/blocks";
import { withTranslationStatus } from "@/payload/blocks/row-label";
import { sanityUpdatedAt } from "@/payload/fields/sanity-timestamps";
import { documentIdField } from "@/payload/fields/document-id";
import { lastEditedByField } from "@/payload/fields/last-edited-by";
import { slugField } from "@/payload/fields/slug";
import { livePreview } from "@/payload/fields/live-preview";
import { sectionsField } from "@/payload/fields/sections";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";
import { cascadeAddress, composeAddress, validateParent } from "@/payload/hooks/page-address";
import { arrangeForm } from "@/payload/fields/tabs";

/** Regular pages offer the homepage's section library (CMS project 4), plus
 *  community cards — the grids that list the communities (e.g. /communities). */
export const PAGE_SECTIONS = [...HOMEPAGE_SECTIONS, communityDirectory];

/**
 * Mirrors sanity/schemas/documents/page.ts. Verified against production_2
 * (2026-09-03): **36 documents, 0 drafts** — 9 slugs x 4 languages, a
 * complete `ar/en/es/fr` set for every slug, which is why Task 12 can group
 * on slug (spec §6). The 36 collapse to 9 Payload documents.
 *
 * No `versions.drafts`: there is not a single `drafts.page.*` record.
 *
 * ## `blocks` is localized at the ARRAY level, and that is not a stylistic call
 *
 * Everywhere else in this migration, Lane A collapses onto field-level
 * `localized: true` — the four language documents share one structure and
 * differ only in their text. For `page.blocks[]` that is **false in the real
 * data**. Measured across all 9 slug groups:
 *
 *   - 6 groups: identical block lists in all four languages.
 *   - `about`: en has 3 blocks, ar/es/fr have 4 (an extra `section-header`
 *     leading the page).
 *   - `research-and-action/impact-reports`: en is `[hero-1, grid-row]`,
 *     ar/es/fr are `[hero-1, split-row, split-row, split-row]`.
 *   - `research-and-action/toolkits`: en is `[hero-1, grid-row]`,
 *     ar/es/fr are `[hero-1, split-row]`.
 *
 * A shared structure cannot represent that. Forcing one would either render
 * an empty section header on the English About page or drop three
 * split-rows from three languages of Impact Reports. So the blocks field
 * itself is `localized: true`: each locale stores its own ordered list.
 *
 * Payload 3.88 then strips `localized` from the block sub-fields
 * (`sanitizeField`: `if (parentIsLocalized) delete field.localized`), which
 * is the correct outcome — the outer localization already gives each locale
 * a complete copy. See payload/fields/block-slot.ts for why every Lane-A
 * container in this task is localized the same way rather than only this one.
 *
 * ## Which blocks are offered
 *
 * Sanity's `page.blocks` declares 14 types; spec §6 ports 12 blocks total,
 * 5 of which are sub-blocks reached through their parent (splitContent and
 * splitImage inside splitRow.splitColumns; gridCard, gridAgenda and gridNews
 * inside gridRow.columns). The intersection of "declared on page.blocks" and
 * "ported, page-level" is these seven. The real data uses six of them
 * (hero-1 48, grid-row 50, split-row 20, cta-1 12, logo-cloud-1 4,
 * section-header 3); carousel-2 is declared by page.blocks and only ever
 * authored on the homepage, and is offered here for parity.
 *
 * ## Localization of the leaf fields
 *
 * `slug` is deliberately NOT localized: it is the grouping key, identical
 * across all four languages of every group (`about`, `feedback`,
 * `research-and-action/*`), which is exactly why slug-grouping works.
 * `title` and the SEO fields ARE localized — each language document carries
 * its own (`About` / `Acerca de` / `À propos` / `حول`, and matching
 * `meta_title`s). This differs from Task 5's Lane-B collections, where
 * meta_title is a single plain string; there the four languages live in one
 * document already, here they are four documents being merged.
 */
export const Pages: CollectionConfig = {
  slug: "pages",
  // A–Z by title in the admin list (user, 2026-09-30).
  defaultSort: "title",
  admin: {
    group: "Site pages",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "parent"],
    description: "The page shows the Sections below, in order. (The old per-language lists are kept hidden as a backup.)",
    livePreview,
  },
  // Drafts (2026-09-28): edits autosave as a draft and only reach visitors on
  // Publish. Saving a draft never touches the published row, so the live page
  // is unaffected until then.
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 },
  // Sub-pages (2026-11-20): a page's address follows its parent's, and its
  // sub-pages move with it when it's published at a new one.
  hooks: { beforeChange: [composeAddress], afterChange: [cascadeAddress] },
  access: {
    read: publishedOnly,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  fields: arrangeForm(
    [
      documentIdField,
      lastEditedByField,
      sanityUpdatedAt,
      localizedText("title"),
      slugField("title", {
        description: "This page's address, shared by all four languages. With a parent page it goes under the parent's address.",
      }),
      {
        name: "parent",
        type: "relationship",
        relationTo: "pages",
        label: "Parent page",
        index: true,
        // Not the page itself (picking one of its own sub-pages is refused on save).
        filterOptions: ({ id }) => (id ? { id: { not_equals: id } } : true),
        validate: validateParent,
        admin: {
          position: "sidebar",
          description: "Put this page under another one: its address becomes /parent/this-page and it shows breadcrumbs back to the parent.",
        },
      },
      {
        name: "blocks",
        type: "blocks",
        localized: true,
        label: "Page blocks",
        // Hidden since project 4: the page reads `sections` once it has any. Kept as the backup.
        admin: { hidden: true, description: "Compose the page from reusable blocks (drag to reorder). Each language has its own list." },
        // The first seven keep their order; the rest follow the picker's groups (spec §3.1).
        blocks: [
          hero1,
          sectionHeader,
          splitRow,
          gridRow,
          carousel2,
          cta1,
          logoCloud1,
          hero2,
          carousel1,
          timelineRow,
          faqs,
          contentFeed,
          eventsCalendar,
          peopleWidget,
          regionMap,
          atlasEmbed,
          submitStoryBanner,
          formNewsletter,
        ].map(withTranslationStatus),
      },
      // Declared AFTER `blocks` so Payload's `_2` table suffixing leaves the old tables intact.
      ...sectionsField({ blocks: PAGE_SECTIONS }),
      localizedText("meta_title", { label: "Title in search results" }),
      localizedTextarea("meta_description", { label: "Description in search results" }),
      { name: "noindex", type: "checkbox", defaultValue: false, label: "Keep out of search engines" },
      { ...imageField("ogImage"), label: "Picture when shared" },
      {
        name: "orderRank",
        type: "text",
        admin: { hidden: true, description: "Sanity's LexoRank orderRank string, preserved for editorial ordering." },
      },
    ],
    {
      contentLabel: "Page",
      top: ["title"],
      content: ["sectionFocus", "layoutPerLanguage", "sections", "sectionsByLanguage"],
      sharing: ["meta_title", "meta_description", "noindex", "ogImage"],
      sidebar: ["slug", "parent"],
    },
  ),
};
