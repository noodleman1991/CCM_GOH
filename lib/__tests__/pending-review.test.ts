import { describe, expect, it } from "vitest";
import { REVIEW_OVERDUE_DAYS, reviewRows, reviewSummary } from "@/payload/components/pending-review";

const DAY = 86_400_000;
const NOW = Date.parse("2026-11-24T12:00:00.000Z");
const sentDaysAgo = (days: number) => new Date(NOW - days * DAY).toISOString();

describe("the admin home's \"Waiting for review\" panel (2026-11-24)", () => {
  it("says how long each submission has waited, and flags a week or more", () => {
    expect(REVIEW_OVERDUE_DAYS).toBe(7);
    const rows = reviewRows(
      [
        { id: "a", title: "Nine days", createdAt: sentDaysAgo(9) },
        { id: "b", title: "Six days", createdAt: sentDaysAgo(6) },
        { id: "c", title: "A week", createdAt: sentDaysAgo(7) },
      ],
      "researchOutputs",
      NOW,
    );
    expect(rows.map((r) => [r.label, r.waitingDays, r.overdue])).toEqual([
      ["Nine days", 9, true],
      ["Six days", 6, false],
      ["A week", 7, true],
    ]);
    expect(rows[0]).toMatchObject({ kind: "Research output", href: "/admin/collections/researchOutputs/a", sentAt: sentDaysAgo(9) });
  });

  it("names a submission in whatever language it was sent in", () => {
    const rows = reviewRows(
      [
        { id: "a", title: { en: "", ar: "قصة" }, createdAt: sentDaysAgo(1) },
        { id: "b", title: "Heat and sleep", createdAt: sentDaysAgo(1) },
        { id: "c", createdAt: sentDaysAgo(1) },
        { id: "d", title: { en: "Floods", es: "Inundaciones" }, createdAt: sentDaysAgo(1) },
      ],
      "caseStudies",
      NOW,
    );
    expect(rows.map((r) => r.label)).toEqual(["قصة", "Heat and sleep", "Untitled submission", "Floods"]);
  });

  it("totals what is waiting and what was sent back, per type", () => {
    const summary = reviewSummary(
      [
        { collection: "caseStudies", pending: 2, revision: 1, rows: [] },
        { collection: "events", pending: 0, revision: 2, rows: [] },
      ],
      5,
    );
    expect(summary).toMatchObject({ total: 2, sentBack: 3 });
    expect(summary.byType).toEqual([
      { collection: "caseStudies", text: "2 case studies", count: 2, href: "/admin/collections/caseStudies?where[moderationStatus][equals]=pending" },
      { collection: "events", text: "0 events", count: 0, href: null },
    ]);
    const one = reviewSummary([{ collection: "researchOutputs", pending: 1, revision: 0, rows: [] }], 5);
    expect(one.byType[0].text).toBe("1 research output");
  });

  it("lists the longest-waiting first, across types", () => {
    const summary = reviewSummary(
      [
        { collection: "caseStudies", pending: 2, revision: 0, rows: reviewRows([{ id: "new", title: "Newest", createdAt: sentDaysAgo(1) }, { id: "old", title: "Oldest", createdAt: sentDaysAgo(12) }], "caseStudies", NOW) },
        { collection: "events", pending: 1, revision: 0, rows: reviewRows([{ id: "mid", title: "Middle", createdAt: sentDaysAgo(5) }], "events", NOW) },
      ],
      2,
    );
    expect(summary.rows.map((r) => r.label)).toEqual(["Oldest", "Middle"]);
  });
});
