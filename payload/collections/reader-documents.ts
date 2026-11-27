import type { CollectionConfig, TextField, TextFieldSingleValidation } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { imageField } from "@/payload/blocks/shared";
import { localizedText, localizedTextarea } from "@/payload/fields/localized";
import { SLUG_MAX_LENGTH } from "@/payload/fields/validation";
import { documentIdField } from "@/payload/fields/document-id";
import { lastEditedByField } from "@/payload/fields/last-edited-by";
import { slugField } from "@/payload/fields/slug";
import { keepChapterKeys } from "@/payload/hooks/chapter-keys";
import { freeOfAgendaChapters } from "@/payload/lib/reader-addresses";
import { livePreviewAt } from "@/payload/fields/live-preview";
import { readerHref } from "@/lib/reader/resolve-path";

const baseSlug = slugField("title", { maxLength: SLUG_MAX_LENGTH });
const baseValidate = baseSlug.validate as unknown as TextFieldSingleValidation;
const checkSlug: TextFieldSingleValidation = async (value, args) => {
  const own = await baseValidate(value, args);
  return own === true ? freeOfAgendaChapters(value, args as Parameters<typeof freeOfAgendaChapters>[1]) : own;
};
/** The document's address; it may not hide a Global Agenda chapter at /reader/<same> (2026-11-22). */
const documentSlug: TextField = {
  name: "slug",
  type: "text",
  required: true,
  unique: true,
  maxLength: SLUG_MAX_LENGTH,
  hooks: baseSlug.hooks,
  validate: checkSlug,
};

/**
 * A long document read chapter by chapter (2026-11-20) — /reader/<address>.
 * The Global Research and Action Agenda was the reader's only document; it
 * stays where it is (/reader) and its chapters keep their place. Any other
 * report gets a document here and chapters that point at it.
 */
export const ReaderDocuments: CollectionConfig = {
  slug: "readerDocuments",
  // A page or chapter that mentions a document carries only its title and address, never its chapters (review fix 2026-11-21).
  defaultPopulate: { title: true, slug: true, _status: true },
  labels: { singular: "Reader document", plural: "Reader documents" },
  admin: {
    group: "Reports & reader",
    useAsTitle: "title",
    defaultColumns: ["title", "slug", "_status"],
    description: "A long document people read chapter by chapter, with a menu of chapters and footnotes. Add its chapters from the Chapters tab.",
    // readerHref: the Global Agenda's record lives at /reader itself.
    livePreview: livePreviewAt((data, locale) => `/${locale}${readerHref(String(data.slug ?? ""))}`),
  },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 },
  hooks: { afterChange: [keepChapterKeys] },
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
    localizedText("title", { required: true, label: "Title" }),
    {
      ...documentSlug,
      admin: {
        position: "sidebar",
        description: "The document's address: /reader/<this>. Leave empty and it is made from the title when you save.",
      },
    },
    {
      name: "project",
      type: "relationship",
      relationTo: "projects",
      label: "Part of project",
      admin: { position: "sidebar", description: "The project this document comes from, if any." },
    },
    {
      name: "researchOutput",
      type: "relationship",
      relationTo: "researchOutputs",
      label: "Online version of",
      admin: { position: "sidebar", description: "The report (research output) this is the online version of. That report's page then offers “Read in the reader”." },
    },
    {
      type: "tabs",
      tabs: [
        {
          label: "About",
          fields: [
            localizedTextarea("summary", {
              label: "Summary",
              admin: { description: "One or two sentences: shown under the title and wherever the document is listed." },
            }),
            { ...imageField("cover"), label: "Cover picture", admin: { description: "Shown where the document is listed or featured." } },
          ],
        },
        {
          label: "Chapters",
          description: "The document's chapters, in reading order. Use “Create new” to add one; set each chapter's position with its Order number.",
          fields: [
            {
              name: "chapters",
              type: "join",
              label: "Chapters",
              collection: "docsChapters",
              on: "document",
              defaultSort: "order",
              admin: { defaultColumns: ["title", "order", "_status"] },
            },
          ],
        },
      ],
    },
  ],
};
