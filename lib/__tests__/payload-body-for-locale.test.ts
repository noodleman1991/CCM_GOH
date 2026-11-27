/**
 * A translated article shows in the reader's language (2026-11-27): the news
 * and story readers used to take the English body always.
 */
import { describe, it, expect } from "vitest";
import { bodyFor } from "@/lib/content/internal/payload/rich-text";

const doc = (text: string) => ({
  root: { type: "root", version: 1, children: [{ type: "paragraph", version: 1, children: [{ type: "text", version: 1, text }] }] },
});
const empty = { root: { type: "root", version: 1, children: [{ type: "paragraph", version: 1, children: [] }] } };

describe("bodyFor", () => {
  const byLocale = { en: doc("Hello"), es: doc("Hola"), fr: null, ar: empty };

  it("takes the reader's language when it has words", () => {
    expect(bodyFor(byLocale, "es")).toEqual(doc("Hola"));
  });

  it("falls back to English when that language is missing or empty", () => {
    expect(bodyFor(byLocale, "fr")).toEqual(doc("Hello"));
    expect(bodyFor(byLocale, "ar")).toEqual(doc("Hello"));
  });

  it("is English with no language given, as before", () => {
    expect(bodyFor(byLocale, undefined)).toEqual(doc("Hello"));
  });

  it("takes any language that has words when English has none", () => {
    expect(bodyFor({ en: null, fr: doc("Bonjour") }, "ar")).toEqual(doc("Bonjour"));
  });

  it("is nothing for a field that was never filled in", () => {
    expect(bodyFor(null, "es")).toBeUndefined();
    expect(bodyFor({ en: null }, "es")).toBeNull();
  });
});
