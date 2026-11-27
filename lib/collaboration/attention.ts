import "server-only";
import { prisma, safeQuery } from "@/lib/prisma";
import type { EnrichedOutput } from "@/lib/collaboration/outputs";
import { workspaceHref } from "@/lib/collaboration/links";
import { toDueDay } from "@/lib/collaboration/due";

/**
 * "What needs me?" — the workspace attention model (experience-plan X4).
 * One pull-side read over the same rows the notification spine writes, plus
 * the two states that ARE the work: my open tasks and the output pipeline.
 */

export type AttentionItem = {
  kind: "task" | "output" | "notification";
  /** Notification row id when kind=notification (for mark-read); task/output id otherwise. */
  id: string;
  title: string;
  detail: string | null;
  /** Where "open" should land, relative to the workspace (tab param). */
  tab: "plan" | "outputs" | "threads" | "overview";
  /** Full deep link (tab + the task/thread it's about). */
  href: string;
  /** Tasks: the due day, "YYYY-MM-DD", when one is set. */
  dueDate?: string | null;
};

export async function getWorkspaceAttention(
  collaborationId: string,
  userId: string | null,
  /** The page already loaded these — passed in rather than re-read. */
  outputs: EnrichedOutput[]
): Promise<AttentionItem[]> {
  if (!userId) return [];

  const [tasksR, threadIdsR, taskIdsR] = await Promise.all([
    safeQuery(() =>
      prisma.task.findMany({
        where: { assigneeId: userId, status: { not: "DONE" }, stage: { plan: { collaborationId } } },
        // What's due soonest needs you first; undated work after, latest touched first.
        orderBy: [{ dueDate: { sort: "asc", nulls: "last" } }, { updatedAt: "desc" }],
        take: 5,
        select: { id: true, title: true, status: true, dueDate: true },
      })
    ),
    safeQuery(() =>
      prisma.collaborationThread.findMany({
        where: { collaborationId },
        select: { id: true },
      })
    ),
    safeQuery(() =>
      prisma.task.findMany({
        where: { stage: { plan: { collaborationId } } },
        select: { id: true },
      })
    ),
  ]);

  const threadIds = threadIdsR.success ? threadIdsR.data.map((t) => t.id) : [];
  const allTaskIds = taskIdsR.success ? taskIdsR.data.map((t) => t.id) : [];
  const unreadR = await safeQuery(() =>
    prisma.notification.findMany({
      where: {
        recipientId: userId,
        readAt: null,
        OR: [
          { entityType: "collaboration", entityId: collaborationId },
          ...(threadIds.length ? [{ entityType: "collaborationThread", entityId: { in: threadIds } }] : []),
          ...(allTaskIds.length ? [{ entityType: "task", entityId: { in: allTaskIds } }] : []),
        ],
      },
      orderBy: { createdAt: "desc" },
      take: 5,
      select: { id: true, type: true, snippet: true, entityType: true, entityId: true },
    })
  );

  const items: AttentionItem[] = [];

  for (const output of outputs) {
    if (output.status === "revision") {
      items.push({
        kind: "output",
        id: output.id,
        title: output.title,
        detail: "revision",
        tab: "outputs",
        href: workspaceHref(collaborationId, "outputs"),
      });
    }
  }
  if (tasksR.success) {
    for (const task of tasksR.data) {
      items.push({
        kind: "task",
        id: task.id,
        title: task.title,
        detail: task.status,
        tab: "plan",
        href: workspaceHref(collaborationId, "plan", { task: task.id }),
        dueDate: toDueDay(task.dueDate),
      });
    }
  }
  if (unreadR.success) {
    for (const n of unreadR.data) {
      const isThread = n.entityType === "collaborationThread" && n.entityId;
      const isTask = n.entityType === "task" && n.entityId;
      const tab = isThread ? "threads" : isTask || n.type === "TASK_ASSIGNED" || n.type === "MENTION" ? "plan" : n.type === "OUTPUT_STATUS" ? "outputs" : "overview";
      items.push({
        kind: "notification",
        id: n.id,
        title: n.snippet ?? "",
        detail: n.type,
        tab,
        href: workspaceHref(collaborationId, tab, isThread ? { thread: n.entityId! } : isTask ? { task: n.entityId! } : {}),
      });
    }
  }
  return items.slice(0, 8);
}
