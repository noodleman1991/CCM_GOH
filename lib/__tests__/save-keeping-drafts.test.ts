import { describe, expect, it, vi } from "vitest";
import { draftStateOf, saveKeepingDrafts } from "@/payload/lib/save-keeping-drafts";

/**
 * Changing a field the editor didn't touch (an address, a link) must never
 * publish their pending changes, nor publish something never published
 * (2026-11-21).
 */
const payloadWith = (live: { _status?: string } | null, latest: { _status?: string } | null) => {
  type Save = (args: Record<string, unknown>) => Promise<object>;
  const update = vi.fn<Save>(async () => ({}));
  const updateOne = vi.fn<Save>(async () => ({}));
  const findByID = vi.fn(async ({ draft }: { draft?: boolean }) => (draft ? latest : live));
  return { payload: { findByID, update, db: { updateOne } }, update, updateOne };
};

describe("which state a document is in", () => {
  it("published, nothing pending", async () => {
    expect(await draftStateOf(payloadWith({ _status: "published" }, { _status: "published" }).payload, "docsChapters", "c1")).toBe("published");
  });
  it("published, with unpublished changes", async () => {
    expect(await draftStateOf(payloadWith({ _status: "published" }, { _status: "draft" }).payload, "docsChapters", "c1")).toBe("pending");
  });
  it("never published", async () => {
    expect(await draftStateOf(payloadWith({ _status: "draft" }, { _status: "draft" }).payload, "docsChapters", "c1")).toBe("unpublished");
  });
});

describe("saving a field without publishing anything", () => {
  it("a published document: an ordinary save", async () => {
    const { payload, update, updateOne } = payloadWith({ _status: "published" }, { _status: "published" });
    await saveKeepingDrafts(payload, { collection: "docsChapters", id: "c1", data: { document: "d1" } });
    expect(update).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ collection: "docsChapters", id: "c1", data: { document: "d1" } }));
    expect(update.mock.calls[0][0]).not.toHaveProperty("draft");
    expect(updateOne).not.toHaveBeenCalled();
  });

  it("pending changes stay pending: the live document changes alone, the draft follows as a draft", async () => {
    const { payload, update, updateOne } = payloadWith({ _status: "published" }, { _status: "draft" });
    expect(await saveKeepingDrafts(payload, { collection: "docsChapters", id: "c1", data: { document: "d1" } })).toBe("pending");
    expect(updateOne).toHaveBeenCalledWith(expect.objectContaining({ collection: "docsChapters", id: "c1", data: { document: "d1" } }));
    expect(update).toHaveBeenCalledTimes(1);
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", draft: true, data: { document: "d1" } }));
  });

  it("never published stays unpublished", async () => {
    const { payload, update, updateOne } = payloadWith({ _status: "draft" }, { _status: "draft" });
    expect(await saveKeepingDrafts(payload, { collection: "docsChapters", id: "c1", data: { document: "d1" } })).toBe("unpublished");
    expect(updateOne).not.toHaveBeenCalled();
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ id: "c1", draft: true }));
  });

  it("passes the request and context through, so it runs inside the same save", async () => {
    const { payload, update } = payloadWith({ _status: "published" }, { _status: "published" });
    const req = { id: "r" };
    await saveKeepingDrafts(payload, { collection: "pages", id: "p1", data: { slug: "a/b" }, req, context: { cascadingAddress: true } });
    expect(update).toHaveBeenCalledWith(expect.objectContaining({ req, context: { cascadingAddress: true }, overrideAccess: true }));
  });
});
