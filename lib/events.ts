import "server-only";
import { getEvents, type ContentEvent } from "@/lib/content/discovery";

export type EventListItem = Pick<
  ContentEvent,
  | "_id"
  | "title"
  | "description"
  | "scope"
  | "startAt"
  | "endAt"
  | "mode"
  | "locationName"
  | "url"
  | "linkedProject"
  | "place"
  | "slug"
> &
  Partial<Pick<ContentEvent, "origin">>;

/**
 * Approved events, soonest-first. Only `status == "approved"` is public (the
 * moderation gate, mirroring case studies / lived experiences).
 */
export async function fetchApprovedEvents(limit = 50, locale = "en"): Promise<EventListItem[]> {
  return getEvents({ limit, locale });
}

export type EventDetail = ContentEvent;

/** One approved event by slug — the public event page (X6). */
export async function fetchEventBySlug(slug: string, locale = "en"): Promise<EventDetail | null> {
  const [event] = await getEvents({ slug, locale });
  return event ?? null;
}

// The iCalendar builder lives in lib/ics.ts (shared with the client
// calendar block). Re-exported to keep this module the events facade.
export { buildEventIcs } from "@/lib/ics";
