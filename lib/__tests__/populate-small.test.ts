import { describe, expect, it } from "vitest";
import { Projects } from "@/payload/collections/projects";
import { ReaderDocuments } from "@/payload/collections/reader-documents";
import { report } from "@/payload/blocks/report";

/**
 * Pages are cached whole, and a cache entry must stay under 2 MB: a page that
 * mentions a project or a reader document carries only what it shows, never
 * the project's sections or the document's chapters (review fix 2026-11-21).
 */
describe("what a mention of a project or reader document carries", () => {
  it("a project: its name, address and whether it's published", () => {
    expect(Projects.defaultPopulate).toEqual({ name: true, slug: true, _status: true });
  });

  it("a reader document: its title, address and whether it's published", () => {
    expect(ReaderDocuments.defaultPopulate).toEqual({ title: true, slug: true, _status: true });
  });

  it("the Report section: just which report — the page reads it when it renders", () => {
    const item = report.fields.find((f) => "name" in f && f.name === "item") as { maxDepth?: number };
    expect(item.maxDepth).toBe(0);
  });
});

describe("a reader document's preview", () => {
  const url = ReaderDocuments.admin!.livePreview!.url as (a: unknown) => string;
  it("opens the Global Agenda's record at /reader, its one address (review fix 2026-11-21)", () => {
    expect(decodeURIComponent(url({ data: { slug: "global-agenda" }, locale: { code: "en" } }))).toMatch(/path=\/en\/reader$/);
  });
  it("opens any other document at /reader/<address>", () => {
    expect(decodeURIComponent(url({ data: { slug: "coastal-report" }, locale: { code: "en" } }))).toContain("path=/en/reader/coastal-report");
  });
});
