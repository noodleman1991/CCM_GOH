import type { CollectionConfig } from "payload";
import type { Block } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { imageField, relationshipField } from "@/payload/blocks/shared";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { SLUG_MAX_LENGTH, urlValidate } from "@/payload/fields/validation";
import { documentIdField } from "@/payload/fields/document-id";
import { lastEditedByField } from "@/payload/fields/last-edited-by";
import { slugField } from "@/payload/fields/slug";
import { sectionsField } from "@/payload/fields/sections";
import { livePreviewAt } from "@/payload/fields/live-preview";
import { withShortEnumNames } from "@/payload/fields/short-enum-names";
import { REGION_OPTIONS } from "@/payload/fields/regions";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";

/**
 * Mirrors sanity/schemas/documents/project.ts.
 *
 * Verified against production_2 (2026-09-04): **0 documents, 0 drafts**,
 * measured alongside two non-zero controls (agenda 29, regionalCommunityPage
 * 29) so the zero is a real zero and not an untokened query.
 *
 * Empty but **wired**: 7 live references. Spec §9 carries it across in full so
 * that launching needs no second migration. Built here; nothing is imported.
 * With no data, the Sanity schema is the only source of truth, so every
 * declared field is ported.
 *
 * ## Projects as pages (2026-11-20)
 *
 * A project is now a page at `/projects/<address>` built from sections, with
 * its own sub-pages (the `projectPages` collection, listed and ordered in the
 * "Pages in this project" tab). Hub content joins a project through its
 * "Part of project" field (payload/fields/projects.ts).
 *
 * Drafts are on, so the old lifecycle field `status` is now `stage`: a field
 * named `status` collides with Payload's own `_status` once drafts are on
 * (see payload-status-enum-collision in the project notes). The table had no
 * rows when it was renamed.
 *
 * Read access is `publishedOnly`: visitors see published projects only.
 *
 * `description` is Sanity's explicit four-language object ({en, es, fr, ar}),
 * so it maps directly onto a Payload localized field rather than a group.
 *
 * Sanity's validation rules are ported alongside the fields (slug
 * `maxLength: 96`, `urlRule` on `website`) — see
 * `payload/fields/validation.ts`. One could not be ported faithfully:
 * Sanity's `tags` rule is `Rule.max(6).warning("Aim for 3–4 tags; more than 6
 * dilutes them.")`, a SOFT warning that still saves. Payload's `Validate`
 * returns `string | true` only — a string blocks the save — and there is no
 * warning severity anywhere in its field config, so there is no way to
 * express "hint, but allow". `maxRows: 6` below is therefore a deliberate
 * hardening of a Sanity warning, recorded here rather than left to look like
 * a faithful port.
 */
/** What a project page (and each of its sub-pages) can hold: the whole section library. */
export const PROJECT_SECTIONS: Block[] = HOMEPAGE_SECTIONS.map(withShortEnumNames);

export const PROJECT_STAGES = [
  { label: "Planning", value: "planning" },
  { label: "Active", value: "active" },
  { label: "Completed", value: "completed" },
  { label: "On hold", value: "on-hold" },
  { label: "Cancelled", value: "cancelled" },
];

export const Projects: CollectionConfig = {
  slug: "projects",
  // A page that mentions a project carries only its name and address, never its sections or pages (review fix 2026-11-21).
  defaultPopulate: { name: true, slug: true, _status: true },
  labels: { singular: "Project", plural: "Projects" },
  admin: {
    group: "Projects",
    useAsTitle: "name",
    defaultColumns: ["name", "stage", "_status"],
    description: "Each project has its own page, made of sections, and can have pages of its own.",
    livePreview: livePreviewAt((data, locale) => `/${locale}/projects/${String(data.slug ?? "")}`),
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
    lastEditedByField,
    localizedText("name", { required: true, label: "Project name" }),
    {
      ...slugField("name", { maxLength: SLUG_MAX_LENGTH, description: "The project's address: /projects/<this>." }),
      admin: {
        position: "sidebar",
        description: "The project's address: /projects/<this>. Leave empty and it is made from the name when you save.",
      },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Page",
          description: "The project's main page: add sections and drag them into order.",
          fields: [...sectionsField({ blocks: PROJECT_SECTIONS })],
        },
        {
          label: "Pages in this project",
          description: "The project's other pages, in the order they appear in its menu. Drag to reorder; use “Create new” to add one.",
          fields: [
            {
              name: "pages",
              type: "join",
              label: "Pages",
              collection: "projectPages",
              on: "project",
              orderable: true,
              admin: { defaultColumns: ["title", "slug", "_status"] },
            },
          ],
        },
        {
          label: "Details",
          fields: [
            localizedTextarea("description", {
              label: "Summary",
              admin: { description: "Two or three sentences about the project, shown on its card and at the top of its page." },
            }),
            { name: "acronym", type: "text", admin: { description: "Short form or acronym of the project name." } },
            {
              name: "type",
              type: "select",
              defaultValue: "research",
              label: "Kind of project",
              options: [
                { label: "Research project", value: "research" },
                { label: "Implementation project", value: "implementation" },
                { label: "Pilot project", value: "pilot" },
                { label: "Community initiative", value: "community" },
                { label: "Policy initiative", value: "policy" },
                { label: "Technology project", value: "technology" },
                { label: "Other", value: "other" },
              ],
            },
            {
              name: "stage",
              type: "select",
              defaultValue: "active",
              label: "Stage",
              admin: { description: "Where the project is in its life." },
              options: PROJECT_STAGES,
            },
            {
              ...imageField("coverImage"),
              label: "Cover picture",
              admin: { description: "Shown on the project's card and behind its name at the top of its page." },
            },
            {
              name: "regions",
              type: "select",
              hasMany: true,
              label: "Regions",
              options: REGION_OPTIONS,
              admin: { description: "Where the project works." },
            },
            relationshipField("communities", "regionalCommunities", {
              hasMany: true,
              label: "Communities",
              admin: { description: "The hub communities this project belongs to. It is then listed on their pages." },
            }),
            relationshipField("leadOrganization", "organizations", { label: "Lead organisation" }),
            relationshipField("partnerOrganizations", "organizations", {
              hasMany: true,
              label: "Partner organisations",
            }),
            {
              type: "row",
              fields: [
                { name: "startDate", type: "date", label: "Start date", admin: { date: { pickerAppearance: "dayOnly" } } },
                { name: "endDate", type: "date", label: "End date", admin: { date: { pickerAppearance: "dayOnly" } } },
              ],
            },
            { name: "website", type: "text", label: "Project website", validate: urlValidate },
            imageField("logo"),
            {
              name: "location",
              type: "point",
              label: "Project location",
              admin: { description: "Primary location or headquarters of the project." },
            },
            {
              name: "coverageArea",
              type: "array",
              label: "Coverage area",
              admin: { description: "Areas where the project is active.", initCollapsed: true },
              fields: [
                { name: "location", type: "point" },
                { name: "name", type: "text", label: "Location name" },
                { name: "description", type: "textarea" },
              ],
            },
            relationshipField("tags", "tags", {
              hasMany: true,
              // Sanity's rule is `Rule.max(6).warning(…)` — a soft hint that still
              // saves. Payload has no warning outcome (see the header note), so this
              // is a hard cap: the only alternative was to drop the rule entirely.
              maxRows: 6,
              admin: { description: "3–4 focused tags work best (6 max)." },
            }),
          ],
        },
        {
          label: "Search & sharing",
          fields: [
            localizedText("meta_title", { label: "Title in search results" }),
            localizedTextarea("meta_description", { label: "Description in search results" }),
            { ...imageField("ogImage"), label: "Picture when shared" },
            { name: "noindex", type: "checkbox", defaultValue: false, label: "Keep out of search engines" },
          ],
        },
      ],
    },
    {
      name: "orderRank",
      type: "text",
      admin: { hidden: true, description: "Sanity's LexoRank orderRank string, preserved for editorial ordering." },
    },
  ],
};
