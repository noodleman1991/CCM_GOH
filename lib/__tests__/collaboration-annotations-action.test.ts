import { describe, it, expect, vi, beforeEach } from "vitest";

const getActorMock = vi.fn();
vi.mock("@/lib/authz", () => ({ getActor: () => getActorMock() }));
const authorizeCollab = vi.hoisted(() => vi.fn(async () => ({ actorId: "u1", role: "COMMENTER" as string | null })));
vi.mock("@/lib/collaboration/service", () => ({ authorizeCollab }));

const T0 = new Date("2026-11-20T10:00:00Z");
const T1 = new Date("2026-11-20T10:00:01Z");
const db = vi.hoisted(() => ({
  collaborationFile: { findUnique: vi.fn(async () => ({ collaborationId: "c1" })) },
  user: { findUnique: vi.fn(async () => ({ firstName: "Dana", lastName: "Levi", username: "dlevi" })) },
  collaborationFileAnnotations: {
    findUnique: vi.fn(),
    create: vi.fn(async () => ({})),
    updateMany: vi.fn(async () => ({ count: 1 })),
  },
}));
vi.mock("@/lib/prisma", () => ({ prisma: db }));

import { loadAnnotations, saveAnnotationChanges } from "@/lib/actions/collaboration-annotations";

const a = (id: string, extra: Record<string, unknown> = {}) => ({ annotation: { id, pageIndex: 0, ...extra } });

beforeEach(() => {
  vi.clearAllMocks();
  getActorMock.mockResolvedValue({ id: "u1", role: "community_member" });
  authorizeCollab.mockResolvedValue({ actorId: "u1", role: "COMMENTER" });
  db.collaborationFileAnnotations.findUnique.mockResolvedValue({ data: [a("theirs", { custom: { authorId: "u2" } })], updatedAt: T0 });
});

describe("saveAnnotationChanges", () => {
  it("merges my new note into the stored list, stamped as mine", async () => {
    const res = await saveAnnotationChanges("f1", { upserts: [a("n1", { contents: "Check this figure" })], deletes: [] });
    expect(res.ok).toBe(true);
    const write = db.collaborationFileAnnotations.updateMany.mock.calls[0] as unknown as [{ where: unknown; data: { data: { annotation: Record<string, unknown> }[] } }];
    expect(write[0].where).toEqual({ fileId: "f1", updatedAt: T0 });
    const ids = write[0].data.data.map((i) => i.annotation.id);
    expect(ids).toEqual(["theirs", "n1"]);
    expect(write[0].data.data[1].annotation).toMatchObject({ author: "Dana Levi", custom: { authorId: "u1" } });
  });
  it("retries on a concurrent save and keeps the other person's note", async () => {
    db.collaborationFileAnnotations.updateMany.mockResolvedValueOnce({ count: 0 });
    db.collaborationFileAnnotations.findUnique
      .mockResolvedValueOnce({ data: [a("theirs", { custom: { authorId: "u2" } })], updatedAt: T0 })
      .mockResolvedValueOnce({ data: [a("theirs", { custom: { authorId: "u2" } }), a("sami-new", { custom: { authorId: "u2" } })], updatedAt: T1 });
    const res = await saveAnnotationChanges("f1", { upserts: [a("n1")], deletes: [] });
    expect(res.ok && res.items.map((i) => i.annotation.id)).toEqual(["theirs", "sami-new", "n1"]);
  });
  it("a commenter can't delete someone else's note", async () => {
    const res = await saveAnnotationChanges("f1", { upserts: [], deletes: ["theirs"] });
    expect(res.ok && res.rejected).toEqual(["theirs"]);
    expect(res.ok && res.items.map((i) => i.annotation.id)).toEqual(["theirs"]);
  });
  it("viewers can't save", async () => {
    authorizeCollab.mockRejectedValueOnce(new Error("Forbidden"));
    const res = await saveAnnotationChanges("f1", { upserts: [a("n1")], deletes: [] });
    expect(res.ok).toBe(false);
    expect(db.collaborationFileAnnotations.updateMany).not.toHaveBeenCalled();
  });
  it("creates the list on the first note", async () => {
    db.collaborationFileAnnotations.findUnique.mockResolvedValueOnce(null);
    const res = await saveAnnotationChanges("f1", { upserts: [a("n1")], deletes: [] });
    expect(res.ok).toBe(true);
    expect(db.collaborationFileAnnotations.create).toHaveBeenCalled();
  });
});

describe("loadAnnotations", () => {
  it("returns the cleaned list to readers", async () => {
    db.collaborationFileAnnotations.findUnique.mockResolvedValueOnce({ data: [a("x"), { junk: 1 }] });
    const res = await loadAnnotations("f1");
    expect(res).toEqual({ ok: true, items: [a("x")] });
  });
});
