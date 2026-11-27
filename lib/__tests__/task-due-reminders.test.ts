import { beforeEach, describe, expect, it, vi } from "vitest";

const { db, emitMock } = vi.hoisted(() => ({
  db: {
    task: { findMany: vi.fn(), updateMany: vi.fn() },
    collaborationMember: { findUnique: vi.fn() },
  },
  emitMock: vi.fn(async (e: unknown) => void e),
}));
vi.mock("server-only", () => ({}));
vi.mock("@/lib/prisma", () => ({
  prisma: db,
  safeQuery: async (fn: () => Promise<unknown>) => {
    try {
      return { success: true, data: await fn() };
    } catch {
      return { success: false, data: undefined };
    }
  },
}));
vi.mock("@/lib/notifications/emit", () => ({ emitLifecycle: (e: unknown) => emitMock(e) }));

import { sendTaskDueReminders } from "@/lib/collaboration/task-reminders";

const NOW = new Date("2026-12-02T09:00:00Z");
const day = (d: string) => new Date(`${d}T00:00:00.000Z`);
const task = (o: Partial<{ id: string; dueDate: Date; dueRemindedFor: Date | null; assigneeId: string }> = {}) => ({
  id: "tk1",
  title: "Draft the survey",
  assigneeId: "u1",
  dueDate: day("2026-12-03"),
  dueRemindedFor: null,
  stage: { plan: { collaborationId: "c1" } },
  ...o,
});

beforeEach(() => {
  vi.clearAllMocks();
  db.collaborationMember.findUnique.mockResolvedValue({ userId: "u1" });
  db.task.updateMany.mockResolvedValue({ count: 1 });
});

describe("task due reminders", () => {
  it("looks at open, assigned tasks due today or tomorrow (UTC)", async () => {
    db.task.findMany.mockResolvedValue([]);
    await sendTaskDueReminders(NOW);
    expect(db.task.findMany).toHaveBeenCalledWith(
      expect.objectContaining({
        where: {
          status: { not: "DONE" },
          assigneeId: { not: null },
          dueDate: { gte: day("2026-12-02"), lte: day("2026-12-03") },
        },
      })
    );
  });

  it("claims the date, then reminds the assignee with the day", async () => {
    db.task.findMany.mockResolvedValue([task()]);
    expect(await sendTaskDueReminders(NOW)).toEqual({ checked: 1, sent: 1 });
    expect(db.task.updateMany).toHaveBeenCalledWith({
      where: {
        id: "tk1",
        dueDate: day("2026-12-03"),
        OR: [{ dueRemindedFor: null }, { dueRemindedFor: { not: day("2026-12-03") } }],
      },
      data: { dueRemindedFor: day("2026-12-03") },
    });
    expect(emitMock).toHaveBeenCalledWith({
      kind: "task_due",
      assigneeId: "u1",
      taskId: "tk1",
      taskTitle: "Draft the survey",
      dueDay: "2026-12-03",
    });
  });

  it("doesn't remind twice for the same date", async () => {
    db.task.findMany.mockResolvedValue([task({ dueRemindedFor: day("2026-12-03") })]);
    expect((await sendTaskDueReminders(NOW)).sent).toBe(0);
    expect(db.task.updateMany).not.toHaveBeenCalled();
    expect(emitMock).not.toHaveBeenCalled();
  });

  it("reminds again when the date moved since the last reminder", async () => {
    db.task.findMany.mockResolvedValue([task({ dueRemindedFor: day("2026-11-20") })]);
    expect((await sendTaskDueReminders(NOW)).sent).toBe(1);
  });

  it("loses the race quietly: another run claimed it first", async () => {
    db.task.findMany.mockResolvedValue([task()]);
    db.task.updateMany.mockResolvedValue({ count: 0 });
    expect((await sendTaskDueReminders(NOW)).sent).toBe(0);
    expect(emitMock).not.toHaveBeenCalled();
  });

  it("skips someone who has left the workspace", async () => {
    db.task.findMany.mockResolvedValue([task()]);
    db.collaborationMember.findUnique.mockResolvedValue(null);
    expect((await sendTaskDueReminders(NOW)).sent).toBe(0);
    expect(db.task.updateMany).not.toHaveBeenCalled();
  });

  it("sends nothing when the read fails", async () => {
    db.task.findMany.mockRejectedValue(new Error("db down"));
    expect(await sendTaskDueReminders(NOW)).toEqual({ checked: 0, sent: 0 });
  });
});
