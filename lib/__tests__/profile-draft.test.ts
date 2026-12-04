import { describe, expect, it } from "vitest";
import {
  changedFields,
  draftKey,
  MAX_DRAFT_BYTES,
  readDraftBody,
  sameValue,
  usableDraftFields,
} from "@/lib/profile/draft";

// The editor's values for a live profile, as the form holds them.
const live = {
  firstName: "Ada",
  lastName: "Lovelace",
  username: "ada",
  image: "https://img.example/ada.png",
  bio: "",
  ageGroup: null,
  headline: "Climate psychologist",
  focusTopics: ["eco-anxiety"],
  openToCollaboration: false,
  recentWork: [{ id: "w1", title: "Heat and mind", description: "Study", link: "", startDate: "2024-01-01", endDate: "", isOngoing: false }],
  promptAnswers: [{ promptId: "p1", answer: "Rivers" }],
};

describe("sameValue: the editor's idea of 'unchanged'", () => {
  it("treats empty text, null and undefined as the same nothing", () => {
    expect(sameValue("", null)).toBe(true);
    expect(sameValue(undefined, "")).toBe(true);
    expect(sameValue("a", "")).toBe(false);
  });
  it("ignores key order and empty keys inside rows", () => {
    expect(sameValue({ a: 1, link: "" }, { a: 1 })).toBe(true);
    expect(sameValue({ b: 2, a: 1 }, { a: 1, b: 2 })).toBe(true);
    expect(sameValue([1, 2], [2, 1])).toBe(false);
  });
});

describe("changedFields: what goes in the draft", () => {
  it("is empty when nothing changed (and never carries the photo)", () => {
    expect(changedFields(live, { ...live, image: "https://img.example/new.png" })).toEqual({});
  });

  it("holds only the fields that differ, an emptied one included", () => {
    const current = { ...live, headline: "", focusTopics: ["eco-anxiety", "youth"], openToCollaboration: true };
    expect(changedFields(live, current)).toEqual({ headline: "", focusTopics: ["eco-anxiety", "youth"], openToCollaboration: true });
    // A field the form no longer holds at all is kept as null, not left out.
    expect(changedFields({ ...live, ageGroup: "ABOVE_18" }, live)).toEqual({ ageGroup: null });
  });

  it("carries a whole list when one row in it changed", () => {
    const recentWork = [{ ...live.recentWork[0], title: "Heat and the mind" }];
    expect(changedFields(live, { ...live, recentWork })).toEqual({ recentWork });
  });

  it("includes the prompt answers", () => {
    const promptAnswers = [{ promptId: "p1", answer: "Rivers and tides" }];
    expect(changedFields(live, { ...live, promptAnswers })).toEqual({ promptAnswers });
  });
});

describe("usableDraftFields: laying a saved draft over today's profile", () => {
  it("keeps edits that still differ and drops ones the profile already has", () => {
    // Saved before the member published the headline elsewhere.
    const saved = { headline: "Climate psychologist", bio: "Hello" };
    expect(usableDraftFields(live, saved)).toEqual({ bio: "Hello" });
  });

  it("turns an emptied text or list back into what the form holds", () => {
    expect(usableDraftFields(live, { headline: null, focusTopics: null })).toEqual({ headline: "", focusTopics: [] });
  });

  it("drops unknown names and values of the wrong kind", () => {
    expect(usableDraftFields(live, { image: "x", email: "a@b.c", focusTopics: "eco-anxiety", openToCollaboration: "yes" })).toEqual({});
  });

  it("fills a field that is empty on the profile with any kind of value", () => {
    expect(usableDraftFields(live, { ageGroup: "ABOVE_18" })).toEqual({ ageGroup: "ABOVE_18" });
  });

  it("reads nothing from something that isn't a draft", () => {
    for (const saved of [null, undefined, "x", 3, ["bio"]]) expect(usableDraftFields(live, saved)).toEqual({});
  });
});

describe("draftKey: is this what the server holds?", () => {
  it("doesn't care about key order (the database reorders them)", () => {
    expect(draftKey({ bio: "a", headline: "b" })).toBe(draftKey({ headline: "b", bio: "a" }));
  });
  it("tells an emptied field apart from no draft at all", () => {
    expect(draftKey({ bio: "" })).not.toBe(draftKey({}));
    expect(draftKey({ headline: null })).not.toBe(draftKey({}));
  });
});

describe("readDraftBody: what the autosave route accepts", () => {
  it("takes { fields } and drops names it doesn't know", () => {
    expect(readDraftBody(JSON.stringify({ fields: { bio: "Hi", role: "admin", image: "x" } }))).toEqual({ ok: true, fields: { bio: "Hi" } });
  });
  it("accepts an empty draft (it means: no draft)", () => {
    expect(readDraftBody('{"fields":{}}')).toEqual({ ok: true, fields: {} });
  });
  it("refuses anything else", () => {
    for (const raw of ["", "nope", "[]", '{"fields":[]}', '{"fields":"bio"}', "{}"]) {
      expect(readDraftBody(raw)).toEqual({ ok: false, reason: "shape" });
    }
  });
  it("refuses a body over the cap before parsing it", () => {
    const raw = JSON.stringify({ fields: { bio: "x".repeat(MAX_DRAFT_BYTES) } });
    expect(readDraftBody(raw)).toEqual({ ok: false, reason: "too_large" });
  });
});
