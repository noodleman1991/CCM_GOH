// @vitest-environment jsdom
import { afterEach, describe, expect, it, vi } from "vitest";
import { cleanup, render, screen } from "@testing-library/react";

vi.mock("server-only", () => ({}));
vi.mock("next-intl/server", () => ({ getTranslations: async () => (key: string) => `std:${key}` }));
vi.mock("@/components/atlas/atlas-explorer", () => ({ AtlasExplorer: ({ lockedRegion }: { lockedRegion: string }) => <div data-testid="atlas">{lockedRegion}</div> }));
vi.mock("@/lib/maps/region-art", () => ({ getRegionArt: async () => ({}) }));
vi.mock("@/lib/maps/themes", () => ({ getThemeOptions: async () => [], getCommunityOptions: async () => [] }));
vi.mock("@/i18n/navigation", () => ({ Link: ({ href, children }: { href: string; children: React.ReactNode }) => <a href={href}>{children}</a> }));

import AtlasEmbedBlock from "@/components/blocks/maps/atlas-embed";
import { pageBlocks } from "@/lib/content/internal/payload/blocks";
import { atlasEmbed } from "@/payload/blocks";

afterEach(cleanup);

describe("Atlas section text", () => {
  it("offers an optional heading, intro and link text per language", () => {
    const fields = atlasEmbed.fields.filter((f): f is typeof f & { name: string; localized?: boolean; required?: boolean } => "name" in f);
    for (const name of ["heading", "intro", "linkLabel"]) {
      const f = fields.find((x) => x.name === name);
      expect(f?.localized).toBe(true);
      expect(f?.required).toBeFalsy();
    }
  });

  it("maps the editor's text, or nulls when empty", () => {
    const [own, plain] = pageBlocks([
      { id: "a", blockType: "atlasEmbed", region: "oce", heading: "Oceania on the map", intro: "Every story, pinned", linkLabel: "Open the map" },
      { id: "b", blockType: "atlasEmbed", region: "oce" },
    ]) as Array<Record<string, unknown>>;
    expect(own).toMatchObject({ _type: "atlas-embed", region: "oce", heading: "Oceania on the map", intro: "Every story, pinned", linkLabel: "Open the map" });
    expect(plain).toMatchObject({ heading: null, intro: null, linkLabel: null });
  });

  it("shows the editor's heading, intro and link text", async () => {
    render(<>{await AtlasEmbedBlock({ region: "oce", heading: "Oceania on the map", intro: "Every story, pinned", linkLabel: "Open the map" })}</>);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("Oceania on the map");
    expect(screen.getByText("Every story, pinned")).toBeTruthy();
    expect(screen.getByRole("link").textContent).toContain("Open the map");
    expect(screen.getByRole("link").getAttribute("href")).toBe("/atlas?region=oce");
  });

  it("falls back to the standard words when the editor leaves them empty", async () => {
    render(<>{await AtlasEmbedBlock({ region: "oce" })}</>);
    expect(screen.getByRole("heading", { level: 2 }).textContent).toBe("std:embedTitle");
    expect(screen.getByRole("link").textContent).toContain("std:openFullAtlas");
  });
});
