import { describe, expect, it } from "vitest";
import { stripLeadingTitleHeading } from "@/lib/portable-text-headings";

const h = (text: string, style = "h2") => ({ _type: "block", _key: text.slice(0, 6), style, children: [{ _type: "span", text }] });
const p = (text: string) => h(text, "normal");

describe("stripLeadingTitleHeading", () => {
  it("drops an opening heading that repeats the chapter title, invisible characters and all", () => {
    expect(stripLeadingTitleHeading([h("Executive Summary​"), p("Climate change…")], "Executive Summary")).toEqual([p("Climate change…")]);
    expect(stripLeadingTitleHeading([h("Image attribution​"), p("Photos by…")], "Image Attribution")).toEqual([p("Photos by…")]);
  });
  it("sees past a leading 'The', closing punctuation and empty lines before it", () => {
    expect(stripLeadingTitleHeading([p(""), h("The Global Research Agenda:"), p("Text")], "Global Research Agenda")).toEqual([p("Text")]);
  });
  it("keeps a first heading that says more than the title, and a first paragraph", () => {
    const body = [h("Background Context: Climate change, mental health"), p("Text")];
    expect(stripLeadingTitleHeading(body, "Background Context")).toBe(body);
    const prose = [p("Introduction"), p("Text")];
    expect(stripLeadingTitleHeading(prose, "Introduction")).toBe(prose);
  });
  it("keeps the body when the title is empty or the body has no text", () => {
    const body = [h("Foreword")];
    expect(stripLeadingTitleHeading(body, "")).toBe(body);
    expect(stripLeadingTitleHeading([], "Foreword")).toEqual([]);
  });
});
