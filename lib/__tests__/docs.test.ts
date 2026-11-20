import { describe, it, expect, vi, beforeEach } from "vitest";

const getActorMock = vi.fn<() => Promise<unknown>>();
const authorizeCollabMock = vi.fn<(...a: unknown[]) => Promise<unknown>>();
vi.mock("@/lib/authz", () => ({ getActor: () => getActorMock() }));
vi.mock("@/lib/collaboration/service", () => ({
  authorizeCollab: (...a: unknown[]) => authorizeCollabMock(...a),
}));
const notifyMock = vi.fn<(p: Record<string, unknown>) => Promise<void>>(async () => {});
vi.mock("@/lib/notifications/service", () => ({ createNotification: (p: Record<string, unknown>) => notifyMock(p) }));

const T0 = new Date("2026-11-20T10:00:00.000Z");
const T1 = new Date("2026-11-20T10:05:00.000Z");
const text = (t: string, marks?: unknown[]) => ({ type: "text", text: t, ...(marks ? { marks } : {}) });
const tdoc = (...runs: unknown[]) => ({ type: "doc", content: [{ type: "paragraph", content: runs }] });

const db = vi.hoisted(() => {
  const d: Record<string, Record<string, ReturnType<typeof vi.fn>>> = {
    collaborationDoc: {
      count: vi.fn(async () => 0),
      create: vi.fn(async () => ({ id: "doc1", updatedAt: T0 })),
      findFirst: vi.fn(async () => ({ content: tdoc(text("hello")), updatedAt: T0, title: "Plan" })),
      update: vi.fn(async () => ({})),
      delete: vi.fn(async () => ({})),
      updateMany: vi.fn(async () => ({ count: 1 })),
      deleteMany: vi.fn(async () => ({ count: 1 })),
    },
    collaborationMember: {
      findMany: vi.fn(async () => []),
    },
  };
  return d;
});
vi.mock("@/lib/prisma", () => ({ prisma: db }));

import { createDoc, renameDoc, updateDocContent, deleteDoc } from "@/lib/actions/docs";

beforeEach(() => {
  vi.clearAllMocks();
  authorizeCollabMock.mockReset();
  getActorMock.mockResolvedValue({ id: "u1", role: "community_member" });
  authorizeCollabMock.mockResolvedValue({ actorId: "u1", role: "EDITOR" });
});

describe("createDoc", () => {
  it("requires sign-in", async () => {
    getActorMock.mockResolvedValueOnce(null);
    const res = await createDoc("c1");
    expect(res.ok).toBe(false);
    expect(db.collaborationDoc.create).not.toHaveBeenCalled();
  });
  it("blocks non-editors", async () => {
    authorizeCollabMock.mockRejectedValueOnce(new Error("Forbidden"));
    const res = await createDoc("c1");
    expect(res.ok).toBe(false);
  });
  it("creates with order = current doc count", async () => {
    db.collaborationDoc.count.mockResolvedValueOnce(2);
    const res = await createDoc("c1");
    expect(res.ok).toBe(true);
    expect(db.collaborationDoc.create.mock.calls[0][0].data.order).toBe(2);
  });
  it("requests collab:editDoc", async () => {
    await createDoc("c1");
    expect(authorizeCollabMock).toHaveBeenCalledWith("c1", "collab:editDoc");
  });
});

describe("renameDoc", () => {
  it("rejects empty title", async () => {
    const res = await renameDoc("c1", "doc1", "  ");
    expect(res.ok).toBe(false);
  });
  it("updates a valid title", async () => {
    const res = await renameDoc("c1", "doc1", "Spec");
    expect(res.ok).toBe(true);
    expect(db.collaborationDoc.updateMany).toHaveBeenCalledWith({
      where: { id: "doc1", collaborationId: "c1" },
      data: { title: "Spec" },
    });
  });
});

describe("updateDocContent", () => {
  it("rejects content that is neither editor JSON nor Portable Text", async () => {
    const res = await updateDocContent("c1", "doc1", { not: "a doc" });
    expect(res.ok).toBe(false);
    expect(db.collaborationDoc.updateMany).not.toHaveBeenCalled();
  });
  it("persists editor JSON and returns the new version", async () => {
    const next = tdoc(text("hello world"));
    const res = await updateDocContent("c1", "doc1", next, T0.toISOString());
    expect(res).toEqual({ ok: true, updatedAt: T0.toISOString() });
    expect(db.collaborationDoc.updateMany).toHaveBeenCalledWith({
      where: { id: "doc1", collaborationId: "c1", updatedAt: T0 },
      data: { content: next },
    });
  });
  it("still accepts a legacy Portable Text array", async () => {
    const pt = [{ _type: "block", children: [{ _type: "span", text: "hi" }] }];
    const res = await updateDocContent("c1", "doc1", pt);
    expect(res.ok).toBe(true);
  });
});

describe("conflicts (two people editing)", () => {
  it("refuses a save based on an older version and says when theirs landed", async () => {
    db.collaborationDoc.findFirst.mockResolvedValueOnce({ content: tdoc(text("theirs")), updatedAt: T1, title: "Plan" });
    const res = await updateDocContent("c1", "doc1", tdoc(text("mine")), T0.toISOString());
    expect(res).toMatchObject({ ok: false, conflict: { updatedAt: T1.toISOString() } });
    expect(db.collaborationDoc.updateMany).not.toHaveBeenCalled();
  });
  it("treats a save that lands between read and write as a conflict too", async () => {
    db.collaborationDoc.updateMany.mockResolvedValueOnce({ count: 0 });
    db.collaborationDoc.findFirst
      .mockResolvedValueOnce({ content: tdoc(text("hello")), updatedAt: T0, title: "Plan" })
      .mockResolvedValueOnce({ updatedAt: T1 });
    const res = await updateDocContent("c1", "doc1", tdoc(text("mine")), T0.toISOString());
    expect(res).toMatchObject({ ok: false, conflict: { updatedAt: T1.toISOString() } });
  });
  it("'Keep mine' (no base) writes unconditionally", async () => {
    db.collaborationDoc.findFirst.mockResolvedValueOnce({ content: tdoc(text("theirs")), updatedAt: T1, title: "Plan" });
    const res = await updateDocContent("c1", "doc1", tdoc(text("mine")), null);
    expect(res.ok).toBe(true);
    expect(db.collaborationDoc.updateMany.mock.calls[0][0].where).toEqual({ id: "doc1", collaborationId: "c1" });
  });
});

describe("commenters", () => {
  const asCommenter = () =>
    authorizeCollabMock.mockImplementation(async (_c, action) => {
      if (action === "collab:comment") return { actorId: "u1", role: "COMMENTER" };
      throw new Error("Forbidden");
    });
  it("may anchor a comment (only comment marks change)", async () => {
    asCommenter();
    const anchored = { type: "doc", content: [{ type: "paragraph", content: [text("hel"), text("lo", [{ type: "comment", attrs: { commentId: "k1" } }])] }] };
    const res = await updateDocContent("c1", "doc1", anchored, T0.toISOString());
    expect(res.ok).toBe(true);
  });
  it("may not change the text", async () => {
    asCommenter();
    const res = await updateDocContent("c1", "doc1", tdoc(text("goodbye")), T0.toISOString());
    expect(res.ok).toBe(false);
    expect(db.collaborationDoc.updateMany).not.toHaveBeenCalled();
  });
  it("may not overwrite without a base version", async () => {
    asCommenter();
    const res = await updateDocContent("c1", "doc1", tdoc(text("hello")), null);
    expect(res.ok).toBe(false);
  });
  it("viewers can't save at all", async () => {
    authorizeCollabMock.mockRejectedValue(new Error("Forbidden"));
    const res = await updateDocContent("c1", "doc1", tdoc(text("hello")), T0.toISOString());
    expect(res.ok).toBe(false);
  });
});

describe("@mentions in docs", () => {
  const mention = (id: string) => ({ type: "mention", attrs: { id, label: id } });
  it("notifies newly mentioned members once, never the writer or outsiders", async () => {
    db.collaborationDoc.findFirst.mockResolvedValueOnce({
      content: tdoc(mention("u2")),
      updatedAt: T0,
      title: "Interview guide",
    });
    db.collaborationMember.findMany.mockResolvedValueOnce([{ userId: "u3" }]);
    const res = await updateDocContent("c1", "doc1", tdoc(mention("u2"), mention("u3"), mention("u1"), mention("x9")), T0.toISOString());
    expect(res.ok).toBe(true);
    // u2 was already mentioned, u1 is the writer; x9 isn't a member (filtered by the query).
    expect(db.collaborationMember.findMany.mock.calls[0][0].where).toEqual({ collaborationId: "c1", userId: { in: ["u3", "x9"] } });
    expect(notifyMock).toHaveBeenCalledTimes(1);
    expect(notifyMock).toHaveBeenCalledWith(
      expect.objectContaining({ recipientId: "u3", type: "MENTION", entityType: "collaborationDoc", entityId: "doc1", snippet: "Interview guide" })
    );
  });
});

describe("deleteDoc", () => {
  it("deletes when authorized", async () => {
    const res = await deleteDoc("c1", "doc1");
    expect(res.ok).toBe(true);
    expect(db.collaborationDoc.deleteMany).toHaveBeenCalledWith({
      where: { id: "doc1", collaborationId: "c1" },
    });
  });
});

// Authorizing the caller for a workspace is not enough — the doc must belong to
// it. A doc id from another workspace matches nothing and is refused.
describe("cross-workspace scoping", () => {
  it("refuses to rename a doc that isn't in this workspace", async () => {
    db.collaborationDoc.updateMany.mockResolvedValueOnce({ count: 0 });
    const res = await renameDoc("c1", "doc-from-c2", "Hijacked");
    expect(res.ok).toBe(false);
  });
  it("refuses to overwrite content of a doc that isn't in this workspace", async () => {
    db.collaborationDoc.findFirst.mockResolvedValueOnce(null);
    const res = await updateDocContent("c1", "doc-from-c2", []);
    expect(res.ok).toBe(false);
    expect(db.collaborationDoc.updateMany).not.toHaveBeenCalled();
  });
  it("refuses to delete a doc that isn't in this workspace", async () => {
    db.collaborationDoc.deleteMany.mockResolvedValueOnce({ count: 0 });
    const res = await deleteDoc("c1", "doc-from-c2");
    expect(res.ok).toBe(false);
  });
});
