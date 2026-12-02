import { describe, it, expect } from "vitest";
import { REGION_CODES } from "../region-codes";
import { regionArtViewBox, regionCrop, regionCropViewBox, regionStripViewBox } from "../region-crop";
import geometry from "@/components/maps/region-geometry-soft.json";

const WORLD = { x: 0, y: 0, w: 960, h: 500 };
const MIN_ASPECT = 16 / 10;

describe("regionCrop", () => {
  it("returns a box for every canonical region code", () => {
    for (const code of REGION_CODES) {
      expect(regionCrop(code), code).not.toBeNull();
    }
  });

  it("every box lies inside world bounds", () => {
    for (const code of REGION_CODES) {
      const b = regionCrop(code)!;
      expect(b.x, code).toBeGreaterThanOrEqual(WORLD.x);
      expect(b.y, code).toBeGreaterThanOrEqual(WORLD.y);
      expect(b.x + b.w, code).toBeLessThanOrEqual(WORLD.x + WORLD.w);
      expect(b.y + b.h, code).toBeLessThanOrEqual(WORLD.y + WORLD.h);
      expect(b.w, code).toBeGreaterThan(0);
      expect(b.h, code).toBeGreaterThan(0);
    }
  });

  it("every box meets the minimum 16:10 aspect ratio (within clamp tolerance)", () => {
    for (const code of REGION_CODES) {
      const b = regionCrop(code)!;
      // Clamping to world bounds may trim a widened box; allow 1% tolerance.
      expect(b.w / b.h, code).toBeGreaterThanOrEqual(MIN_ASPECT * 0.99);
    }
  });

  it("box contains the region's framing box", () => {
    for (const code of REGION_CODES) {
      const [x0, y0, x1, y1] = geometry.regions[code].focus;
      const b = regionCrop(code)!;
      expect(x0, code).toBeGreaterThanOrEqual(b.x);
      expect(x1, code).toBeLessThanOrEqual(b.x + b.w);
      expect(y0, code).toBeGreaterThanOrEqual(b.y);
      expect(y1, code).toBeLessThanOrEqual(b.y + b.h);
    }
  });

  it("islands across the date line don't stretch Oceania's box over the world", () => {
    expect(regionCrop("oce")!.w).toBeLessThan(480);
  });

  it("unknown code returns null", () => {
    expect(regionCrop("atlantis")).toBeNull();
    expect(regionCropViewBox("atlantis")).toBeNull();
  });

  it("viewBox string matches the box", () => {
    const b = regionCrop("ssa")!;
    expect(regionCropViewBox("ssa")).toBe(
      `${b.x} ${b.y} ${b.w} ${b.h}`
    );
  });

  it("a region's picture is 16:10, holds its whole framing box and stays on the drawn sea", () => {
    for (const code of REGION_CODES) {
      const [x, y, w, h] = regionArtViewBox(code)!.split(" ").map(Number);
      const [x0, y0, x1, y1] = geometry.regions[code].focus;
      expect(w / h, code).toBeCloseTo(1.6, 1);
      expect(x <= x0 && y <= y0 && x + w >= x1 && y + h >= y1, code).toBe(true);
      expect(x >= -90 && y >= -90 && x + w <= 1051 && y + h <= 591, code).toBe(true);
    }
    expect(regionArtViewBox("atlantis")).toBeNull();
  });
});

describe("regionStripViewBox", () => {
  it("frames the whole region, no taller than its picture", () => {
    for (const code of REGION_CODES) {
      const [x, y, w, h] = regionStripViewBox(code)!.split(" ").map(Number);
      const [x0, y0, x1, y1] = geometry.regions[code].focus;
      expect(x <= x0 && y <= y0 && x + w >= x1 && y + h >= y1, code).toBe(true);
      expect(h, code).toBeLessThanOrEqual(Number(regionArtViewBox(code)!.split(" ")[3]));
    }
    expect(regionStripViewBox("atlantis")).toBeNull();
  });
});
