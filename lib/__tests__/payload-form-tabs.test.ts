import { describe, expect, it } from "vitest";
import { flattenTopLevelFields, type CollectionConfig, type Field } from "payload";
import { arrangeForm, formTabs } from "@/payload/fields/tabs";
import { Pages } from "@/payload/collections/pages";
import { NewsPosts } from "@/payload/collections/news-posts";
import { ResearchOutputs } from "@/payload/collections/research-outputs";
import { Events } from "@/payload/collections/events";
import { CaseStudies } from "@/payload/collections/case-studies";
import { LivedExperiences } from "@/payload/collections/lived-experiences";
import { Agendas } from "@/payload/collections/agendas";

/** What each form stored before its fields went into tabs (2026-11-20). Tabs must not move any of it. */
const STORED_BEFORE: Record<string, string[]> = {
  pages: ["id", "sanityUpdatedAt", "title", "slug", "parent", "blocks", "layoutPerLanguage", "sections", "sectionsByLanguage", "meta_title", "meta_description", "noindex", "ogImage", "orderRank"],
  newsPosts: ["id", "sanityUpdatedAt", "title", "subtitle", "slug", "excerpt", "content", "author", "publishedAt", "image", "organizations", "relatedCommunity", "region", "themes", "populations", "location", "place", "locationDetails", "tags", "projects", "sources", "featured", "meta_title", "meta_description", "noindex", "ogImage"],
  researchOutputs: ["id", "sanityUpdatedAt", "title", "slug", "excerpt", "outputType", "layout", "coverImage", "body", "versions", "region", "themes", "populations", "relatedCommunities", "organizations", "tags", "projects", "suggestedTags", "moderationStatus", "submittedBy", "reviewNotes", "place", "publishDate", "year", "featured", "totalDownloadCount", "migratedFromReport", "orderRank"],
  events: ["id", "title", "slug", "origin", "organiser", "organiserName", "description", "scope", "startAt", "endAt", "mode", "locationName", "place", "url", "coverImage", "body", "recordingUrl", "relatedCollaboration", "linkedProject", "relatedCommunity", "tags", "projects", "moderationStatus", "submittedBy", "reviewNotes", "notifiedStatus"],
  caseStudies: ["id", "sanityUpdatedAt", "title", "slug", "excerpt", "content", "image", "tags", "projects", "suggestedTags", "topic", "layout", "originalLanguage", "region", "themes", "populations", "submittedBy", "submittedAt", "authors", "studyPeriod", "locationText", "studyLocation", "locationDisplayText", "locationPrecision", "locationCountryCode", "studyAreas", "organizations", "relatedCommunity", "moderationStatus", "featured", "publishedAt", "reviewNotes", "reviewedBy", "reviewedAt", "notifiedStatus", "seoTitle", "seoDescription", "canonicalUrl"],
  livedExperiences: ["id", "sanityUpdatedAt", "format", "title", "slug", "description", "issue", "personContext", "body", "videoSource", "videoLink", "videoUrl", "videoFile", "thumbnail", "duration", "publishedAt", "author", "relatedCommunity", "region", "layout", "themes", "populations", "location", "place", "organizations", "tags", "projects", "suggestedTags", "featured", "moderationStatus", "submittedBy", "reviewNotes", "meta_title", "meta_description", "noindex", "ogImage"],
  agendas: ["id", "sanityUpdatedAt", "title", "slug", "subtitle", "description", "coverImage", "files", "agendaType", "publishDate", "year", "organizations", "regionalCommunities", "tags", "projects", "totalDownloadCount", "featured", "accessLevel", "orderRank"],
};

/** Fields added on purpose after the move into tabs. */
const ADDED_SINCE: Record<string, string[]> = {
  pages: ["lastEditedBy"], // who saved it last, for the admin home's drafts list (2026-11-27)
};

const FORMS: Record<string, CollectionConfig> = {
  pages: Pages,
  newsPosts: NewsPosts,
  researchOutputs: ResearchOutputs,
  events: Events,
  caseStudies: CaseStudies,
  livedExperiences: LivedExperiences,
  agendas: Agendas,
};
const MODERATED = ["researchOutputs", "events", "caseStudies", "livedExperiences"];
const entries = Object.entries(FORMS);

type AnyField = Field & { name?: string; admin?: { position?: string; hidden?: boolean; description?: unknown }; tabs?: Array<{ label?: unknown; name?: string; fields: Field[] }> };
const tabsOf = (c: CollectionConfig) => (c.fields as AnyField[]).find((f) => f.type === "tabs")?.tabs ?? [];
const top = (c: CollectionConfig, name: string) => (c.fields as AnyField[]).find((f) => f.name === name);

/** Every field an editor can see, however deep, with its help text. */
function visible(fields: Field[]): AnyField[] {
  return (fields as AnyField[]).flatMap((f) => {
    if (f.admin?.hidden) return [];
    const inner = f.type === "tabs" ? (f.tabs ?? []).flatMap((t) => visible(t.fields)) : "fields" in f && Array.isArray(f.fields) ? visible(f.fields as Field[]) : [];
    return [f, ...inner];
  });
}

describe("tabbed forms (2026-11-20)", () => {
  it.each(entries)("%s keeps every field it stores — tabs move no data", (slug, config) => {
    const stored = flattenTopLevelFields(config.fields as never).map((f) => (f as { name?: string }).name).filter(Boolean);
    expect([...stored].sort()).toEqual([...STORED_BEFORE[slug], ...(ADDED_SINCE[slug] ?? [])].sort());
  });

  it.each(entries)("%s opens on its main tab, in unnamed tabs", (slug, config) => {
    const tabs = tabsOf(config);
    expect(tabs[0]?.label).toBe(slug === "pages" ? "Page" : "Content");
    expect(tabs.every((t) => !("name" in t && t.name))).toBe(true);
  });

  it.each(entries)("%s has a Review tab only when it is reviewed", (slug, config) => {
    expect(tabsOf(config).some((t) => t.label === "Review")).toBe(MODERATED.includes(slug));
  });

  it.each(entries)("%s keeps its address, publish date and featured switch in the sidebar", (_slug, config) => {
    for (const name of ["slug", "featured", "publishedAt", "publishDate"]) {
      const field = (config.fields as AnyField[]).find((f) => f.name === name) ?? visible(config.fields).find((f) => f.name === name);
      if (field) expect({ name, position: field.admin?.position }).toEqual({ name, position: "sidebar" });
    }
  });

  it.each(entries)("%s shows its title above the tabs, on every tab", (_slug, config) => {
    expect(top(config, "title")?.admin?.position).toBeUndefined();
  });

  it.each(MODERATED.map((s) => [s, FORMS[s]] as const))("%s keeps the review buttons above the tabs", (_slug, config) => {
    expect(top(config, "moderationActions")).toBeDefined();
  });

  it.each(entries)("%s speaks to editors, not developers, in its help text", (_slug, config) => {
    const internal = /Sanity|GROQ|Payload|Clerk|Prisma|_status|\d+\/\d+ real|spec A\d|schema|backfill|LexoRank/;
    const said = visible(config.fields)
      .map((f) => ({ name: f.name, text: typeof f.admin?.description === "string" ? f.admin.description : "" }))
      .filter((d) => internal.test(d.text));
    expect(said).toEqual([]);
  });
});

describe("formTabs", () => {
  const text = (name: string): Field => ({ name, type: "text" });
  it("leaves out tabs with nothing in them", () => {
    const tabs = formTabs({ content: [text("a")], review: [text("b")] });
    expect(tabs.tabs.map((t) => t.label)).toEqual(["Content", "Review"]);
  });
  it("can call its first tab something else", () => {
    expect(formTabs({ content: [text("a")], contentLabel: "Page" }).tabs[0].label).toBe("Page");
  });
});

describe("arrangeForm", () => {
  const text = (name: string, hidden = false): Field => ({ name, type: "text", ...(hidden ? { admin: { hidden: true } } : {}) });
  it("places every field once: hidden ones first, then above the tabs, the tabs, then the sidebar", () => {
    const out = arrangeForm([text("id", true), text("title"), text("body"), text("slug")], { top: ["title"], content: ["body"], sidebar: ["slug"] }) as AnyField[];
    expect(out.map((f) => f.name ?? f.type)).toEqual(["id", "title", "tabs", "slug"]);
    expect(out[3].admin?.position).toBe("sidebar");
  });
  it("refuses a layout that forgets a field, so nothing silently disappears from the form", () => {
    expect(() => arrangeForm([text("title"), text("body")], { content: ["title"] })).toThrow(/body/);
  });
  it("refuses a layout that names a field twice or one that doesn't exist", () => {
    expect(() => arrangeForm([text("title")], { content: ["title"], sidebar: ["title"] })).toThrow(/title/);
    expect(() => arrangeForm([text("title")], { content: ["title", "nope"] })).toThrow(/nope/);
  });
});
