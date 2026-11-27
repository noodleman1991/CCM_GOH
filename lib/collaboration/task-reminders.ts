import "server-only";
import { prisma, safeQuery } from "@/lib/prisma";
import { emitLifecycle } from "@/lib/notifications/emit";
import { addDays, parseDueDay, toDueDay } from "@/lib/collaboration/due";

/**
 * "Your task is due tomorrow" (TASK_DUE). Runs inside the 6-hourly reminder
 * cron: an open, assigned task whose due day is today or tomorrow (UTC) gets
 * one reminder per due date. `dueRemindedFor` records the date that was
 * reminded, so re-runs skip it and moving the date earns a fresh reminder.
 *
 * The claim (an update conditioned on the date still being unreminded) runs
 * before the notification, so two overlapping runs can't both send it.
 */
export async function sendTaskDueReminders(now: Date = new Date()): Promise<{ checked: number; sent: number }> {
  const today = now.toISOString().slice(0, 10);
  const from = parseDueDay(today)!;
  const to = parseDueDay(addDays(today, 1))!;

  const r = await safeQuery(() =>
    prisma.task.findMany({
      where: { status: { not: "DONE" }, assigneeId: { not: null }, dueDate: { gte: from, lte: to } },
      select: {
        id: true,
        title: true,
        assigneeId: true,
        dueDate: true,
        dueRemindedFor: true,
        stage: { select: { plan: { select: { collaborationId: true } } } },
      },
      take: 500,
    })
  );
  if (!r.success) return { checked: 0, sent: 0 };

  let sent = 0;
  for (const task of r.data) {
    const due = task.dueDate;
    if (!due || !task.assigneeId || toDueDay(task.dueRemindedFor) === toDueDay(due)) continue;

    // Someone who has left the workspace isn't reminded about its work.
    const member = await safeQuery(() =>
      prisma.collaborationMember.findUnique({
        where: {
          collaborationId_userId: { collaborationId: task.stage.plan.collaborationId, userId: task.assigneeId! },
        },
        select: { userId: true },
      })
    );
    if (!member.success || !member.data) continue;

    const claimed = await safeQuery(() =>
      prisma.task.updateMany({
        where: {
          id: task.id,
          dueDate: due,
          OR: [{ dueRemindedFor: null }, { dueRemindedFor: { not: due } }],
        },
        data: { dueRemindedFor: due },
      })
    );
    if (!claimed.success || claimed.data.count === 0) continue;

    await emitLifecycle({
      kind: "task_due",
      assigneeId: task.assigneeId,
      taskId: task.id,
      taskTitle: task.title,
      dueDay: toDueDay(due)!,
    });
    sent += 1;
  }
  return { checked: r.data.length, sent };
}
