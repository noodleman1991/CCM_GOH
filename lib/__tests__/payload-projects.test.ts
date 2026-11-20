import { describe, expect, it, vi } from "vitest";
import type { CollectionConfig, Field } from "payload";

vi.mock("server-only", () => ({}));
import { Projects } from "@/payload/collections/projects";
import { ProjectPages, uniqueInProject } from "@/payload/collections/project-pages";
import { CaseStudies } from "@/payload/collections/case-studies";
import { ResearchOutputs } from "@/payload/collections/research-outputs";
import { NewsPosts } from "@/payload/collections/news-posts";
import { Events } from "@/payload/collections/events";
import { LivedExperiences } from "@/payload/collections/lived-experiences";
import { Agendas } from "@/payload/collections/agendas";
import { contentFeedSettings } from "@/lib/content/internal/payload/blocks";

type AnyField = Field & { name?: string; fields?: Field[]; tabs?: Array<{ fields: Field[] }> };

/** Every named field, looking inside tabs, rows and collapsibles (not inside arrays or blocks). */
function flatten(fields: Field[]): AnyField[] {
  const out: AnyField[] = [];
  for (const f of fields as AnyField[]) {
    if (f.type === "tabs") for (const tab of f.tabs ?? []) out.push(...flatten(tab.fields));
    else if ((f.type === "row" || f.type === "collapsible") && f.fields) out.push(...flatten(f.fields));
    else out.push(f);
  }
  return out;
}
const field = (c: CollectionConfig, name: string) => flatten(c.fields).find((f) => f.name === name) as Record<string, unknown> | undefined;

describe("a project is a page with pages", () => {
  it("has drafts, so editors can work before publishing", () => {
    expect(Projects.versions && typeof Projects.versions === "object" && Projects.versions.drafts).toBeTruthy();
  });

  it("has no field called `status` (it would collide with the draft state)", () => {
    expect(field(Projects, "status")).toBeUndefined();
    expect(field(Projects, "stage")).toMatchObject({ type: "select" });
  });

  it("lists its pages, in an order editors can drag", () => {
    expect(field(Projects, "pages")).toMatchObject({ type: "join", collection: "projectPages", on: "project", orderable: true });
  });

  it("holds sections, like any site page", () => {
    expect(field(Projects, "sections")).toMatchObject({ type: "blocks" });
    expect(field(ProjectPages, "sections")).toMatchObject({ type: "blocks" });
  });

  it("each project page belongs to exactly one project", () => {
    expect(field(ProjectPages, "project")).toMatchObject({ type: "relationship", relationTo: "projects", required: true });
    expect(ProjectPages.versions && typeof ProjectPages.versions === "object" && ProjectPages.versions.drafts).toBeTruthy();
  });

  it("a page's address only has to be unique inside its own project", () => {
    expect(field(ProjectPages, "slug")?.unique).toBeFalsy();
  });
});

describe("uniqueInProject", () => {
  const args = (docs: unknown[]) => {
    const find = vi.fn().mockResolvedValue({ docs });
    return { find, opts: { data: { project: "p1" }, id: "me", req: { payload: { find } } } as never };
  };

  it("refuses an address another page of the same project uses", async () => {
    const { opts, find } = args([{ id: "other" }]);
    expect(await uniqueInProject("method", opts)).toBe("Another page in this project already uses this address.");
    const where = JSON.stringify(find.mock.calls[0][0].where);
    expect(where).toContain('"p1"');
    expect(where).toContain('"method"');
    expect(where).toContain('"me"');
  });

  it("accepts it otherwise", async () => {
    expect(await uniqueInProject("method", args([]).opts)).toBe(true);
  });
});

describe("hub content can say which project it is part of", () => {
  it.each([
    ["case studies", CaseStudies],
    ["research outputs", ResearchOutputs],
    ["news", NewsPosts],
    ["events", Events],
    ["lived experiences", LivedExperiences],
    ["agendas", Agendas],
  ])("%s", (_name, collection) => {
    expect(field(collection, "projects")).toMatchObject({ type: "relationship", relationTo: "projects", hasMany: true, label: "Part of project" });
  });
});

describe("a Content feed section's Project filter", () => {
  it("reaches the feed as plain ids", () => {
    const settings = contentFeedSettings({ filters: { projects: [{ id: "p1" }, "p2"] } }) as { filters: { projectIds?: string[] } };
    expect(settings.filters.projectIds).toEqual(["p1", "p2"]);
  });
  it("is left out when none is chosen", () => {
    expect((contentFeedSettings({ filters: {} }) as { filters: Record<string, unknown> }).filters).not.toHaveProperty("projectIds");
  });
});

