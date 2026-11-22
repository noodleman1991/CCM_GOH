import { describe, expect, it } from "vitest";
import { readingMinutes, tidyExcerpt } from "@/lib/reading/reading-time";

const block = (text: string, style = "normal") => ({ _type: "block", style, children: [{ _type: "span", text }] });

describe("readingMinutes", () => {
  it("counts the words of text blocks at an unhurried pace", () => {
    const words = Array.from({ length: 660 }, () => "word").join(" ");
    expect(readingMinutes([block(words)])).toBe(3);
  });
  it("says at least a minute for anything with words, and nothing for no text", () => {
    expect(readingMinutes([block("A short note.")])).toBe(1);
    expect(readingMinutes([{ _type: "image" }])).toBe(0);
    expect(readingMinutes(undefined)).toBe(0);
  });
});

describe("tidyExcerpt", () => {
  it("ends a summary cut mid-word on its last whole word", () => {
    expect(tidyExcerpt("Indonesia is facing some of the most pressing threats, including climate change, w")).toBe(
      "Indonesia is facing some of the most pressing threats, including climate change…"
    );
  });
  it("leaves a summary that ends properly alone", () => {
    expect(tidyExcerpt("A study of heat and sleep.")).toBe("A study of heat and sleep.");
    expect(tidyExcerpt("هل يؤثر الحر على النوم؟")).toBe("هل يؤثر الحر على النوم؟");
  });
});
