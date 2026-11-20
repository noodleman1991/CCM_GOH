import { describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
vi.mock("@/lib/content/system", () => ({ getSitemapEntries: async () => [] }));
vi.mock("@/lib/content/projects", () => ({
  getProjectPaths: async () => [{ slug: "fishers", pages: ["method"] }],
}));

import sitemap from "@/app/sitemap";

describe("sitemap — projects (2026-11-20)", () => {
  it("lists the projects page, each project and each of its pages, in every language", async () => {
    const urls = (await sitemap()).map((e) => e.url);
    for (const locale of ["en", "es", "fr", "ar"]) {
      expect(urls.some((u) => u.endsWith(`/${locale}/projects`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/${locale}/projects/fishers`))).toBe(true);
      expect(urls.some((u) => u.endsWith(`/${locale}/projects/fishers/method`))).toBe(true);
    }
  });
});
