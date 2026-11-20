import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const slugs = vi.fn();
const doc = vi.fn();
vi.mock("@/lib/content/reader", () => ({
  getReaderDocumentSlugs: () => slugs(),
  getReaderDocument: (...a: unknown[]) => doc(...a),
}));

import { locateReader } from "@/lib/reader/locate";

const record = (slug: string) => ({ id: "d", slug, title: slug, summary: null, cover: null, project: null, researchOutput: null });

beforeEach(() => {
  slugs.mockReset().mockResolvedValue(["climate-report"]);
  doc.mockReset().mockImplementation(async (slug: string) => (slug === "climate-report" ? record(slug) : null));
});

describe("locateReader — the document and chapter behind a /reader address", () => {
  it("is the Global Agenda with today's titles when it has no record", async () => {
    expect(await locateReader("en", ["introduction"])).toEqual({ doc: "global-agenda", chapter: "introduction", document: null });
  });

  it("gives the Global Agenda its record once an editor makes one (address global-agenda)", async () => {
    doc.mockImplementation(async (slug: string) => record(slug));
    expect(await locateReader("fr", undefined)).toMatchObject({ doc: "global-agenda", chapter: null, document: { slug: "global-agenda" } });
    expect(doc).toHaveBeenCalledWith("global-agenda", "fr");
  });

  it("finds another document and its chapter", async () => {
    expect(await locateReader("en", ["climate-report", "methods"])).toMatchObject({ doc: "climate-report", chapter: "methods", document: { slug: "climate-report" } });
  });

  it("is nothing for an address that means nothing, or a document that can't be read", async () => {
    expect(await locateReader("en", ["introduction", "x"])).toBeUndefined();
    slugs.mockResolvedValue(["gone"]);
    expect(await locateReader("en", ["gone"])).toBeUndefined();
  });
});
