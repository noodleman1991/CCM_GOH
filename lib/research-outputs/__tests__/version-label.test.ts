import { describe, expect, it } from "vitest";
import { languageName, versionLabel } from "@/lib/research-outputs/version-label";

const KINDS: Record<string, string> = { full: "Full report", summary: "Summary" };
const kindName = (k: string) => KINDS[k] ?? null;

describe("versionLabel", () => {
  it("names the kind and the language in words, not the stored codes", () => {
    expect(versionLabel({ kind: "full", lang: "en" }, kindName, "en")).toBe("Full report · English");
    expect(versionLabel({ kind: "summary", lang: "fr" }, kindName, "en")).toBe("Summary · French");
  });
  it("keeps the editor's own label", () => {
    expect(versionLabel({ kind: "full", lang: "en", label: " Executive summary " }, kindName, "en")).toBe("Executive summary");
  });
  it("shows an unknown kind as stored, capitalised, and copes with missing parts", () => {
    expect(versionLabel({ kind: "annex", lang: null }, kindName, "en")).toBe("Annex");
    expect(versionLabel({ kind: null, lang: "es" }, kindName, "en")).toBe("Spanish");
    expect(versionLabel({}, kindName, "en")).toBe("");
  });
});

describe("languageName", () => {
  it("names the language in the reader's language", () => {
    expect(languageName("en", "fr")).toBe("anglais");
    expect(languageName("en", "ar")).toBe("الإنجليزية");
  });
  it("falls back to the code for something that isn't a language tag", () => {
    expect(languageName("not a tag!", "en")).toBe("NOT A TAG!");
  });
});
