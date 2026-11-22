import type { CollectionBeforeChangeHook, CollectionConfig, TextField, TextFieldSingleValidation, Validate } from "payload";
import { isEditor, publishedOnly } from "@/payload/access";
import { sanityUpdatedAt } from "@/payload/fields/sanity-timestamps";
import { documentIdField } from "@/payload/fields/document-id";
import { slugField } from "@/payload/fields/slug";
import { freeOfDocuments } from "@/payload/lib/reader-addresses";
import { livePreviewAt } from "@/payload/fields/live-preview";
import { GLOBAL_AGENDA, readerHref } from "@/lib/reader/resolve-path";

/**
 * Mirrors sanity/schemas/documents/docs-chapter.ts. Verified against
 * production_2 (2026-09-03, 12 documents, 0 drafts — matches the brief's
 * "12 docs chapters" exactly).
 *
 * Unlike every other collection in this migration, docsChapter has NO
 * localized fields at all in its schema — `title` is a plain string, there
 * is no `language` field, and no field declares a `{en,es,fr,ar}` shape.
 * Real data confirms this: `title` is a bare string on all 12 documents.
 * `title` and `body` are modelled as plain (non-localized) `text`/`richText`
 * fields, not via the `localizedText`/`localizedRichText` helpers.
 *
 * 2026-11-20 — many documents in the reader. A chapter now picks its
 * `document` (a Reader document). The old free-text `collection` stays as the
 * key the reader reads by, hidden and kept in step: the document's address, or
 * "global-agenda" — the Global Research and Action Agenda, the reader's first
 * document, whose chapters have no document record. Chapters got drafts.
 */

export { GLOBAL_AGENDA };

const idOf = (value: unknown): string | null =>
  typeof value === "string" || typeof value === "number"
    ? String(value)
    : value && typeof value === "object" && "id" in value
      ? String((value as { id: unknown }).id)
      : null;

/** Keeps the hidden `collection` in step with the chapter's document. */
export const syncChapterCollection: CollectionBeforeChangeHook = async ({ data, originalDoc, req }) => {
  const documentId = idOf(data && "document" in data ? data.document : originalDoc?.document);
  if (!documentId) {
    data.collection = GLOBAL_AGENDA;
    return data;
  }
  const doc = (await req.payload
    .findByID({ collection: "readerDocuments", id: documentId, depth: 0, draft: true, overrideAccess: true, disableErrors: true, req })
    .catch(() => null)) as { slug?: unknown } | null;
  if (typeof doc?.slug === "string" && doc.slug) data.collection = doc.slug;
  return data;
};

/** A chapter's address only has to be unique inside its own document. */
export const uniqueInDocument: Validate<string> = async (value, { data, id, req }) => {
  if (typeof value !== "string" || !value.trim()) return true;
  const collection = (data as { collection?: unknown } | undefined)?.collection;
  const found = await req.payload.find({
    collection: "docsChapters",
    where: {
      and: [
        { collection: { equals: typeof collection === "string" && collection ? collection : GLOBAL_AGENDA } },
        { slug: { equals: value } },
        ...(id ? [{ id: { not_equals: id } }] : []),
      ],
    },
    limit: 1,
    depth: 0,
    draft: true,
    overrideAccess: true,
    pagination: false,
  });
  return found.docs.length > 0 ? "Another chapter of this document already uses this address." : true;
};

const base = slugField("title", { scope: "document" });
const baseValidate = base.validate as unknown as TextFieldSingleValidation;
const checkSlug: TextFieldSingleValidation = async (value, args) => {
  const own = await baseValidate(value, args);
  const unique = own === true ? await uniqueInDocument(value, args as Parameters<typeof uniqueInDocument>[1]) : own;
  // A Global Agenda chapter may not take a document's /reader/<address> (2026-11-22).
  return unique === true ? freeOfDocuments(value, args as Parameters<typeof freeOfDocuments>[1]) : unique;
};
/** The chapter's address: made from its title, unique inside its document. */
const chapterSlug: TextField = {
  name: "slug",
  type: "text",
  required: true,
  index: true,
  hooks: base.hooks,
  validate: checkSlug,
  admin: {
    position: "sidebar",
    description: "The chapter's address in the reader. Leave empty and it is made from the title when you save.",
  },
};

export const DocsChapters: CollectionConfig = {
  slug: "docsChapters",
  labels: { singular: "Reader chapter", plural: "Reader chapters" },
  admin: {
    group: "Reports & reader",
    useAsTitle: "title",
    defaultColumns: ["title", "document", "order", "_status"],
    description: "One chapter of a document in the reader. Chapters with no document belong to the Global Research and Action Agenda.",
    livePreview: livePreviewAt(
      (data, locale) => `/${locale}${readerHref(typeof data.collection === "string" && data.collection ? data.collection : GLOBAL_AGENDA, String(data.slug ?? ""))}`,
    ),
  },
  versions: { drafts: { autosave: { interval: 1500 } }, maxPerDoc: 50 },
  access: {
    read: publishedOnly,
    readVersions: isEditor,
    create: isEditor,
    update: isEditor,
    delete: isEditor,
  },
  hooks: { beforeChange: [syncChapterCollection] },
  // Two documents may each have an "introduction"; one document may not have two.
  indexes: [{ fields: ["collection", "slug"], unique: true }],
  fields: [
    documentIdField,
    sanityUpdatedAt,
    {
      name: "document",
      type: "relationship",
      relationTo: "readerDocuments",
      label: "Document",
      index: true,
      admin: {
        position: "sidebar",
        description: "The document this chapter is part of. Leave empty for the Global Research and Action Agenda.",
      },
    },
    {
      name: "collection",
      type: "text",
      required: true,
      defaultValue: GLOBAL_AGENDA,
      index: true,
      // Kept in step with Document on save; the reader reads chapters by it.
      admin: { hidden: true },
    },
    { name: "title", type: "text", required: true, label: "Chapter title" },
    chapterSlug,
    {
      name: "order",
      type: "number",
      required: true,
      label: "Order",
      admin: { position: "sidebar", description: "The chapter's place in the document: 1 comes first." },
    },
    {
      name: "body",
      type: "richText",
      label: "Text",
      admin: { description: "The chapter itself: headings become its “On this page” menu; footnotes are numbered for you." },
    },
  ],
};
