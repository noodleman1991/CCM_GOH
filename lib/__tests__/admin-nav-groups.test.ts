import { describe, expect, it } from "vitest";
import config from "@payload-config";

describe("admin menu groups", () => {
  it("uses the plain groups (Projects, Reports & reader and Pictures & files: 2026-11-20)", async () => {
    const c = await config;
    const groups = new Set([...c.collections, ...(c.globals ?? [])].map((x) => x.admin?.group).filter((g): g is string => typeof g === "string"));
    expect([...groups].sort()).toEqual(["Hub content", "People & organisations", "Pictures & files", "Projects", "Reports & reader", "Settings", "Site pages"]);
  });
});

describe("admin menu order", () => {
  it("lists groups and entries by how often editors need them", async () => {
    const c = await config;
    const staff = { user: { role: "team_editor" } };
    const hidden = (x: (typeof c.collections)[number]) => {
      const h = x.admin?.hidden as unknown;
      return typeof h === "function" ? Boolean((h as (a: typeof staff) => unknown)(staff)) : h === true;
    };
    const visible = c.collections.filter((x) => !hidden(x));
    const groups = [...new Set(visible.map((x) => x.admin?.group).filter((g): g is string => typeof g === "string"))];
    expect(groups).toEqual(["Site pages", "Projects", "Reports & reader", "Hub content", "People & organisations", "Pictures & files", "Settings"]);
    const pictures = visible.filter((x) => x.admin?.group === "Pictures & files").map((x) => x.slug);
    expect(pictures).toEqual(["media", "files"]);
    const projects = visible.filter((x) => x.admin?.group === "Projects").map((x) => x.slug);
    expect(projects).toEqual(["projects", "projectPages"]);
    const reader = visible.filter((x) => x.admin?.group === "Reports & reader").map((x) => x.slug);
    expect(reader).toEqual(["readerDocuments", "docsChapters"]);
    const hub = visible.filter((x) => x.admin?.group === "Hub content").map((x) => x.slug);
    expect(hub).toEqual(["newsPosts", "externalSources", "events", "caseStudies", "livedExperiences", "testimonials", "researchOutputs", "agendas"]);
    const site = visible.filter((x) => x.admin?.group === "Site pages").map((x) => x.slug);
    expect(site).toEqual(["pages", "regionalCommunities", "specialCommunities"]);
  });
  it("calls testimonials what they are: short quotes", async () => {
    const t = (await config).collections.find((x) => x.slug === "testimonials")!;
    expect(t.labels).toMatchObject({ singular: "Quote", plural: "Quotes" });
  });
});
