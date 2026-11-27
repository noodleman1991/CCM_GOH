import { describe, expect, it } from "vitest";
import { addDays, compareDue, daysUntil, dueState, formatDueDay, parseDueDay, toDueDay, todayIn } from "@/lib/collaboration/due";

describe("task due days", () => {
  it("reads a stored DATE (UTC midnight) as the same calendar day", () => {
    expect(toDueDay(new Date("2026-12-03T00:00:00.000Z"))).toBe("2026-12-03");
    expect(toDueDay("2026-12-03")).toBe("2026-12-03");
    expect(toDueDay("2026-12-03T00:00:00.000Z")).toBe("2026-12-03");
    expect(toDueDay(null)).toBeNull();
    expect(toDueDay("not a date")).toBeNull();
  });

  it("parses only real days", () => {
    expect(parseDueDay("2026-12-03")?.toISOString()).toBe("2026-12-03T00:00:00.000Z");
    expect(parseDueDay("2026-02-31")).toBeNull();
    expect(parseDueDay("3/12/2026")).toBeNull();
    expect(parseDueDay("")).toBeNull();
  });

  it("knows today in the viewer's own zone, not UTC", () => {
    // 23:30 UTC on the 2nd is already the 3rd in Nairobi and still the 2nd in Lima.
    const now = new Date("2026-12-02T23:30:00Z");
    expect(todayIn("Africa/Nairobi", now)).toBe("2026-12-03");
    expect(todayIn("America/Lima", now)).toBe("2026-12-02");
    expect(todayIn("Not/AZone", now)).toBe("2026-12-02");
  });

  it("names how close a day is", () => {
    const today = "2026-12-03";
    expect(dueState("2026-12-01", today)).toBe("overdue");
    expect(dueState("2026-12-03", today)).toBe("today");
    expect(dueState("2026-12-04", today)).toBe("tomorrow");
    expect(dueState("2026-12-09", today)).toBe("soon");
    expect(dueState("2026-12-10", today)).toBe("later");
    expect(dueState(null, today)).toBeNull();
    expect(daysUntil("2027-01-01", "2026-12-31")).toBe(1);
  });

  it("adds days across months and years", () => {
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
    expect(addDays("2026-12-03", 7)).toBe("2026-12-10");
  });

  it("formats the day itself, whatever the machine's zone", () => {
    expect(formatDueDay("2026-12-03", "en-GB")).toBe("3 Dec");
    expect(formatDueDay("2026-12-03", "en-GB", { weekday: true })).toBe("Thu 3 Dec");
  });

  it("sorts soonest first and undated last", () => {
    const days = [null, "2026-12-09", "2026-12-01", null, "2026-12-03"];
    expect([...days].sort(compareDue)).toEqual(["2026-12-01", "2026-12-03", "2026-12-09", null, null]);
  });
});
