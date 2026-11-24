// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

vi.mock("server-only", () => ({}));
const cards = vi.fn();
const special = vi.fn();
vi.mock("@/lib/content/communities", () => ({ getCommunityCards: (l: string) => cards(l) }));
vi.mock("@/lib/content/special-communities", () => ({ getSpecialCommunities: (l: string) => special(l) }));
vi.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => `menu:${key}` }));
vi.mock("@/lib/content/images", () => ({ imageUrl: () => "https://img.test/card.png" }));
vi.mock("next/image", () => ({ default: ({ src }: { src: string }) => <img src={src} alt="" /> }));
vi.mock("@/i18n/navigation", () => ({ Link: ({ href, children, className }: { href: string; children: React.ReactNode; className?: string }) => <a href={href} className={className}>{children}</a> }));

import CommunityDirectory from "@/components/blocks/community-directory";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { communityDirectory } from "@/payload/blocks";
import { PAGE_SECTIONS } from "@/payload/collections/pages";
import { HOMEPAGE_SECTIONS } from "@/payload/globals/homepage";

afterEach(() => {
  cleanup();
  cards.mockReset();
  special.mockReset();
});

describe("Community cards section", () => {
  it("is offered on pages only, not the homepage", () => {
    expect(PAGE_SECTIONS.map((b) => b.slug)).toContain("communityDirectory");
    expect(HOMEPAGE_SECTIONS.map((b) => b.slug)).not.toContain("communityDirectory");
    expect([communityDirectory.labels?.singular, communityDirectory.admin?.group]).toEqual(["Community cards", "Content"]);
  });

  it("maps a CMS row, defaulting to the regional communities", () => {
    const [shared, odd] = pageBlocks([
      { id: "a", blockType: "communityDirectory", group: "shared", heading: "Shared", intro: "Intro" },
      { id: "b", blockType: "communityDirectory", group: "elsewhere" },
    ]) as Array<Record<string, unknown>>;
    expect(shared).toMatchObject({ _type: "community-directory", group: "shared", heading: "Shared", intro: "Intro" });
    expect(odd).toMatchObject({ _type: "community-directory", group: "regional", heading: null, intro: null });
  });

  it("lists all seven regional communities with their CMS names and taglines", async () => {
    cards.mockResolvedValue([
      { slug: "oceania", name: "Communauté régionale d'Océanie", tagline: "Feux de brousse" },
      { slug: "sub-saharan-africa", name: null, tagline: null },
    ]);
    render(<>{await CommunityDirectory({ group: "regional", heading: "Régions", intro: "Une par région", locale: "fr" })}</>);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Régions");
    expect(screen.getByText("Une par région")).toBeTruthy();
    const links = screen.getAllByRole("link").map((a) => a.getAttribute("href"));
    expect(links).toHaveLength(7);
    expect(links).toContain("/communities/oceania");
    expect(screen.getByText("Communauté régionale d'Océanie")).toBeTruthy();
    expect(screen.getByText("Feux de brousse")).toBeTruthy();
    // No CMS name of its own: the menus' translated region name.
    expect(screen.getByText("menu:subSaharanAfrica")).toBeTruthy();
    expect(cards).toHaveBeenCalledWith("fr");
  });

  it("lists the communities of shared experience with their pictures", async () => {
    special.mockResolvedValue([
      { slug: "youth", name: "Youth", tagline: "A space shaped by young people", image: { asset: { url: "/y.png" } } },
      { slug: "indigenous", name: "Indigenous communities", tagline: null, image: null },
    ]);
    const { container } = render(<>{await CommunityDirectory({ group: "shared", locale: "en" })}</>);
    expect(screen.queryByRole("heading")).toBeNull();
    expect(screen.getAllByRole("link").map((a) => a.getAttribute("href"))).toEqual(["/communities/youth", "/communities/indigenous"]);
    // Decorative (alt=""): the name beside it says what the card is.
    expect(Array.from(container.querySelectorAll("img")).map((i) => i.getAttribute("src"))).toEqual(["https://img.test/card.png"]);
  });

  it("renders nothing when there are no communities to list", async () => {
    special.mockResolvedValue([]);
    expect(await CommunityDirectory({ group: "shared", heading: "Shared", locale: "en" })).toBeNull();
  });
});
