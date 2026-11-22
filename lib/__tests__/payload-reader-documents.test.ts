import { describe, expect, it, vi } from "vitest";
import type { Field } from "payload";
import { ReaderDocuments } from "@/payload/collections/reader-documents";
import { DocsChapters, syncChapterCollection, uniqueInDocument } from "@/payload/collections/docs-chapters";
import { keepChapterKeys } from "@/payload/hooks/chapter-keys";

/** A field by name, looking inside tabs, rows and collapsibles too. */
const findIn = (fields: Field[], name: string): Field | undefined => {
  for (const f of fields) {
    if ("name" in f && f.name === name) return f;
    const inner = f.type === "tabs" ? f.tabs.flatMap((t) => t.fields) : "fields" in f && !("name" in f) ? (f.fields as Field[]) : null;
    const found = inner ? findIn(inner, name) : undefined;
    if (found) return found;
  }
  return undefined;
};

describe("reader documents (2026-11-20)", () => {
  it("is its own collection in Reports & reader, with drafts", () => {
    expect(ReaderDocuments.slug).toBe("readerDocuments");
    expect(ReaderDocuments.labels).toEqual({ singular: "Reader document", plural: "Reader documents" });
    expect(ReaderDocuments.admin?.group).toBe("Reports & reader");
    expect(ReaderDocuments.versions).toMatchObject({ drafts: expect.anything() });
  });

  it("takes its chapters along when it is published at a new address (2026-11-22)", () => {
    expect(ReaderDocuments.hooks?.afterChange ?? []).toContain(keepChapterKeys);
  });

  it("lists its chapters, in order, from the chapters themselves", () => {
    expect(findIn(ReaderDocuments.fields, "chapters")).toMatchObject({ type: "join", collection: "docsChapters", on: "document", defaultSort: "order" });
  });

  it("has a title in every language, and links to its project and research output", () => {
    expect(findIn(ReaderDocuments.fields, "title")).toMatchObject({ localized: true, required: true });
    expect(findIn(ReaderDocuments.fields, "project")).toMatchObject({ type: "relationship", relationTo: "projects" });
    expect(findIn(ReaderDocuments.fields, "researchOutput")).toMatchObject({ type: "relationship", relationTo: "researchOutputs" });
  });
});

describe("chapters belong to a document", () => {
  it("picks its document; the old free-text collection is kept, hidden, in step with it", () => {
    expect(findIn(DocsChapters.fields, "document")).toMatchObject({ type: "relationship", relationTo: "readerDocuments" });
    expect(findIn(DocsChapters.fields, "collection")).toMatchObject({ admin: { hidden: true } });
    expect(DocsChapters.admin?.group).toBe("Reports & reader");
    expect(DocsChapters.versions).toMatchObject({ drafts: expect.anything() });
  });

  const req = (docs: Record<string, { slug: string }>) => ({ payload: { findByID: vi.fn(async ({ id }: { id: string }) => docs[id] ?? null) } });
  const sync = (data: Record<string, unknown>, originalDoc: Record<string, unknown> | undefined, r: unknown) =>
    syncChapterCollection({ data, originalDoc, req: r, operation: originalDoc ? "update" : "create", context: {} } as never);

  it("takes its collection from its document's address", async () => {
    expect((await sync({ document: "d1", collection: "global-agenda" }, undefined, req({ d1: { slug: "climate-report" } }))).collection).toBe("climate-report");
  });

  it("keeps the document when a save doesn't mention it", async () => {
    expect((await sync({ title: "Methods" }, { document: "d1", collection: "climate-report" }, req({ d1: { slug: "climate-report" } }))).collection).toBe(
      "climate-report",
    );
  });

  it("is the Global Agenda when it has no document", async () => {
    expect((await sync({ title: "Introduction" }, undefined, req({}))).collection).toBe("global-agenda");
    expect((await sync({ document: null }, { document: "d1", collection: "climate-report" }, req({}))).collection).toBe("global-agenda");
  });

  it("needs a chapter address that's unique inside its document only", async () => {
    const find = vi.fn(async () => ({ docs: [{ id: "other" }] }));
    const args = { data: { collection: "climate-report" }, id: "c1", req: { payload: { find } } } as never;
    expect(await uniqueInDocument("methods", args)).toBe("Another chapter of this document already uses this address.");
    expect(find).toHaveBeenCalledWith(
      expect.objectContaining({ where: { and: [{ collection: { equals: "climate-report" } }, { slug: { equals: "methods" } }, { id: { not_equals: "c1" } }] } }),
    );
    find.mockResolvedValueOnce({ docs: [] });
    expect(await uniqueInDocument("methods", args)).toBe(true);
  });
});

describe("documents and Global Agenda chapters don't hide each other (2026-11-22)", () => {
  type V = (value: string, args: unknown) => Promise<unknown>;
  const validateOf = (fields: Field[]) => (findIn(fields, "slug") as unknown as { validate: V }).validate;
  const req = (found: unknown[], docSlug?: string) => ({
    payload: { find: vi.fn(async () => ({ docs: found })), findByID: vi.fn(async () => (docSlug ? { slug: docSlug } : null)) },
  });

  it("checks a document's address against the Agenda's chapters", async () => {
    const result = await validateOf(ReaderDocuments.fields)("introduction", { data: { title: "Intro" }, id: "d1", req: req([{ id: "c1" }]) });
    expect(String(result)).toContain("/reader/introduction");
  });

  it("checks an Agenda chapter's address against the documents", async () => {
    const result = await validateOf(DocsChapters.fields)("climate-report", { data: { title: "Report", document: null }, id: "c1", req: req([]) });
    expect(result).toBe(true);
    const clash = await validateOf(DocsChapters.fields)("climate-report", {
      data: { title: "Report", document: null },
      id: "c1",
      req: { payload: { find: vi.fn(async ({ collection }: { collection: string }) => ({ docs: collection === "readerDocuments" ? [{ id: "d9" }] : [] })), findByID: vi.fn() } },
    });
    expect(String(clash)).toContain("A reader document already has the address /reader/climate-report");
  });
});

