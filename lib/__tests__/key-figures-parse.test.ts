import { describe, expect, it } from "vitest";
import { formatFigure, parseFigure } from "@/lib/data/figures";

describe("parseFigure — a key figure as editors type it", () => {
  it("splits a percentage", () => expect(parseFigure("72%")).toMatchObject({ prefix: "", number: 72, decimals: 0, suffix: "%" }));
  it("splits currency with a unit word", () =>
    expect(parseFigure("$1.25bn")).toMatchObject({ prefix: "$", number: 1.25, decimals: 2, suffix: "bn" }));
  it("reads thousands separators", () => expect(parseFigure("1,204")).toMatchObject({ prefix: "", number: 1204, decimals: 0, suffix: "" }));
  it("keeps a figure that has no number as words", () =>
    expect(parseFigure("Most")).toMatchObject({ prefix: "", number: null, decimals: 0, suffix: "Most" }));
  it("keeps a leading word", () => expect(parseFigure("Over 300")).toMatchObject({ prefix: "Over ", number: 300, decimals: 0, suffix: "" }));
});

describe("figures as people type them (review fix 2026-11-21)", () => {
  it("leaves a year as a year", () => {
    expect(formatFigure(parseFigure("2030"), 2030, "en")).toBe("2030");
    expect(formatFigure(parseFigure("Since 2015"), 2015, "en")).toBe("Since 2015");
  });
  it("reads a decimal comma", () => expect(parseFigure("3,5%")).toMatchObject({ number: 3.5, decimals: 1, suffix: "%" }));
  it("still groups a long number", () => expect(formatFigure(parseFigure("12000"), 12000, "en")).toBe("12,000"));
});

describe("formatFigure — the number as it counts up", () => {
  it("formats in the reader's language with the same decimals", () => {
    expect(formatFigure(parseFigure("1,204"), 1204, "en")).toBe("1,204");
    expect(formatFigure(parseFigure("$1.25bn"), 0.5, "en")).toBe("$0.50bn");
    expect(formatFigure(parseFigure("72%"), 36, "en")).toBe("36%");
  });
  it("returns the words for a figure with no number", () => {
    expect(formatFigure(parseFigure("Most"), 0, "en")).toBe("Most");
  });
});
