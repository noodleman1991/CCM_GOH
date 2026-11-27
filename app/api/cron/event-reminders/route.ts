import { NextRequest, NextResponse } from "next/server";
import { prisma, safeQuery } from "@/lib/prisma";
import { getEventsStartingWithin } from "@/lib/content/discovery";
import { emitLifecycle } from "@/lib/notifications/emit";
import { bearerMatches } from "@/lib/auth/bearer";
import { sendTaskDueReminders } from "@/lib/collaboration/task-reminders";

/**
 * GET /api/cron/event-reminders (X6): T-24h reminders to RSVP'd attendees.
 * Idempotent per event: an EVENT_REMINDER notification for the event marks it
 * sent — re-runs skip it, so the cron can fire repeatedly without duplicates.
 * Runs every 6 hours (vercel.json), not hourly: each run wakes the Neon compute,
 * and hourly kept it awake ~24×/day. Reminders land 18–24h before the event.
 * Protected by CRON_SECRET (Vercel cron sends it as a bearer token).
 *
 * The same run sends workspace task reminders (due today or tomorrow) — one
 * cron, one database wake-up, for both kinds of "this is coming up".
 */
export async function GET(req: NextRequest) {
  // Fail CLOSED like retention and weekly-digest. This was `if (secret && …)`,
  // so with CRON_SECRET unset anyone could fire it (hub audit 2026-09-16, Low).
  if (!bearerMatches(req.headers.get("authorization"), process.env.CRON_SECRET)) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const now = new Date();
  const windowEnd = new Date(now.getTime() + 24 * 60 * 60 * 1000);

  // Tasks first: they live in Postgres, so a content outage can't hold them up.
  const tasks = await sendTaskDueReminders(now);

  let events: { _id: string; title: string | null }[] = [];
  try {
    events = await getEventsStartingWithin(now.toISOString(), windowEnd.toISOString());
  } catch (error) {
    console.error("[event-reminders] Sanity fetch failed:", error);
    return NextResponse.json({ error: "Upstream unavailable", taskRemindersSent: tasks.sent }, { status: 502 });
  }

  let sent = 0;
  for (const event of events) {
    if (!event.title) continue;
    const already = await safeQuery(() =>
      prisma.notification.findFirst({
        where: { type: "EVENT_REMINDER", entityId: event._id },
        select: { id: true },
      })
    );
    if (already.success && already.data) continue;

    const rsvps = await safeQuery(() =>
      prisma.rsvp.findMany({ where: { eventId: event._id, status: "GOING" }, select: { userId: true } })
    );
    if (!rsvps.success || rsvps.data.length === 0) continue;

    await emitLifecycle({
      kind: "event_reminder",
      attendeeIds: rsvps.data.map((r) => r.userId),
      eventId: event._id,
      eventTitle: event.title,
    });
    sent += rsvps.data.length;
  }

  return NextResponse.json({ events: events.length, remindersSent: sent, taskRemindersSent: tasks.sent });
}
