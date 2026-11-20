import { describe, expect, it } from "vitest";
import { projectPagePath, safePreviewPath } from "@/lib/preview/safe-path";

describe("projectPagePath (live preview of a project page)", () => {
  it("builds the page's address from its project", () => {
    expect(projectPagePath({ slug: "method", project: { slug: "fishers" } }, "fr")).toBe("/fr/projects/fishers/method");
  });
  it("falls back to English for an unknown language", () => {
    expect(projectPagePath({ slug: "method", project: { slug: "fishers" } }, "xx")).toBe("/en/projects/fishers/method");
  });
  it("is null until both addresses exist (a page not saved yet, or a project id that wasn't looked up)", () => {
    expect(projectPagePath({ slug: "", project: { slug: "fishers" } }, "en")).toBeNull();
    expect(projectPagePath({ slug: "method", project: "p1" }, "en")).toBeNull();
    expect(projectPagePath(null, "en")).toBeNull();
  });
  it("only ever gives a path on this site", () => {
    const path = projectPagePath({ slug: "a", project: { slug: "b" } }, "en");
    expect(safePreviewPath(path)).toBe(path);
  });
});
