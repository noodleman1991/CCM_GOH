import { beforeEach, describe, expect, it, vi } from "vitest";
vi.mock("server-only", () => ({}));
const query = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({ query: (d: unknown) => query(d), queryLive: vi.fn(), queryRaw: vi.fn(), createDocument: vi.fn(), updateDocument: vi.fn(), nowMinute: () => "2026-10-05T00:00:00.000Z" }));
import { getAllApprovedEvents, getEvents, listEventsOrganisedBy } from "@/lib/content/internal/payload/discovery";

const lexical = (text: string) => ({
  root: { type: "root", version: 1, direction: "ltr", format: "", indent: 0, children: text
    ? [{ type: "paragraph", version: 1, direction: "ltr", format: "", indent: 0, textFormat: 0, children: [{ type: "text", version: 1, text, format: 0, detail: 0, mode: "normal", style: "" }] }]
    : [] },
});
const plain = (blocks: unknown) => JSON.stringify(blocks).match(/"text":"([^"]*)"/)?.[1];

const row = (over: Record<string, unknown> = {}) => ({
  id: "e1", slug: "grief", startAt: "2026-12-13T10:00:00.000Z", moderationStatus: "approved",
  title: { en: "Holding climate grief together", ar: "نحمل الحزن المناخي معًا" },
  description: { en: "Talks and small groups." },
  body: { en: lexical("An evening for people who carry climate grief."), ar: lexical("أمسية لمن يحملون الحزن المناخي.") },
  ...over,
});

beforeEach(() => { query.mockReset(); query.mockResolvedValue({ docs: [] }); });

describe("events in the page's language", () => {
  it("show what has been translated, and the original for the rest", async () => {
    query.mockResolvedValue({ docs: [row()] });
    const [event] = await getEvents({ slug: "grief", locale: "ar" });
    expect(event.title).toBe("نحمل الحزن المناخي معًا");
    expect(event.description).toBe("Talks and small groups.");
    expect(plain(event.body)).toBe("أمسية لمن يحملون الحزن المناخي.");
  });
  it("stay in the language they were written in when there is no translation", async () => {
    query.mockResolvedValue({ docs: [row()] });
    const [event] = await getEvents({ slug: "grief", locale: "fr" });
    expect(event.title).toBe("Holding climate grief together");
    expect(plain(event.body)).toBe("An evening for people who carry climate grief.");
  });
  it("skip a translated page body that has no text in it", async () => {
    query.mockResolvedValue({ docs: [row({ body: { en: lexical("Original text."), es: lexical("") } })] });
    const [event] = await getEvents({ slug: "grief", locale: "es" });
    expect(plain(event.body)).toBe("Original text.");
  });
  it("show an event made in one other language in that language", async () => {
    query.mockResolvedValue({ docs: [row({ title: { es: "Duelo climático" }, description: null, body: null })] });
    const [event] = await getEvents({ slug: "grief", locale: "ar" });
    expect(event.title).toBe("Duelo climático");
    expect(event.body).toBeNull();
  });
  it("default to the original when no language is asked for", async () => {
    query.mockResolvedValue({ docs: [row()] });
    const [event] = await getEvents({ slug: "grief" });
    expect(event.title).toBe("Holding climate grief together");
  });
  it("apply to the /events cards, the calendar list and a profile's events", async () => {
    query.mockResolvedValue({ docs: [row()] });
    expect((await getAllApprovedEvents("ar"))[0].title).toBe("نحمل الحزن المناخي معًا");
    expect((await getEvents({ limit: 5, locale: "ar" }))[0].title).toBe("نحمل الحزن المناخي معًا");
    expect((await listEventsOrganisedBy("u1", 12, "ar"))[0].title).toBe("نحمل الحزن المناخي معًا");
    expect((await getAllApprovedEvents())[0].title).toBe("Holding climate grief together");
  });
});
