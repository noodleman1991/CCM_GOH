import type { CollectionConfig, TextField, TextFieldSingleValidation, Validate } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { imageField } from "@/payload/blocks/shared";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { documentIdField } from "@/payload/fields/document-id";
import { lastEditedByField } from "@/payload/fields/last-edited-by";
import { slugField } from "@/payload/fields/slug";
import { sectionsField } from "@/payload/fields/sections";
import { livePreviewVia } from "@/payload/fields/live-preview";
import { PROJECT_SECTIONS } from "@/payload/collections/projects";

const idOf = (value: unknown): string | undefined =>
  typeof value === "string" ? value : value && typeof value === "object" && "id" in value ? String((value as { id: unknown }).id) : undefined;

/**
 * A page's address only has to be unique inside its own project:
 * /projects/a/method and /projects/b/method are both fine.
 */
export const uniqueInProject: Validate<string> = async (value, { data, id, req }) => {
  if (typeof value !== "string" || !value.trim()) return true;
  const project = idOf((data as Record<string, unknown> | undefined)?.project);
  if (!project) return true;
  const found = await req.payload.find({
    collection: "projectPages",
    where: {
      and: [{ project: { equals: project } }, { slug: { equals: value } }, ...(id ? [{ id: { not_equals: id } }] : [])],
    },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
    pagination: false,
  });
  return found.docs.length > 0 ? "Another page in this project already uses this address." : true;
};

const base = slugField("title", { scope: "project" });
const baseValidate = base.validate as unknown as TextFieldSingleValidation;
const checkSlug: TextFieldSingleValidation = async (value, args) => {
  const own = await baseValidate(value, args);
  return own === true ? uniqueInProject(value, args as Parameters<typeof uniqueInProject>[1]) : own;
};
/** The page's address: made from its title like any slug, but only unique inside its project. */
const projectPageSlug: TextField = {
  name: "slug",
  type: "text",
  required: true,
  index: true,
  hooks: base.hooks,
  validate: checkSlug,
  admin: {
    position: "sidebar",
    description: "This page's address inside the project: /projects/<project>/<this>. Leave empty and it is made from the title when you save.",
  },
};

/**
 * A page inside a project (2026-11-20) — /projects/<project>/<page>. Made
 * from the same sections as any site page. Listed, and put in order, on the
 * project's "Pages in this project" tab; the order there is the order of the
 * project's menu.
 */
export const ProjectPages: CollectionConfig = {
  slug: "projectPages",
  labels: { singular: "Project page", plural: "Project pages" },
  admin: {
    group: "Projects",
    useAsTitle: "title",
    defaultColumns: ["title", "project", "_status"],
    description: "Pages inside a project. Easiest to add from the project itself: its “Pages in this project” tab.",
    livePreview: livePreviewVia((data, locale) => `projectPage=${encodeURIComponent(String(data.id ?? ""))}&locale=${locale}`),
  },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 },
  access: {
    read: publishedOnly,
    readVersions: isEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  // Belt and braces for uniqueInProject: two pages of one project can't share an address.
  indexes: [{ fields: ["project", "slug"], unique: true }],
  fields: [
    documentIdField,
    lastEditedByField,
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      required: true,
      index: true,
      label: "Project",
      admin: { position: "sidebar", description: "The project this page belongs to." },
    },
    localizedText("title", { required: true, label: "Page title" }),
    projectPageSlug,
    localizedText("menuLabel", {
      label: "Name in the project menu",
      admin: { position: "sidebar", description: "A shorter name for the project's menu. Leave empty to use the title." },
    }),
    {
      name: "showInMenu",
      type: "checkbox",
      defaultValue: true,
      label: "Show in the project menu",
      admin: { position: "sidebar" },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "Page",
          description: "Add sections and drag them into order.",
          fields: [...sectionsField({ blocks: PROJECT_SECTIONS })],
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
  ],
};
