/**
 * Task due dates are calendar days ("due on the 3rd"), not moments — members
 * sit in many time zones and the 3rd should mean the 3rd for all of them. The
 * database stores a DATE; it reaches JS as midnight UTC, so every helper here
 * reads and writes days as "YYYY-MM-DD" in UTC and never shifts them.
 *
 * Pure module: safe for client and server.
 */

export type DueState = "overdue" | "today" | "tomorrow" | "soon" | "later";

const DAY_RE = /^\d{4}-\d{2}-\d{2}$/;
const DAY_MS = 24 * 60 * 60 * 1000;

/** "YYYY-MM-DD" for a stored due date (Date at UTC midnight, or an ISO string). */
export function toDueDay(value: Date | string | null | undefined): string | null {
  if (!value) return null;
  if (typeof value === "string") {
    if (DAY_RE.test(value)) return value;
    const d = new Date(value);
    return Number.isNaN(d.getTime()) ? null : d.toISOString().slice(0, 10);
  }
  return Number.isNaN(value.getTime()) ? null : value.toISOString().slice(0, 10);
}

/** A "YYYY-MM-DD" from a date input → the Date Prisma stores (UTC midnight). */
export function parseDueDay(day: string): Date | null {
  if (!DAY_RE.test(day)) return null;
  const d = new Date(`${day}T00:00:00.000Z`);
  // Rejects 2026-02-31 and friends (Date rolls them over to March).
  return Number.isNaN(d.getTime()) || d.toISOString().slice(0, 10) !== day ? null : d;
}

/** Today as "YYYY-MM-DD" where the viewer is (their own calendar, not UTC). */
export function todayIn(timeZone: string | undefined, now: Date = new Date()): string {
  try {
    // en-CA formats as YYYY-MM-DD.
    return new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  } catch {
    return now.toISOString().slice(0, 10);
  }
}

/** Whole days from `today` to `day` (both "YYYY-MM-DD"); negative = past. */
export function daysUntil(day: string, today: string): number {
  return Math.round((Date.parse(`${day}T00:00:00Z`) - Date.parse(`${today}T00:00:00Z`)) / DAY_MS);
}

/** How close a due day is, as the board and the dashboard show it. */
export function dueState(day: string | null, today: string): DueState | null {
  if (!day) return null;
  const n = daysUntil(day, today);
  if (n < 0) return "overdue";
  if (n === 0) return "today";
  if (n === 1) return "tomorrow";
  if (n <= 6) return "soon";
  return "later";
}

/** The day plus `n` days, as "YYYY-MM-DD" (for "Tomorrow" / "Next week" picks). */
export function addDays(day: string, n: number): string {
  return new Date(Date.parse(`${day}T00:00:00Z`) + n * DAY_MS).toISOString().slice(0, 10);
}

/** A due day in words for the locale ("3 Dec", "Thu 3 Dec" when `weekday`). */
export function formatDueDay(day: string, locale: string, opts: { weekday?: boolean; year?: boolean } = {}): string {
  return new Intl.DateTimeFormat(locale, {
    timeZone: "UTC",
    day: "numeric",
    month: "short",
    ...(opts.weekday ? { weekday: "short" } : {}),
    ...(opts.year ? { year: "numeric" } : {}),
  }).format(new Date(`${day}T00:00:00Z`));
}

/** Soonest first, undated last — the order "what's due" lists use. */
export function compareDue(a: string | null, b: string | null): number {
  if (a && b) return a.localeCompare(b);
  if (a) return -1;
  if (b) return 1;
  return 0;
}
