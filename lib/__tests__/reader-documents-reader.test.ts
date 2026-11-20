import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (...a: unknown[]) => query(...a), queryPreviewable: (...a: unknown[]) => query(...a) }));

import { readerDocument, readerDocumentSlugs } from "@/lib/content/internal/payload/reader";

beforeEach(() => query.mockReset());

describe("reader documents, as the reader reads them", () => {
  it("gives a document's title and summary in the reader's language, with its project and report", async () => {
    query.mockResolvedValue({
      docs: [
        {
          id: "d1",
          slug: "climate-report",
          title: { en: "Climate report", fr: "Rapport climat" },
          summary: { en: "What we found." },
          project: { name: { en: "Coastal Livelihoods Study" }, slug: "coastal" },
          researchOutput: { slug: "climate-report-2025", title: { en: "Climate report 2025" } },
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

  it("is null for an address that isn't a published document", async () => {
    query.mockResolvedValue({ docs: [] });
    expect(await readerDocument("nope", "en")).toBeNull();
  });

  it("lists every published document's address", async () => {
    query.mockResolvedValue({ docs: [{ slug: "a" }, { slug: "b" }, { slug: null }] });
    expect(await readerDocumentSlugs()).toEqual(["a", "b"]);
  });
});
