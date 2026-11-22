import { describe, expect, it, vi } from "vitest";
import { keepChapterKeys } from "@/payload/hooks/chapter-keys";

type Row = { id: string; collection: string; _status: "published" | "draft" };
type Call = Record<string, unknown>;

/** Chapters of document d1, as the live table (`live`) and their newest versions (`latest`) hold them. */
function payloadWith(live: Row[], latest: Row[] = live) {
  const update = vi.fn<(args: Call) => Promise<object>>(async () => ({}));
  const updateOne = vi.fn<(args: Call) => Promise<object>>(async () => ({}));
  const payload = {
    find: vi.fn(async ({ draft }: Call) => ({ docs: draft ? latest : live })),
    findByID: vi.fn(async ({ id, draft }: Call) => (draft ? latest : live).find((r) => r.id === id) ?? null),
    update,
    db: { updateOne },
  };
  return { req: { payload }, update, updateOne };
}

const run = (doc: Record<string, unknown>, req: unknown, context: object = {}) =>
  (keepChapterKeys as unknown as (args: Call) => Promise<unknown>)({ doc, req, context, collection: { slug: "readerDocuments" } });

describe("a document's chapters keep its address (2026-11-22)", () => {
  it("moves its chapters' key when the document is published at a new address", async () => {
    const { req, update } = payloadWith([{ id: "c1", collection: "old-report", _status: "published" }]);
    await run({ id: "d1", slug: "new-report", _status: "published" }, req);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ collection: "docsChapters", id: "c1", data: { collection: "new-report" } }));
    expect(update.mock.calls[0][0]).not.toHaveProperty("draft");
  });

  it("keeps a chapter's unpublished edits unpublished", async () => {
    const { req, update, updateOne } = payloadWith(
      [{ id: "c1", collection: "old-report", _status: "published" }],
      [{ id: "c1", collection: "old-report", _status: "draft" }],
    );
    await run({ id: "d1", slug: "new-report", _status: "published" }, req);
    expect(updateOne).toHaveBeenCalledWith(expect.objectContaining({ collection: "docsChapters", id: "c1", data: { collection: "new-report" } }));
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", draft: true }));
  });

  it("leaves chapters already in step alone", async () => {
    const { req, update, updateOne } = payloadWith([{ id: "c1", collection: "new-report", _status: "published" }]);
    await run({ id: "d1", slug: "new-report", _status: "published" }, req);
    expect(update).not.toHaveBeenCalled();
    expect(updateOne).not.toHaveBeenCalled();
  });

  it("catches a chapter whose newest version is out of step though its live one isn't", async () => {
    const { req, update } = payloadWith(
      [{ id: "c1", collection: "new-report", _status: "published" }],
      [{ id: "c1", collection: "old-report", _status: "draft" }],
    );
    await run({ id: "d1", slug: "new-report", _status: "published" }, req);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", draft: true }));
  });

  it("moves nothing while the new address is only a draft", async () => {
    const { req, update } = payloadWith([{ id: "c1", collection: "old-report", _status: "published" }]);
    await run({ id: "d1", slug: "new-report", _status: "draft" }, req);
    expect(update).not.toHaveBeenCalled();
  });
});
