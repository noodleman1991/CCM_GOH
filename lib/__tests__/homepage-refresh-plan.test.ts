import { describe, expect, it } from "vitest";
import { COPY, planRefresh } from "../../scripts/homepage/refresh-plan";

type Row = Record<string, unknown>;
const feed = (kinds: string[], extra: Row = {}): Row => ({ blockType: "contentFeed", kinds, layout: "grid", ...extra });
const split = (href: string): Row => ({
  blockType: "splitRow",
  splitColumns: [{ blockType: "splitImage" }, { blockType: "splitContent", link: { href, title: { en: "x" } } }],
});

// Today's dev order (2026-11-20).
const TODAY: Row[] = [
  { blockType: "hero1", links: [{ id: "L1", href: "/research-and-action/all-outputs" }] },
  feed(["events"]),
  feed(["caseStudies", "newsPosts", "livedExperiences", "researchOutputs"]),
  split("/research-and-action/global-agenda"),
  split("/sign-up"),
  feed(["agendas"]),
  feed(["livedExperiences"], { layout: "carousel" }),
  { blockType: "submitStoryBanner" },
  { blockType: "regionMap" },
  { blockType: "communityCarousel" },
  split("/collaborate"),
  feed(["newsPosts"]),
  split("/about"),
  { blockType: "cta1" },
  { blockType: "logoCloud1" },
];

const signature = (s: Row) =>
  s.blockType === "contentFeed" ? `feed:${(s.kinds as string[]).join("+")}` :
  s.blockType === "splitRow" ? `split:${((s.splitColumns as Row[])[1].link as Row).href}` : String(s.blockType);

describe("planRefresh", () => {
  it("tells the new story: new → coming up → stories → communities → agenda → collaborate → news → about", () => {
    const plan = planRefresh(TODAY, { spotlight: true });
    expect(plan.sections.map(signature)).toEqual([
      "hero1",
      "feed:caseStudies+newsPosts+livedExperiences+researchOutputs",
      "feed:events",
      "feed:livedExperiences",
      "submitStoryBanner",
      "communityCarousel",
      "regionMap",
      "split:/research-and-action/global-agenda",
      "feed:agendas",
      "split:/collaborate",
      "feed:newsPosts",
      "cta1",
      "split:/about",
      "logoCloud1",
    ]);
    expect(plan.removed).toHaveLength(1);
    expect(plan.missing).toEqual([]);
  });

  it("puts new content in the spotlight only when asked", () => {
    expect(planRefresh(TODAY, { spotlight: true }).sections[1].layout).toBe("spotlight");
    expect(planRefresh(TODAY, { spotlight: false }).sections[1].layout).toBe("grid");
  });

  it("gives the hero the fixed name, a second button, and keeps the old button's row id", () => {
    const hero = planRefresh(TODAY, { spotlight: true }).sections[0];
    expect(hero.title).toEqual(COPY.hero.title);
    expect((hero.title as Record<string, string>).en).not.toMatch(/Connected Climate/);
    const links = hero.links as Row[];
    expect(links.map((l) => l.href)).toEqual(["/research-and-action/all-outputs", "/sign-up"]);
    expect(links[0].id).toBe("L1");
    expect(links[1].id).toBeUndefined();
  });

  it("writes every piece of copy in all four languages", () => {
    for (const group of Object.values(COPY)) {
      for (const text of Object.values(group)) {
        for (const l of ["en", "es", "fr", "ar"] as const) expect(text[l]?.trim().length, `${JSON.stringify(text).slice(0, 40)} ${l}`).toBeGreaterThan(0);
      }
    }
  });

  it("keeps sections an editor added, before the closing ones", () => {
    const plan = planRefresh([...TODAY.slice(0, 3), { blockType: "faqs" }, ...TODAY.slice(3)], { spotlight: false });
    const order = plan.sections.map(signature);
    expect(order.indexOf("faqs")).toBe(order.indexOf("cta1") - 1);
    expect(plan.kept).toEqual(["faqs"]);
  });

  it("puts the missing space back in the mental health definition, and only there", () => {
    const text = (t: string) => ({ en: { root: { children: [{ type: "paragraph", children: [{ type: "text", text: t }] }] } } });
    const withTypo = TODAY.map((s) => (s.blockType === "cta1" ? { ...s, body: text("terminologies.Mental health") } : s));
    const cta = planRefresh(withTypo, { spotlight: true }).sections.find((s) => s.blockType === "cta1")!;
    expect(JSON.stringify(cta.body)).toContain("terminologies. Mental health");
  });

  it("does not change the sections it was given", () => {
    const before = JSON.stringify(TODAY);
    planRefresh(TODAY, { spotlight: true });
    expect(JSON.stringify(TODAY)).toBe(before);
  });
});
