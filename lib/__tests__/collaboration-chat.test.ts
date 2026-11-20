import { describe, it, expect } from "vitest";
import {
  layoutMessages,
  relativeDay,
  mentionAt,
  matchMentionables,
  insertMention,
  splitBody,
} from "@/lib/collaboration/chat";

const utcDay = (iso: string) => iso.slice(0, 10);
const msg = (id: string, authorId: string | null, createdAt: string, parentId: string | null = null) => ({
  id,
  authorId,
  createdAt,
  parentId,
});

describe("layoutMessages", () => {
  it("breaks days and groups one person's quick messages into a run", () => {
    const items = layoutMessages(
      [
        msg("a", "u1", "2026-11-19T10:00:00Z"),
        msg("b", "u1", "2026-11-19T10:02:00Z"),
        msg("c", "u1", "2026-11-19T10:20:00Z"), // long pause → new run
        msg("d", "u2", "2026-11-19T10:21:00Z"), // new author
        msg("e", "u2", "2026-11-20T09:00:00Z"), // new day
        msg("f", "u2", "2026-11-20T09:01:00Z", "a"), // a reply always shows its author
      ],
      utcDay
    );
    expect(items.map((i) => (i.kind === "day" ? `day:${i.key}` : `${i.message.id}:${i.startsRun ? "run" : "cont"}`))).toEqual([
      "day:2026-11-19",
      "a:run",
      "b:cont",
      "c:run",
      "d:run",
      "day:2026-11-20",
      "e:run",
      "f:run",
    ]);
  });
  it("never merges anonymous authors", () => {
    const items = layoutMessages([msg("a", null, "2026-11-19T10:00:00Z"), msg("b", null, "2026-11-19T10:00:30Z")], utcDay);
    expect(items.filter((i) => i.kind === "message" && i.startsRun)).toHaveLength(2);
  });
});

describe("relativeDay", () => {
  const now = new Date("2026-11-20T15:00:00Z");
  it("names today and yesterday, otherwise null", () => {
    expect(relativeDay("2026-11-20T01:00:00Z", now, utcDay)).toBe("today");
    expect(relativeDay("2026-11-19T23:00:00Z", now, utcDay)).toBe("yesterday");
    expect(relativeDay("2026-11-12T12:00:00Z", now, utcDay)).toBeNull();
  });
});

describe("@mentions while typing", () => {
  it("finds the mention under the caret", () => {
    expect(mentionAt("hi @da", 6)).toEqual({ start: 3, query: "da" });
    expect(mentionAt("@", 1)).toEqual({ start: 0, query: "" });
    expect(mentionAt("mail me@example", 15)).toBeNull(); // an email isn't a mention
    expect(mentionAt("hi @da there", 12)).toBeNull();
  });
  it("suggests members by handle, then by first name, skipping people without a handle", () => {
    const members = [
      { userId: "1", name: "Dana Levi", username: "dlevi" },
      { userId: "2", name: "Amira Daoud", username: "amira" },
      { userId: "3", name: "Daniel Noor", username: null },
      { userId: "4", name: "José Álvarez", username: "jose" },
    ];
    expect(matchMentionables(members, "d").map((m) => m.userId)).toEqual(["1", "2"]);
    expect(matchMentionables(members, "alva").map((m) => m.userId)).toEqual(["4"]); // accents folded
    expect(matchMentionables(members, "").map((m) => m.userId)).toEqual(["1", "2", "4"]);
  });
  it("replaces the typed query with the handle and a space", () => {
    expect(insertMention("hi @da", { start: 3, query: "da" }, "dlevi")).toEqual({ text: "hi @dlevi ", caret: 10 });
    expect(insertMention("@d thanks", { start: 0, query: "d" }, "dlevi").text).toBe("@dlevi thanks");
  });
});

describe("splitBody", () => {
  const known = new Set(["dlevi"]);
  it("marks links and known mentions only", () => {
    expect(splitBody("Thanks @dlevi, see https://ipcc.ch/report. @nobody too", known)).toEqual([
      { type: "text", value: "Thanks " },
      { type: "mention", value: "dlevi" },
      { type: "text", value: ", see " },
      { type: "link", value: "https://ipcc.ch/report" },
      { type: "text", value: ". @nobody too" },
    ]);
  });
  it("leaves emails alone and keeps plain text whole", () => {
    expect(splitBody("write to dlevi@example.org", known)).toEqual([{ type: "text", value: "write to dlevi@example.org" }]);
    expect(splitBody("@DLevi hi", known)[0]).toEqual({ type: "mention", value: "DLevi" });
  });
});
