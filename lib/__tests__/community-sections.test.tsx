// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

vi.mock("server-only", () => ({}));
vi.mock("@/components/regions/region-hero", () => ({
  RegionHero: ({ slug, tagline, overrides }: { slug: string; tagline: string | null; overrides: { intro?: string | null } }) => (
    <div data-testid="hero">{[slug, overrides.intro ?? "", tagline ?? ""].join("|")}</div>
  ),
}));
type HeroProps = { kicker: string; title: string; intro: string | null; accent?: string | null; stats: Array<{ value: number }>; links: Array<{ href: string }> };
vi.mock("@/components/regions/community-hero", () => ({
  CommunityHero: (p: HeroProps) => (
    <div data-testid="special">{[p.kicker, p.title, p.intro ?? "", p.accent ?? "", p.stats.map((s) => s.value).join(","), p.links.map((l) => l.href).join(",")].join("|")}</div>
  ),
  heroLinks: (links: Array<{ title?: string; href?: string }> | null) => (links ?? []).flatMap((l) => (l.title && l.href ? [{ title: l.title, href: l.href }] : [])),
}));
vi.mock("@/lib/content/communities", () => ({ getCommunity: async () => ({ tagline: "Pacific words" }) }));
vi.mock("@/lib/content/special-communities", () => ({
  getSpecialCommunity: async (slug: string) => (slug === "youth" ? { name: "Youth", tagline: "Young tagline", audienceTagIds: ["tag-youth"] } : null),
  getAudienceCaseStudyCount: async () => 2,
}));
vi.mock("@clerk/nextjs/server", () => ({ auth: async () => ({ userId: null }) }));
vi.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => key }));
vi.mock("@/lib/content/images", () => ({ imageUrl: () => "https://img.test/x.png" }));
vi.mock("@/components/blocks/community/region-members-block", () => ({
  RegionMembersBlock: ({ slug, title }: { slug: string; title?: string | null }) => <div data-testid="members">{title ? `${slug}|${title}` : slug}</div>,
}));

import CommunityHeader from "@/components/blocks/community-header";
import CommunityMembers from "@/components/blocks/community-members";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { communityHeader, communityMembers } from "@/payload/blocks";

afterEach(cleanup);

describe("community sections", () => {
  it("are named and grouped", () => {
    expect([communityHeader.slug, communityHeader.labels?.singular, communityHeader.admin?.group]).toEqual(["communityHeader", "Community header", "Openings"]);
    expect([communityMembers.slug, communityMembers.labels?.singular, communityMembers.admin?.group]).toEqual(["communityMembers", "Community members", "Content"]);
  });

  it("map to their components' props", () => {
    const [h, m] = pageBlocks([
      { id: "h", blockType: "communityHeader", intro: "Hello" },
      { id: "m", blockType: "communityMembers", title: null },
    ])! as Array<Record<string, unknown>>;
    expect(h).toMatchObject({ _type: "community-header", intro: "Hello", kicker: null, title: null, accent: null, showNumbers: true, links: null });
    expect(m).toMatchObject({ _type: "community-members", title: null });
  });

  it("the header shows the region hero for the page's community, with the CMS intro and the tagline behind it", async () => {
    render(<>{await CommunityHeader({ communitySlug: "oceania", locale: "en", intro: "Welcome" })}</>);
    expect(screen.getByTestId("hero").textContent).toBe("oceania|Welcome|Pacific words");
  });

  it("a special community's header falls back to its name, tagline and the standard words", async () => {
    render(<>{await CommunityHeader({ communitySlug: "youth", locale: "en" })}</>);
    expect(screen.getByTestId("special").textContent).toBe("kicker|Youth|Young tagline||2|/sign-up");
  });

  it("a special community's header says what the CMS says, and can hide its numbers", async () => {
    render(
      <>
        {await CommunityHeader({
          communitySlug: "youth",
          locale: "en",
          kicker: "Youth community",
          title: "It can become action",
          intro: "Our space",
          accent: "aqua",
          links: [{ title: "Read the Declaration", href: "#agendas" }],
          showNumbers: false,
        })}
      </>,
    );
    expect(screen.getByTestId("special").textContent).toBe("Youth community|It can become action|Our space|aqua||#agendas");
  });

  it("renders nothing for a community that doesn't exist", async () => {
    expect(await CommunityHeader({ communitySlug: "atlantis", locale: "en" })).toBeNull();
  });

  it("renders nothing outside a community page", async () => {
    expect(await CommunityHeader({ locale: "en", intro: "x" })).toBeNull();
    expect(await CommunityMembers({ locale: "en" })).toBeNull();
  });

  it("members shows the community's members", async () => {
    render(<>{await CommunityMembers({ communitySlug: "oceania", locale: "en" })}</>);
    expect(screen.getByTestId("members").textContent).toBe("oceania");
  });

  it("members carries the section's own heading from the CMS", async () => {
    render(<>{await CommunityMembers({ communitySlug: "oceania", locale: "en", title: "The people behind this community" })}</>);
    expect(screen.getByTestId("members").textContent).toBe("oceania|The people behind this community");
  });
});
