import { describe, expect, it } from "vitest";
import { REGION_CODES } from "@/lib/maps/region-codes";
import { PLACE_ART_ASPECT, placeArtFrame, placeArtSvg, placeLines } from "../place-art";
import { caseStudyMapSrc } from "../case-study-map";
import geometry from "@/components/maps/region-geometry-soft.json";

const inSea = (b: { x: number; y: number; w: number; h: number }) =>
  b.x >= -90 && b.y >= -90 && b.x + b.w <= 1050.01 && b.y + b.h <= 590.01;

describe("placeArtFrame", () => {
  it("centres on the place, 16:9, inside the drawn sea", () => {
    const b = placeArtFrame("csa", { x: 650, y: 200 });
    expect(b.w / b.h).toBeCloseTo(PLACE_ART_ASPECT, 5);
    expect(b.x + b.w / 2).toBeCloseTo(650, 5);
    expect(inSea(b)).toBe(true);
  });

  it("slides back inside the sea for a place at the world's edge", () => {
    const b = placeArtFrame("oce", { x: 955, y: 380 });
    expect(inSea(b)).toBe(true);
    expect(955).toBeLessThanOrEqual(b.x + b.w);
  });

  it("frames a whole region when there is no place", () => {
    for (const code of REGION_CODES) {
      const b = placeArtFrame(code, null);
      const [x0, y0, x1, y1] = geometry.regions[code].focus;
      expect(b.w / b.h, code).toBeCloseTo(PLACE_ART_ASPECT, 5);
      expect(inSea(b), code).toBe(true);
      // Every region fits except Europe & North America, which spans the world.
      if (code !== "enam") expect(b.x <= x0 && b.y <= y0 && b.x + b.w >= x1 && b.y + b.h >= y1, code).toBe(true);
    }
  });
});

describe("placeArtSvg", () => {
  it("draws the region on its puddle and a pin only when there is a place", () => {
    const withPin = placeArtSvg({ region: "csa", point: { x: 700, y: 180 } });
    expect(withPin).toContain(geometry.regions.csa.puddle);
    expect(withPin).toContain("<circle");
    expect(placeArtSvg({ region: "csa", point: null })).not.toContain("<circle");
    expect(placeArtSvg({ region: null, point: null })).toContain('viewBox="0 ');
  });
});

describe("placeLines", () => {
  it("keeps a short place on one line", () => {
    expect(placeLines("Ebor, New South Wales")).toEqual(["Ebor, New South Wales"]);
  });
  it("breaks a long place at the comma nearest the middle", () => {
    expect(placeLines("Tala Upazila, Shatkhira, Khulna, Bangladesh")).toEqual([
      "Tala Upazila, Shatkhira,",
      "Khulna, Bangladesh",
    ]);
  });
});

describe("caseStudyMapSrc", () => {
  it("points at the study's picture route", () => {
    expect(caseStudyMapSrc("fr", "a b")).toBe("/fr/research-and-action/case-studies/a%20b/map.png");
  });
});

describe("slugText", () => {
  it("reads both slug shapes", async () => {
    const { slugText } = await import("../case-study-map");
    expect(slugText("abc")).toBe("abc");
    expect(slugText({ current: "abc" })).toBe("abc");
    expect(slugText(null)).toBeNull();
    expect(slugText({})).toBeNull();
  });
});
