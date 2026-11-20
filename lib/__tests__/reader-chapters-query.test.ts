import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
const published = vi.fn();
vi.mock("@/lib/content/internal/payload-source", async (orig) => ({
  ...(await orig<Record<string, unknown>>()),
  query: (...a: unknown[]) => published(...a),
  // Chapters have drafts (2026-11-20): a preview must see a draft chapter.
  queryPreviewable: (...a: unknown[]) => query(...a),
}));

import { getDocsChapter, getDocsChapters } from "@/lib/content/internal/payload/system";

beforeEach(() => {
  query.mockReset();
  published.mockReset();
});

// A document's chapters are found by its current address, or by the address
// they were saved under (the hidden `collection`), so renaming a document
// doesn't lose them (2026-11-20).
const byDocument = (slug: string) => ({ or: [{ collection: { equals: slug } }, { "document.slug": { equals: slug } }] });

describe("reading a document's chapters", () => {
  it("lists them by the document's address or the one they were saved under", async () => {
    query.mockResolvedValue({ docs: [{ slug: "intro", title: "Intro", order: 1 }] });
    expect(await getDocsChapters("climate-report")).toEqual([{ slug: "intro", title: "Intro", order: 1 }]);
    expect(published).not.toHaveBeenCalled();
    expect(query.mock.calls[0][0]).toMatchObject({ collection: "docsChapters", where: byDocument("climate-report"), sort: "order" });
  });

  it("reads one chapter the same way", async () => {
    query.mockResolvedValue({ docs: [] });
    await getDocsChapter("climate-report", "methods");
    expect(query.mock.calls[0][0]).toMatchObject({ where: { and: [byDocument("climate-report"), { slug: { equals: "methods" } }] } });
  });
});
