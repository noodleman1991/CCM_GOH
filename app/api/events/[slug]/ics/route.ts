import { NextRequest, NextResponse } from "next/server";
import { buildEventIcs, fetchEventBySlug } from "@/lib/events";

const LOCALES = new Set(["en", "es", "fr", "ar"]);

/** GET /api/events/[slug]/ics — add-to-calendar download (X6). Public,
 *  approved events only (fetchEventBySlug enforces the moderation gate).
 *  `?locale=` (from the event page) gives the entry the page's language when
 *  the event is translated; anything else falls back to the original. */
export async function GET(req: NextRequest, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const asked = req.nextUrl.searchParams.get("locale") ?? "en";
  const event = await fetchEventBySlug(slug, LOCALES.has(asked) ? asked : "en");
  if (!event || !event.startAt || !event.title) {
    return NextResponse.json({ error: "Not found" }, { status: 404 });
  }
  const ics = buildEventIcs({
    id: event._id,
    title: event.title,
    description: event.description,
    startAt: event.startAt,
    endAt: event.endAt,
    location: event.locationName ?? (event.mode === "online" ? "Online" : null),
    url: event.url,
  });
  return new NextResponse(ics, {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${slug}.ics"`,
      "Cache-Control": "public, max-age=300",
    },
  });
}
