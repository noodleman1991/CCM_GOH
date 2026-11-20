import { beforeEach, describe, expect, it, vi } from "vitest";

vi.mock("server-only", () => ({}));
const query = vi.fn();
const queryPreviewable = vi.fn();
vi.mock("@/lib/content/internal/payload-source", () => ({
  query: (d: unknown) => query(d),
  queryPreviewable: (d: unknown) => queryPreviewable(d),
}));

import { findProject, findProjectPage, listProjects, projectPaths } from "@/lib/content/internal/payload/projects";

type Descriptor = { collection: string; where?: unknown; sort?: string };

const project = {
  id: "p1",
  slug: "fishers",
  name: { en: "Fishers' futures", fr: "Avenir des pêcheurs" },
  description: { en: "A project with fishers." },
  stage: "active",
  sections: [{ blockType: "textSection", id: "s1", body: { en: rich("Hello"), fr: rich("Bonjour") } }],
  leadOrganization: { id: "o1", name: { en: "Org" }, slug: "org" },
  partnerOrganizations: [],
};
function rich(text: string) {
  return { root: { type: "root", version: 1, children: [{ type: "paragraph", version: 1, children: [{ type: "text", version: 1, text, format: 0 }] }] } };
}
const pages = [
  { id: "a", slug: "method", title: { en: "Method" }, showInMenu: true },
  { id: "b", slug: "hidden", title: { en: "Hidden" }, showInMenu: false },
  { id: "c", slug: "data", title: { en: "The data" }, menuLabel: { en: "Data" }, showInMenu: true },
];

/** Answers by collection: the project, then its pages. */
function serve(projectDocs: unknown[], pageDocs: unknown[] = pages) {
  const answer = (d: Descriptor) => Promise.resolve({ docs: d.collection === "projects" ? projectDocs : pageDocs });
  query.mockImplementation(answer);
  queryPreviewable.mockImplementation(answer);
}

beforeEach(() => {
  query.mockReset();
  queryPreviewable.mockReset();
});

describe("project readers", () => {
  it("a page of an unpublished (or missing) project is not found", async () => {
    serve([]);
    expect(await findProjectPage("fishers", "method", "en")).toBeNull();
  });

  it("a page that isn't in the project is not found", async () => {
    serve([project], []);
    expect(await findProjectPage("fishers", "nope", "en")).toBeNull();
  });

  it("the menu starts with the project's own page, then its pages in order, leaving out hidden ones", async () => {
    serve([project]);
    const view = await findProject("fishers", "en");
    expect(view?.menu).toEqual([
      { slug: null, label: null }, // the page names it ("Overview", translated)
      { slug: "method", label: "Method" },
      { slug: "data", label: "Data" },
    ]);
    const pageRead = [...query.mock.calls, ...queryPreviewable.mock.calls].map(([d]) => d as Descriptor).find((d) => d.collection === "projectPages");
    expect(pageRead?.sort).toBe("_projectPages_pages_order");
  });

  it("reads the project in the page's language, falling back to English", async () => {
    serve([project]);
    const fr = await findProject("fishers", "fr");
    expect(fr?.name).toBe("Avenir des pêcheurs");
    expect(fr?.summary).toBe("A project with fishers.");
    expect(JSON.stringify(fr?.sections)).toContain("Bonjour");
    const ar = await findProject("fishers", "ar");
    expect(JSON.stringify(ar?.sections)).toContain("Hello");
  });

  it("a project page carries its project, for the menu and breadcrumbs", async () => {
    serve([project], [pages[0]]);
    const found = await findProjectPage("fishers", "method", "en");
    expect(found?.project.slug).toBe("fishers");
    expect(found?.page.title).toBe("Method");
  });

  it("lists published projects by name", async () => {
    serve([project]);
    const list = await listProjects("en");
    expect(list.map((p) => p.slug)).toEqual(["fishers"]);
    expect(query.mock.calls[0][0]).toMatchObject({ collection: "projects", sort: "name" });
  });

  it("gives every project's address and its pages' addresses, for the sitemap", async () => {
    query.mockImplementation((d: Descriptor) =>
      Promise.resolve({
        docs: d.collection === "projects" ? [{ id: "p1", slug: "fishers" }] : [{ slug: "method", project: "p1" }, { slug: "data", project: { id: "p1" } }],
      }),
    );
    expect(await projectPaths()).toEqual([{ slug: "fishers", pages: ["method", "data"] }]);
  });
});
