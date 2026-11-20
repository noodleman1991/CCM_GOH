/**
 * Editing and reacting on workspace messages: only current members who may
 * comment, and a members-only workspace never holds an edit for review
 * (posting there doesn't either).
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

const getActorMock = vi.fn();
vi.mock("@/lib/authz", () => ({ getActor: () => getActorMock() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));

const db = vi.hoisted(() => ({
  comment: { findUnique: vi.fn(), update: vi.fn(async () => ({})) },
  reaction: { findUnique: vi.fn(async () => null), create: vi.fn(async () => ({ id: "r1" })), delete: vi.fn() },
  collaboration: { findUnique: vi.fn(async () => ({ visibility: "MEMBERS" })) },
}));
vi.mock("@/lib/prisma", () => ({
  prisma: {
    ...db,
    $queryRaw: async () => {
      throw new Error("no database in tests");
    },
  },
}));
const authorizeCollab = vi.hoisted(() => vi.fn(async () => undefined));
vi.mock("@/lib/collaboration/service", () => ({ authorizeCollab }));
vi.mock("@/lib/comments/target", () => ({
  isCommentTargetValid: async () => true,
  collaborationIdForTarget: async (_t: string, id: string) => (id === "th-gone" ? null : "c1"),
}));
const moderateBody = vi.hoisted(() => vi.fn(async () => ({ tier: "clean" }) as { tier: string; term?: string }));
vi.mock("@/lib/comments/moderation", () => ({ moderateBody }));
vi.mock("@/lib/turnstile", () => ({ turnstileConfigured: () => true, verifyTurnstile: async () => true }));
vi.mock("@/lib/notifications/service", () => ({ createNotification: vi.fn(async () => undefined) }));
vi.mock("@/lib/notifications/emit", () => ({ emitLifecycle: vi.fn(async () => undefined) }));

import { editComment, toggleReaction } from "@/lib/actions/comments";

const threadMsg = { authorId: "u1", status: "VISIBLE", targetType: "collaborationThread", targetId: "th1" };

beforeEach(() => {
  vi.clearAllMocks();
  getActorMock.mockResolvedValue({ id: "u1", role: "community_member" });
  db.comment.findUnique.mockResolvedValue(threadMsg);
  db.collaboration.findUnique.mockResolvedValue({ visibility: "MEMBERS" });
  moderateBody.mockResolvedValue({ tier: "clean" });
});

describe("editComment in a workspace thread", () => {
  it("a removed member can't edit their old message", async () => {
    authorizeCollab.mockRejectedValueOnce(new Error("Forbidden"));
    const res = await editComment("m1", "new text");
    expect(res.ok).toBe(false);
    expect(db.comment.update).not.toHaveBeenCalled();
  });
  it("members-only workspace: a review-tier word doesn't hide the edit from the team", async () => {
    moderateBody.mockResolvedValueOnce({ tier: "review", term: "x" });
    const res = await editComment("m1", "new text");
    expect(res).toEqual({ ok: true, held: false });
    expect((db.comment.update.mock.calls[0] as unknown as [{ data: { status: string } }])[0].data.status).toBe("VISIBLE");
  });
  it("public workspace: the same edit is held for review", async () => {
    db.collaboration.findUnique.mockResolvedValueOnce({ visibility: "PUBLIC" });
    moderateBody.mockResolvedValueOnce({ tier: "review", term: "x" });
    const res = await editComment("m1", "new text");
    expect(res).toEqual({ ok: true, held: true });
  });
});

describe("toggleReaction on a workspace message", () => {
  it("needs comment access to the workspace", async () => {
    getActorMock.mockResolvedValue({ id: "outsider", role: "community_member" });
    authorizeCollab.mockRejectedValueOnce(new Error("Forbidden"));
    const res = await toggleReaction("m1", "👍");
    expect(res.ok).toBe(false);
    expect(db.reaction.create).not.toHaveBeenCalled();
    expect(authorizeCollab).toHaveBeenCalledWith("c1", "collab:comment");
  });
  it("refuses a message that no longer exists", async () => {
    db.comment.findUnique.mockResolvedValueOnce(null);
    expect((await toggleReaction("gone", "👍")).ok).toBe(false);
  });
  it("members react normally", async () => {
    const res = await toggleReaction("m1", "🎉");
    expect(res.ok).toBe(true);
    expect(db.reaction.create).toHaveBeenCalled();
  });
});
