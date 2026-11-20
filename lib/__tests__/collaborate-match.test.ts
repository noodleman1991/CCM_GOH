import { describe, it, expect } from "vitest";
import { focusOf, hasFocus, rankForViewer, shared, matchScore, NO_FOCUS, type PersonForMatch } from "@/lib/collaborate/match";

const region = (id: string, type = "REGIONAL") => ({ communityId: id, community: { id, type } });

const viewer = focusOf({
  focusTopics: ["eco-anxiety"],
  expertiseAreas: ["MENTAL_HEALTH", "CLIMATE_CHANGE"],
  workTypes: ["RESEARCH"],
  communityMemberships: [region("oce"), region("youth", "SPECIAL")],
});

describe("people matching", () => {
  it("reads only regional communities as regions", () => {
    expect(viewer.regionIds).toEqual(["oce"]);
  });

  it("never matches on work details a person hides", () => {
    const hidden: PersonForMatch = { expertiseAreas: ["MENTAL_HEALTH"], workTypes: ["RESEARCH"], showWorkDetails: false };
    expect(shared(viewer, focusOf(hidden))).toEqual(NO_FOCUS);
  });

  it("weighs a shared theme above a shared field above the rest", () => {
    const theme = matchScore(shared(viewer, focusOf({ focusTopics: ["eco-anxiety"] })));
    const field = matchScore(shared(viewer, focusOf({ expertiseAreas: ["MENTAL_HEALTH"] })));
    const work = matchScore(shared(viewer, focusOf({ workTypes: ["RESEARCH"] })));
    const place = matchScore(shared(viewer, focusOf({ communityMemberships: [region("oce")] })));
    expect(theme).toBeGreaterThan(field);
    expect(field).toBeGreaterThan(work);
    expect(work).toBe(place);
  });

  it("puts people open to collaborating first, then most in common, else keeps the order", () => {
    const people = [
      { id: "a" },
      { id: "b", expertiseAreas: ["MENTAL_HEALTH"] },
      { id: "c", openToCollaboration: true },
      { id: "d", focusTopics: ["eco-anxiety"] },
      { id: "e" },
    ];
    expect(rankForViewer(viewer, people).map((r) => r.person.id)).toEqual(["c", "d", "b", "a", "e"]);
    // With "open to collaborate" off for the team, the flag counts for nothing.
    expect(rankForViewer(viewer, people, { openFirst: false }).map((r) => r.person.id)).toEqual(["d", "b", "a", "c", "e"]);
  });

  it("keeps a search's relevance order but still says what's in common", () => {
    const people = [{ id: "a" }, { id: "b", expertiseAreas: ["MENTAL_HEALTH"] }];
    const ranked = rankForViewer(viewer, people, { keepOrder: true });
    expect(ranked.map((r) => r.person.id)).toEqual(["a", "b"]);
    expect(ranked[1].common.expertiseAreas).toEqual(["MENTAL_HEALTH"]);
  });

  it("knows when a viewer has said nothing about their focus", () => {
    expect(hasFocus(viewer)).toBe(true);
    expect(hasFocus(focusOf({ communityMemberships: [region("oce")] }))).toBe(false);
  });
});
