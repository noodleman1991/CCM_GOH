/**
 * Comments on a workspace task: only members who may comment can post, and a
 * comment reaches the people on the task (assignee + earlier commenters) once
 * — never the author, and not twice for someone the comment @mentions.
 */
import { describe, it, expect, vi, beforeEach } from "vitest";

const getActorMock = vi.fn();
vi.mock("@/lib/authz", () => ({ getActor: () => getActorMock() }));
vi.mock("next/headers", () => ({ headers: async () => new Headers() }));
vi.mock("@/lib/rate-limit", () => ({ assertRateLimit: async () => undefined, RateLimitError: class extends Error {} }));
vi.mock("@/lib/analytics/server", () => ({ captureAfterResponse: () => undefined }));

const db = vi.hoisted(() => ({
  comment: {
    create: vi.fn(async () => ({ id: "cm-new", status: "VISIBLE" })),
    findMany: vi.fn(async () => [] as { authorId: string }[]),
    findUnique: vi.fn(),
  },
  task: { findUnique: vi.fn() },
  user: { findMany: vi.fn(async () => [] as { id: string }[]) },
  mention: { create: vi.fn(async () => ({})) },
  collaboration: { findUnique: vi.fn(async () => ({ visibility: "MEMBERS" })) },
}));
vi.mock("@/lib/prisma", () => ({ prisma: db }));
const authorizeCollab = vi.hoisted(() => vi.fn(async () => undefined));
vi.mock("@/lib/collaboration/service", () => ({ authorizeCollab }));
const collaborationIdForTarget = vi.hoisted(() => vi.fn(async () => "c1" as string | null));
vi.mock("@/lib/comments/target", () => ({ isCommentTargetValid: async () => true, collaborationIdForTarget }));
vi.mock("@/lib/comments/moderation", () => ({ moderateBody: async () => ({ tier: "clean" }) }));
vi.mock("@/lib/turnstile", () => ({ turnstileConfigured: () => true, verifyTurnstile: async () => true }));
vi.mock("@/lib/notifications/service", () => ({ createNotification: vi.fn(async () => undefined) }));
const emitLifecycle = vi.hoisted(() => vi.fn(async (_e: unknown) => undefined));
vi.mock("@/lib/notifications/emit", () => ({ emitLifecycle }));

import { postComment } from "@/lib/actions/comments";

beforeEach(() => {
  vi.clearAllMocks();
  getActorMock.mockResolvedValue({ id: "u1", role: "community_member" });
  db.task.findUnique.mockResolvedValue({ title: "Book the room", assigneeId: "u2", stage: { plan: { collaborationId: "c1" } } });
  db.comment.findMany.mockResolvedValue([{ authorId: "u3" }, { authorId: "u1" }]);
  db.user.findMany.mockResolvedValue([]);
});

describe("comments on a task", () => {
  it("checks the workspace's comment permission for the task", async () => {
    authorizeCollab.mockRejectedValueOnce(new Error("Forbidden"));
    const res = await postComment({ targetType: "collaborationTask", targetId: "tk1", body: "On it" });
    expect(res.ok).toBe(false);
    expect(collaborationIdForTarget).toHaveBeenCalledWith("collaborationTask", "tk1");
    expect(db.comment.create).not.toHaveBeenCalled();
  });

  it("tells the assignee and earlier commenters, not the author", async () => {
    const res = await postComment({ targetType: "collaborationTask", targetId: "tk1", body: "Booked for Thursday" });
    expect(res.ok).toBe(true);
    expect(emitLifecycle).toHaveBeenCalledWith({
      kind: "task_comment",
      participantIds: ["u2", "u3"],
      actorId: "u1",
      collaborationId: "c1",
      taskId: "tk1",
      taskTitle: "Book the room",
    });
  });

  it("leaves out someone the comment @mentions (they get the mention instead)", async () => {
    db.user.findMany.mockResolvedValue([{ id: "u2" }]);
    await postComment({ targetType: "collaborationTask", targetId: "tk1", body: "@ana can you check?" });
    const event = emitLifecycle.mock.calls.find(([e]) => (e as { kind: string }).kind === "task_comment")?.[0] as {
      participantIds: string[];
    };
    expect(event.participantIds).toEqual(["u3"]);
  });
});
