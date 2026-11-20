import "server-only";
import { prisma, safeQuery } from "@/lib/prisma";
import { maybeSendNotificationEmail } from "./email";
import { resolveNotificationHrefs } from "./links";
import type { NotificationType } from "@/generated/prisma";

export type NotificationDTO = {
  id: string;
  type: NotificationType;
  actorId: string | null;
  actorName: string | null;
  actorImage: string | null;
  entityType: string | null;
  entityId: string | null;
  snippet: string | null;
  readAt: string | null;
  createdAt: string;
  /** Where opening it takes you (workspace tab/doc/thread, event, …), or null. */
  href: string | null;
};

/** Create a notification — skips self-notifications (actor === recipient). */
export async function createNotification(params: {
  recipientId: string;
  type: NotificationType;
  actorId?: string | null;
  entityType?: string | null;
  entityId?: string | null;
  snippet?: string | null;
}): Promise<void> {
  if (params.actorId && params.actorId === params.recipientId) return;
  await safeQuery(() =>
    prisma.notification.create({
      data: {
        recipientId: params.recipientId,
        type: params.type,
        actorId: params.actorId ?? null,
        entityType: params.entityType ?? null,
        entityId: params.entityId ?? null,
        snippet: params.snippet?.slice(0, 280) ?? null,
      },
    })
  );
  // Best-effort email, gated by the recipient's NotificationPreference.
  await maybeSendNotificationEmail({
    recipientId: params.recipientId,
    type: params.type,
    snippet: params.snippet,
  }).catch(() => {});
}

/** Cheap unread count for the bell (indexed on (recipientId, readAt)). */
export async function unreadCount(userId: string): Promise<number> {
  const r = await safeQuery(() =>
    prisma.notification.count({ where: { recipientId: userId, readAt: null } })
  );
  return r.success ? r.data : 0;
}

export async function listNotifications(userId: string, limit = 20): Promise<NotificationDTO[]> {
  const r = await safeQuery(() =>
    prisma.notification.findMany({
      where: { recipientId: userId },
      orderBy: { createdAt: "desc" },
      take: limit,
      include: {
        actor: { select: { firstName: true, lastName: true, username: true, image: true } },
      },
    })
  );
  if (!r.success) return [];
  const hrefs = await resolveNotificationHrefs(r.data);
  return r.data.map((n, i) => ({
    id: n.id,
    type: n.type,
    actorId: n.actorId,
    actorName: n.actor
      ? [n.actor.firstName, n.actor.lastName].filter(Boolean).join(" ") || n.actor.username || null
      : null,
    actorImage: n.actor?.image ?? null,
    entityType: n.entityType,
    entityId: n.entityId,
    snippet: n.snippet,
    readAt: n.readAt?.toISOString() ?? null,
    createdAt: n.createdAt.toISOString(),
    href: hrefs[i] ?? null,
  }));
}

export async function markAllRead(userId: string): Promise<void> {
  await safeQuery(() =>
    prisma.notification.updateMany({
      where: { recipientId: userId, readAt: null },
      data: { readAt: new Date() },
    })
  );
}

/** Mark one of the user's own notifications read (no-op for anyone else's). */
export async function markOneRead(userId: string, notificationId: string): Promise<void> {
  await safeQuery(() =>
    prisma.notification.updateMany({
      where: { id: notificationId, recipientId: userId, readAt: null },
      data: { readAt: new Date() },
    })
  );
}
