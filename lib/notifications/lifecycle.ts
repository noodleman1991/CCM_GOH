import type { NotificationType } from "@/generated/prisma";
import { structuredSnippet } from "./structured";

/**
 * Pure payload builders for the lifecycle notification spine (X3).
 * Kept free of prisma/server imports so they are trivially unit-testable;
 * lib/notifications/emit.ts is the side-effectful wrapper.
 */

export type NotificationRow = {
  recipientId: string;
  type: NotificationType;
  actorId?: string | null;
  entityType?: string | null;
  entityId?: string | null;
  snippet?: string | null;
};

export type LifecycleEvent =
  | {
      kind: "task_assigned";
      assigneeId: string;
      actorId: string;
      collaborationId: string;
      taskTitle: string;
      /** When given, the notification opens that task (not just the board). */
      taskId?: string;
    }
  | {
      kind: "output_status";
      memberIds: string[];
      actorId?: string | null;
      collaborationId: string;
      outputTitle: string;
      status: string;
      sanityId: string;
    }
  | {
      kind: "thread_reply";
      participantIds: string[];
      actorId: string;
      collaborationId: string;
      threadId: string;
      threadTitle: string;
    }
  | {
      kind: "member_joined";
      memberIds: string[];
      newMemberId: string;
      collaborationId: string;
      memberName: string;
    }
  | {
      kind: "followed_publish";
      followerIds: string[];
      actorId?: string | null;
      entityType: string;
      entityId: string;
      title: string;
    }
  | {
      kind: "event_reminder";
      attendeeIds: string[];
      eventId: string;
      eventTitle: string;
    }
  | {
      kind: "task_comment";
      /** The assignee and earlier commenters (the author is filtered out). */
      participantIds: string[];
      actorId: string;
      collaborationId: string;
      taskId: string;
      taskTitle: string;
    }
  | {
      kind: "task_due";
      assigneeId: string;
      taskId: string;
      taskTitle: string;
      /** The due day, "YYYY-MM-DD" (shown in the reader's language). */
      dueDay: string;
    };

/** One row per recipient; self-notifications are filtered by createNotification
 *  (actorId === recipientId) but audiences are deduped here regardless. */
export function buildNotifications(event: LifecycleEvent): NotificationRow[] {
  switch (event.kind) {
    case "task_assigned":
      return [
        {
          recipientId: event.assigneeId,
          type: "TASK_ASSIGNED",
          actorId: event.actorId,
          entityType: event.taskId ? "task" : "collaboration",
          entityId: event.taskId ?? event.collaborationId,
          snippet: event.taskTitle,
        },
      ];
    case "output_status":
      return dedupe(event.memberIds).map((recipientId) => ({
        recipientId,
        type: "OUTPUT_STATUS",
        actorId: event.actorId ?? null,
        entityType: "collaboration",
        entityId: event.collaborationId,
        snippet: `${event.outputTitle} — ${event.status}`,
      }));
    case "thread_reply":
      return dedupe(event.participantIds).map((recipientId) => ({
        recipientId,
        type: "THREAD_REPLY",
        actorId: event.actorId,
        entityType: "collaborationThread",
        entityId: event.threadId,
        snippet: event.threadTitle,
      }));
    case "member_joined":
      return dedupe(event.memberIds).map((recipientId) => ({
        recipientId,
        type: "MEMBER_JOINED",
        actorId: event.newMemberId,
        entityType: "collaboration",
        entityId: event.collaborationId,
        snippet: event.memberName,
      }));
    case "followed_publish":
      return dedupe(event.followerIds).map((recipientId) => ({
        recipientId,
        type: "FOLLOWED_PUBLISH",
        actorId: event.actorId ?? null,
        entityType: event.entityType,
        entityId: event.entityId,
        snippet: event.title,
      }));
    case "event_reminder":
      return dedupe(event.attendeeIds).map((recipientId) => ({
        recipientId,
        type: "EVENT_REMINDER",
        entityType: "event",
        entityId: event.eventId,
        snippet: event.eventTitle,
      }));
    case "task_comment":
      return dedupe(event.participantIds)
        .filter((id) => id !== event.actorId)
        .map((recipientId) => ({
          recipientId,
          type: "TASK_COMMENT",
          actorId: event.actorId,
          entityType: "task",
          entityId: event.taskId,
          snippet: event.taskTitle,
        }));
    case "task_due":
      return [
        {
          recipientId: event.assigneeId,
          type: "TASK_DUE",
          entityType: "task",
          entityId: event.taskId,
          // No actor: the hub is reminding you, so the feed shows the line itself.
          snippet: structuredSnippet("taskDue", { title: event.taskTitle, day: event.dueDay }),
        },
      ];
  }
}

function dedupe(ids: string[]): string[] {
  return [...new Set(ids.filter(Boolean))];
}
