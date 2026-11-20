import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
const queryPreviewable = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (...a: unknown[]) => query(...a), queryPreviewable: (...a: unknown[]) => queryPreviewable(...a) }));

import { readerDocument, readerDocumentSlugs } from "@/lib/content/internal/payload/reader";

beforeEach(() => {
  query.mockReset();
  queryPreviewable.mockReset();
  // Outside preview, both reads answer the same way.
  queryPreviewable.mockImplementation((...a: unknown[]) => query(...a));
});

describe("reader documents, as the reader reads them", () => {
  it("gives a document's title and summary in the reader's language, with its project and report", async () => {
    query.mockResolvedValue({
      docs: [
        {
          id: "d1",
          slug: "climate-report",
          title: { en: "Climate report", fr: "Rapport climat" },
          summary: { en: "What we found." },
          project: { name: { en: "Coastal Livelihoods Study" }, slug: "coastal", _status: "published" },
          researchOutput: { slug: "climate-report-2025", title: { en: "Climate report 2025" }, moderationStatus: "approved" },
        },
      ],
    });
    expect(await readerDocument("climate-report", "fr")).toMatchObject({
      id: "d1",
      slug: "climate-report",
      title: "Rapport climat",
      summary: "What we found.",
      project: { name: "Coastal Livelihoods Study", slug: "coastal" },
      researchOutput: { slug: "climate-report-2025", title: "Climate report 2025" },
    });
  });

  it("names no draft project and no report still under review (review fix 2026-11-21)", async () => {
    query.mockResolvedValue({
      docs: [
        {
          id: "d1",
          slug: "climate-report",
          title: { en: "Climate report" },
          project: { name: { en: "Secret plan" }, slug: "secret-plan", _status: "draft" },
          researchOutput: { slug: "draft-report", title: { en: "Draft report" }, moderationStatus: "pending" },
        },
      ],
    });
    expect(await readerDocument("climate-report", "en")).toMatchObject({ project: null, researchOutput: null });
  });

  it("reads only what it shows: no chapters, its project and report trimmed", async () => {
    query.mockResolvedValue({ docs: [] });
    await readerDocument("climate-report", "en");
    const call = queryPreviewable.mock.calls[0][0] as { select?: Record<string, unknown>; populate?: Record<string, Record<string, unknown>> };
    expect(call.select).toBeDefined();
    expect(call.select).not.toHaveProperty("chapters");
    expect(call.populate?.researchOutputs).toMatchObject({ slug: true, title: true, moderationStatus: true });
  });

  it("knows a draft document's address while it is previewed (review fix 2026-11-21)", async () => {
    queryPreviewable.mockResolvedValue({ docs: [{ slug: "draft-doc" }] });
    expect(await readerDocumentSlugs()).toEqual(["draft-doc"]);
  });

  it("is null for an address that isn't a published document", async () => {
    query.mockResolvedValue({ docs: [] });
    expect(await readerDocument("nope", "en")).toBeNull();
  });

  it("lists every published document's address", async () => {
    query.mockResolvedValue({ docs: [{ slug: "a" }, { slug: "b" }, { slug: null }] });
    expect(await readerDocumentSlugs()).toEqual(["a", "b"]);
  });
});
