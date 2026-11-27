import { describe, it, expect, vi, beforeEach } from "vitest";
import {
  parseWorkspaceFocus,
  parseWorkspaceTab,
  workspaceHref,
} from "@/lib/collaboration/links";

vi.mock("server-only", () => ({}));
const db = vi.hoisted(() => ({
  comment: { findMany: vi.fn() },
  collaborationThread: { findMany: vi.fn() },
  collaborationDoc: { findMany: vi.fn() },
  collaborationFile: { findMany: vi.fn() },
  task: { findMany: vi.fn() },
}));
vi.mock("@/lib/prisma", () => ({
  prisma: db,
  safeQuery: async <T,>(fn: () => Promise<T>) => ({ success: true, data: await fn() }),
}));

import { resolveNotificationHrefs, tabForWorkspaceNotification } from "@/lib/notifications/links";

describe("workspace deep links", () => {
  it("omits the tab for overview and keeps focus params in a stable order", () => {
    expect(workspaceHref("c1")).toBe("/collaborations/c1");
    expect(workspaceHref("c1", "docs", { doc: "d1" })).toBe("/collaborations/c1?tab=docs&doc=d1");
    expect(workspaceHref("c1", "threads", { thread: "t1", task: "x" })).toBe(
      "/collaborations/c1?tab=threads&thread=t1&task=x"
    );
  });

  it("falls back to overview for unknown tabs", () => {
    expect(parseWorkspaceTab("plan")).toBe("plan");
    expect(parseWorkspaceTab("admin")).toBe("overview");
    expect(parseWorkspaceTab(undefined)).toBe("overview");
    expect(parseWorkspaceTab(["docs"])).toBe("overview");
  });

  it("reads focus from either URLSearchParams or a Next searchParams record, rejecting junk ids", () => {
    expect(parseWorkspaceFocus(new URLSearchParams("doc=abc&thread=t_1"))).toEqual({ doc: "abc", thread: "t_1" });
    expect(parseWorkspaceFocus({ task: ["t9", "t8"], file: "../etc" })).toEqual({ task: "t9" });
  });
});

describe("notification destinations", () => {
  beforeEach(() => {
    vi.clearAllMocks();
    db.comment.findMany.mockResolvedValue([]);
    db.collaborationThread.findMany.mockResolvedValue([]);
    db.collaborationDoc.findMany.mockResolvedValue([]);
    db.collaborationFile.findMany.mockResolvedValue([]);
  });

  it("maps workspace notification types to their tab", () => {
    expect(tabForWorkspaceNotification("TASK_ASSIGNED")).toBe("plan");
    expect(tabForWorkspaceNotification("OUTPUT_STATUS")).toBe("outputs");
    expect(tabForWorkspaceNotification("MEMBER_JOINED")).toBe("members");
    expect(tabForWorkspaceNotification("COLLAB_ACTIVITY")).toBe("overview");
  });

  it("links workspace, thread and comment notifications to the exact place", async () => {
    db.comment.findMany.mockResolvedValue([
      { id: "cm1", targetType: "collaborationThread", targetId: "th2" },
      { id: "cm2", targetType: "collaborationDoc", targetId: "doc1" },
      { id: "cm3", targetType: "caseStudy", targetId: "cs1" },
    ]);
    db.collaborationThread.findMany.mockResolvedValue([
      { id: "th1", collaborationId: "c1" },
      { id: "th2", collaborationId: "c2" },
    ]);
    db.collaborationDoc.findMany.mockResolvedValue([{ id: "doc1", collaborationId: "c3" }]);

    const hrefs = await resolveNotificationHrefs([
      { type: "TASK_ASSIGNED", entityType: "collaboration", entityId: "c1", snippet: "Draft survey" },
      { type: "THREAD_REPLY", entityType: "collaborationThread", entityId: "th1", snippet: null },
      { type: "MENTION", entityType: "comment", entityId: "cm1", snippet: "hi" },
      { type: "COMMENT_REPLY", entityType: "comment", entityId: "cm2", snippet: "hi" },
      { type: "COMMENT_REPLY", entityType: "comment", entityId: "cm3", snippet: "hi" },
      { type: "EVENT_REMINDER", entityType: "event", entityId: "e1", snippet: null },
      { type: "REQUEST", entityType: "contactRequest", entityId: null, snippet: null },
    ]);

    expect(hrefs).toEqual([
      "/collaborations/c1?tab=plan",
      "/collaborations/c1?tab=threads&thread=th1",
      "/collaborations/c2?tab=threads&thread=th2&msg=cm1",
      "/collaborations/c3?tab=docs&doc=doc1",
      null,
      "/events/e1",
      null,
    ]);
    // One batched read per entity kind, never one per notification.
    expect(db.comment.findMany).toHaveBeenCalledTimes(1);
    expect(db.collaborationThread.findMany).toHaveBeenCalledTimes(1);
  });

  it("links an @mention inside a doc straight to that doc", async () => {
    db.collaborationDoc.findMany.mockResolvedValue([{ id: "doc9", collaborationId: "c4" }]);
    const [href] = await resolveNotificationHrefs([
      { type: "MENTION", entityType: "collaborationDoc", entityId: "doc9", snippet: "Interview guide" },
    ]);
    expect(href).toBe("/collaborations/c4?tab=docs&doc=doc9");
  });

  it("opens the exact task for assignments and @mentions in task notes", async () => {
    db.task.findMany.mockResolvedValue([{ id: "tk7", stage: { plan: { collaborationId: "c5" } } }]);
    const hrefs = await resolveNotificationHrefs([
      { type: "TASK_ASSIGNED", entityType: "task", entityId: "tk7", snippet: "Recruit participants" },
      { type: "MENTION", entityType: "task", entityId: "tk7", snippet: "Recruit participants: @ana" },
      { type: "TASK_ASSIGNED", entityType: "task", entityId: "gone", snippet: "Deleted task" },
    ]);
    expect(hrefs).toEqual(["/collaborations/c5?tab=plan&task=tk7", "/collaborations/c5?tab=plan&task=tk7", null]);
    expect(db.task.findMany).toHaveBeenCalledTimes(1);
  });

  it("opens the task for its comments, due reminders and @mentions in a task comment", async () => {
    db.comment.findMany.mockResolvedValue([{ id: "cm8", targetType: "collaborationTask", targetId: "tk8" }]);
    db.task.findMany.mockResolvedValue([{ id: "tk8", stage: { plan: { collaborationId: "c6" } } }]);
    const hrefs = await resolveNotificationHrefs([
      { type: "TASK_COMMENT", entityType: "task", entityId: "tk8", snippet: "Book the room" },
      { type: "TASK_DUE", entityType: "task", entityId: "tk8", snippet: null },
      { type: "MENTION", entityType: "comment", entityId: "cm8", snippet: "@ana can you?" },
    ]);
    expect(hrefs).toEqual([
      "/collaborations/c6?tab=plan&task=tk8",
      "/collaborations/c6?tab=plan&task=tk8",
      "/collaborations/c6?tab=plan&task=tk8",
    ]);
    // The comment's task and the direct task ids are read together, once.
    expect(db.task.findMany).toHaveBeenCalledTimes(1);
    expect(tabForWorkspaceNotification("TASK_COMMENT")).toBe("plan");
  });

  it("gives no link to a 'you were removed' notification", async () => {
    const [href] = await resolveNotificationHrefs([
      {
        type: "COLLAB_ACTIVITY",
        entityType: "collaboration",
        entityId: "c1",
        snippet: JSON.stringify({ k: "removedFromWorkspace", p: { title: "X" } }),
      },
    ]);
    expect(href).toBeNull();
  });
});
