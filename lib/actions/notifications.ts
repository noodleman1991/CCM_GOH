"use server";

import { auth } from "@clerk/nextjs/server";
import { markAllRead, markOneRead } from "@/lib/notifications/service";

export async function markNotificationsRead(): Promise<{ ok: boolean }> {
  const { userId } = await auth();
  if (!userId) return { ok: false };
  await markAllRead(userId);
  return { ok: true };
}

/** Opening a workspace "needs you" item reads that one notification. */
export async function markNotificationRead(notificationId: string): Promise<{ ok: boolean }> {
  const { userId } = await auth();
  if (!userId || typeof notificationId !== "string" || notificationId.length > 64) return { ok: false };
  await markOneRead(userId, notificationId);
  return { ok: true };
}
