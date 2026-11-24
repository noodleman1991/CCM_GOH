import { describe, expect, it } from "vitest";
import { COMMUNITIES_INDEX, LOCALES, REGION_COPY, REGION_NAMES, REGION_SHARED, planRegion, specialCommunities, untranslated } from "../../scripts/communities/refresh-plan";
import { CHAPTER_KINDS } from "@/lib/content/chapters";
import { FEED_LAYOUTS, FEED_SORTS } from "@/lib/content/feeds/types";
import { HEADER_ACCENTS } from "@/payload/blocks/community-header";
import { RC_SLUG_TO_REGION } from "@/lib/maps/region-codes";

type Row = Record<string, unknown>;
const feed = (kind: string, extra: Row = {}): Row => ({ blockType: "contentFeed", kinds: [kind], layout: "grid", heading: { en: "old" }, chapter: { kind: "x" }, ...extra });

// Every regional community's dev order (2026-11-20).
const TODAY: Row[] = [
  { blockType: "communityHeader", chapter: { kind: "overview" } },
  { blockType: "atlasEmbed", region: "oce", showBreakdown: true },
  feed("agendas"),
  feed("caseStudies"),
  feed("newsPosts"),
  feed("events", { filters: { regions: [], featuredOnly: false, upcomingOnly: false } }),
  feed("livedExperiences", { layout: "carousel" }),
  { blockType: "communityMembers" },
  { blockType: "logoCloud1" },
];
const role = (s: Row) => (s.blockType === "contentFeed" ? `feed:${(s.kinds as string[])[0]}` : String(s.blockType));

describe("regional community refresh", () => {
  it("covers exactly the seven regions", () => {
    expect(Object.keys(REGION_COPY).sort()).toEqual(Object.keys(RC_SLUG_TO_REGION).sort());
  });

  it("puts people first, then the work, then the map", () => {
    const { sections, changed } = planRegion("oceania", TODAY);
    expect(changed).toBe(true);
    expect(sections.map(role)).toEqual([
      "communityHeader",
      "feed:livedExperiences",
      "feed:caseStudies",
      "feed:agendas",
      "feed:events",
      "atlasEmbed",
      "feed:newsPosts",
      "communityMembers",
      "logoCloud1",
    ]);
  });

  it("keeps what editors set: chapters, filters, the map's own settings, and sections it doesn't know", () => {
    const extra = { blockType: "faqs", faqs: [] };
    const { sections } = planRegion("oceania", [...TODAY.slice(0, 7), extra, ...TODAY.slice(7)]);
    expect(sections.find((s) => s.blockType === "faqs")).toBe(extra);
    expect(sections.map(role).slice(-3)).toEqual(["faqs", "communityMembers", "logoCloud1"]);
    expect(sections.find((s) => s.blockType === "atlasEmbed")).toEqual(TODAY[1]);
    const cases = sections.find((s) => role(s) === "feed:caseStudies")!;
    expect(cases.chapter).toEqual({ kind: "x" });
    const events = sections.find((s) => role(s) === "feed:events")!;
    expect(events.filters).toEqual({ regions: [], featuredOnly: false, upcomingOnly: true });
    expect(events.emptyTitle).toBe(REGION_SHARED.emptyEventsTitle);
  });

  it("writes each region's own words, in every language", () => {
    const { sections } = planRegion("sub-saharan-africa", TODAY);
    expect(sections[0].intro).toBe(REGION_COPY["sub-saharan-africa"].intro);
    expect(sections.find((s) => role(s) === "feed:caseStudies")!.heading).toBe(REGION_COPY["sub-saharan-africa"].cases);
  });

  it("keeps every tagline within the 110 characters a community card shows", () => {
    for (const c of Object.values(REGION_COPY)) for (const l of LOCALES) expect(c.tagline[l].length, c.tagline[l]).toBeLessThanOrEqual(110);
  });

  it("leaves an unknown community alone", () => {
    expect(planRegion("atlantis", TODAY)).toEqual({ sections: TODAY, changed: false });
  });

  it("has no missing translation", () => {
    const maps = [...Object.values(REGION_COPY).flatMap((c) => Object.values(c)), ...Object.values(REGION_SHARED)];
    for (const m of maps) for (const l of LOCALES) expect((m as Record<string, string>)[l]?.trim(), JSON.stringify(m)).toBeTruthy();
  });
});

describe("special communities", () => {
  const tags = { youth: "tag-youth", "indigenous-communities": "tag-indigenous-communities", farmers: "tag-farmers", "fisher-people": "tag-fisher-people" };
  const plans = specialCommunities({ tags });

  it("are the three communities of shared experience", () => {
    expect(plans.map((p) => p.slug)).toEqual(["indigenous", "youth", "small-farmers-and-fishers"]);
    expect(plans.map((p) => p.audiences)).toEqual([["tag-indigenous-communities"], ["tag-youth"], ["tag-farmers", "tag-fisher-people"]]);
  });

  it("each opens with its own header: own picture, own colour, no two alike", () => {
    const headers = plans.map((p) => p.sections("en")[0]);
    expect(headers.every((h) => h.blockType === "communityHeader")).toBe(true);
    expect(new Set(headers.map((h) => h.accent)).size).toBe(3);
    for (const h of headers) expect(HEADER_ACCENTS.map((a) => a.value)).toContain(h.accent);
    for (const [i, h] of headers.entries()) expect((h.image as Row).asset).toBe(plans[i].image);
  });

  it("never pins the Indigenous page to a map", () => {
    const types = plans[0].sections("en").map((s) => s.blockType);
    expect(types).not.toContain("atlasEmbed");
    expect(types).not.toContain("regionMap");
  });

  it("has the same shape in every language, and text in each", () => {
    for (const p of plans) {
      const en = p.sections("en");
      for (const l of LOCALES) {
        const s = p.sections(l);
        expect(s.map((x) => x.blockType)).toEqual(en.map((x) => x.blockType));
        expect(JSON.stringify(s)).not.toMatch(/"(title|heading|intro|subtitle|ctaLabel|tagLine|text|label)":(""|undefined)/);
        expect(p.name[l]).toBeTruthy();
        expect(p.tagline[l]).toBeTruthy();
        expect(p.tagline[l].length).toBeLessThanOrEqual(160);
      }
    }
  });

  it("only uses values the CMS accepts", () => {
    for (const p of plans) {
      for (const s of p.sections("ar")) {
        const kind = (s.chapter as Row).kind as string;
        expect(["none", ...CHAPTER_KINDS]).toContain(kind);
        if (kind === "custom") expect((s.chapter as Row).label).toBeTruthy();
        if (s.blockType === "contentFeed") {
          expect(FEED_LAYOUTS).toContain(s.layout);
          expect(FEED_SORTS).toContain(s.sort);
          expect(s.count).toBeGreaterThanOrEqual(1);
          expect(s.count).toBeLessThanOrEqual(24);
          if (s.fill === "picksOnly") expect((s.picks as unknown[]).length).toBeGreaterThan(0);
        }
        if (Array.isArray(s.links)) expect(s.links.length).toBeLessThanOrEqual(2);
        if (s.blockType === "cta1") expect((s.background as Row).type).toBe("ccm-palette");
      }
    }
  });

  it("header buttons that jump to a chapter point at one the page has", () => {
    const anchors: Record<string, string> = { overview: "#overview", agendas: "#agendas", caseStudies: "#case-studies", events: "#events" };
    for (const p of plans) {
      const s = p.sections("en");
      const have = new Set(s.map((x) => anchors[(x.chapter as Row).kind as string]).filter(Boolean));
      for (const link of (s[0].links as Array<{ href: string }>) ?? []) if (link.href.startsWith("#")) expect(have).toContain(link.href);
    }
  });
});

describe("the opening of /communities", () => {
  it("lives at the address the index page reads", () => {
    expect(COMMUNITIES_INDEX.slug).toBe("communities");
  });

  it("opens with a hero, then the regional and shared community cards, in every language", () => {
    for (const l of LOCALES) {
      const [hero, ...rest] = COMMUNITIES_INDEX.sections(l);
      expect(rest.map((s) => [s.blockType, s.group])).toEqual([
        ["communityDirectory", "regional"],
        ["communityDirectory", "shared"],
      ]);
      for (const s of rest) {
        expect(typeof s.heading === "string" && s.heading.length > 0).toBe(true);
        expect(typeof s.intro === "string" && s.intro.length > 0).toBe(true);
      }
      expect(hero.blockType).toBe("hero1");
      expect(typeof hero.title === "string" && hero.title.length > 0).toBe(true);
      expect(hero.body).toBeTruthy();
      expect((hero.links as Array<{ title: string; href: string }>).map((x) => x.href)).toEqual(["/collaborate?tab=people", "/atlas"]);
      for (const link of hero.links as Array<{ title: string }>) expect(link.title.length).toBeGreaterThan(0);
    }
  });

  it("has a page title, search title and description in every language", () => {
    for (const l of LOCALES) {
      expect(COMMUNITIES_INDEX.title[l]).toBeTruthy();
      expect(COMMUNITIES_INDEX.metaTitle[l]).toBeTruthy();
      expect(COMMUNITIES_INDEX.metaDescription[l].length).toBeLessThanOrEqual(220);
    }
  });
});

describe("regional community names", () => {
  it("covers exactly the seven regional communities", () => {
    expect(Object.keys(REGION_NAMES).sort()).toEqual(Object.keys(RC_SLUG_TO_REGION).sort());
    expect(Object.keys(REGION_NAMES).sort()).toEqual(Object.keys(REGION_COPY).sort());
  });

  it("has a distinct name in Spanish, French and Arabic for each", () => {
    for (const l of ["es", "fr", "ar"] as const) {
      const names = Object.values(REGION_NAMES).map((n) => n[l]);
      expect(new Set(names).size).toBe(7);
      for (const name of names) expect(name.trim().length).toBeGreaterThan(0);
    }
    for (const n of Object.values(REGION_NAMES)) {
      expect(n.es).toMatch(/^Comunidad Regional de /);
      expect(n.fr).toMatch(/^Communauté régionale d/);
      expect(n.ar).toMatch(/^المجتمع الإقليمي ل/);
    }
  });

  it("only replaces a name that is missing or the English copied over", () => {
    expect(untranslated(null, "Oceania Regional Community")).toBe(true);
    expect(untranslated("  ", "Oceania Regional Community")).toBe(true);
    expect(untranslated("Oceania Regional Community", "Oceania Regional Community")).toBe(true);
    expect(untranslated("Communauté d'Océanie", "Oceania Regional Community")).toBe(false);
  });
});
