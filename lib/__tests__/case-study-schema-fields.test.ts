import { beforeAll, describe, expect, it } from "vitest";
import config from "@/payload.config";

type Collection = { slug: string; fields: unknown[] };

// Looks inside the form's unnamed tabs and rows too: they store nothing of their own (2026-11-20).
const inside = (f: { type?: string; fields?: unknown[]; tabs?: Array<{ name?: string; fields: unknown[] }> }) =>
  f.type === "tabs" ? (f.tabs ?? []).flatMap((t) => (t.name ? [] : t.fields)) : f.type === "row" || f.type === "collapsible" ? (f.fields ?? []) : [];
const field = (fields: unknown[], name: string): Record<string, unknown> | undefined => {
  for (const f of fields as Array<{ name?: string; type?: string }>) {
    if (f.name === name) return f as Record<string, unknown>;
    const hit = field(inside(f), name);
    if (hit) return hit;
  }
  return undefined;
};

describe("case study fields", () => {
  let caseStudies: Collection;
  let drafts: Collection;

  beforeAll(async () => {
    const resolved = await config;
    caseStudies = resolved.collections.find((c) => c.slug === "caseStudies")!;
    drafts = resolved.collections.find((c) => c.slug === "caseStudyDrafts")!;
  });

  it("no longer requires the old topic", () => {
    expect(field(caseStudies.fields, "topic")?.required).toBeFalsy();
  });

  it("records the language the story was written in", () => {
    const original = field(caseStudies.fields, "originalLanguage");
    expect(original?.defaultValue).toBe("en");
    expect((original?.options as Array<{ value: string }>).map((o) => o.value)).toEqual(["en", "es", "fr", "ar"]);
  });

  it("does not require a story body in every language", () => {
    expect(field(caseStudies.fields, "content")?.required).toBeFalsy();
  });

  it("keeps the place on drafts", () => {
    for (const name of ["locationDisplayText", "locationPrecision", "locationCountryCode"]) {
      expect(field(drafts.fields, name)).toBeDefined();
    }
  });
});
