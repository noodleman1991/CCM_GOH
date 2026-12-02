import geometry from "@/components/maps/region-geometry-soft.json";

/** World coordinate space of the atlas artwork (region-geometry-soft.json). */
const WORLD = { x: 0, y: 0, w: 960, h: 500 };
/** Breathing room around the region's raw bbox, in viewBox units. */
const PAD = 40;
/** Breathing room in the bar picture — the puddle and a sliver of sea. */
const STRIP_PAD = 24;
/** Tall regions (ssa, lac) are WIDENED to this floor instead of producing a
 *  near-square embed — keeps map height consistent across all seven pages. */
const MIN_ASPECT = 16 / 10;

export type CropBox = { x: number; y: number; w: number; h: number };

const cache = new Map<string, CropBox | null>();

/** Crop box for a region: its framing box (`focus` — main landmasses plus the
 *  islands near them) + padding, widened to MIN_ASPECT (centered), clamped
 *  inside the world. Null for unknown codes — callers fall back to the
 *  full-world viewBox. */
export function regionCrop(code: string): CropBox | null {
  if (cache.has(code)) return cache.get(code)!;
  const focus = (geometry.regions as Record<string, { focus: number[] }>)[code]?.focus;
  let box: CropBox | null = null;
  if (focus) {
      let x0 = focus[0] - PAD;
      let y0 = focus[1] - PAD;
      let x1 = focus[2] + PAD;
      let y1 = focus[3] + PAD;
      // Widen (never shrink) to the minimum aspect, centered on the region.
      const h = y1 - y0;
      const minW = h * MIN_ASPECT;
      if (x1 - x0 < minW) {
        const grow = (minW - (x1 - x0)) / 2;
        x0 -= grow;
        x1 += grow;
      }
      // Clamp: shift back inside the world, then trim whatever still overflows.
      if (x0 < WORLD.x) { x1 += WORLD.x - x0; x0 = WORLD.x; }
      if (y0 < WORLD.y) { y1 += WORLD.y - y0; y0 = WORLD.y; }
      if (x1 > WORLD.x + WORLD.w) { x0 -= x1 - (WORLD.x + WORLD.w); x1 = WORLD.x + WORLD.w; }
      if (y1 > WORLD.y + WORLD.h) { y0 -= y1 - (WORLD.y + WORLD.h); y1 = WORLD.y + WORLD.h; }
      x0 = Math.max(x0, WORLD.x);
      y0 = Math.max(y0, WORLD.y);
      box = {
        x: Math.round(x0),
        y: Math.round(y0),
        w: Math.round(x1 - x0),
        h: Math.round(y1 - y0),
      };
  }
  cache.set(code, box);
  return box;
}

/** `regionCrop` as an SVG viewBox string ("x y w h"), null for unknown codes. */
export function regionCropViewBox(code: string): string | null {
  const b = regionCrop(code);
  return b ? `${b.x} ${b.y} ${b.w} ${b.h}` : null;
}

/** The drawn sea runs past the world's edge by this much (scripts/build-region-map.ts). */
const SEA = { x: -90, y: -90, w: 1140, h: 680 };

/** ViewBox for a region's standalone picture: exactly 16:10 so nothing of a wide
 *  region is sliced off, and free to show open sea past the world's edge —
 *  unlike the map crop above, no pins or labels live here. */
export function regionArtViewBox(code: string): string | null {
  const focus = (geometry.regions as Record<string, { focus: number[] }>)[code]?.focus;
  if (!focus) return null;
  const [x0, y0, x1, y1] = focus;
  const w = Math.min(SEA.w, SEA.h * MIN_ASPECT, Math.max(x1 - x0 + 2 * PAD, (y1 - y0 + 2 * PAD) * MIN_ASPECT));
  const h = w / MIN_ASPECT;
  const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);
  const x = clamp((x0 + x1 - w) / 2, SEA.x, SEA.x + SEA.w - w);
  const y = clamp((y0 + y1 - h) / 2, SEA.y, SEA.y + SEA.h - h);
  return [x, y, w, h].map(Math.round).join(" ");
}

/** ViewBox for a region in a long, low bar: its framing box with just enough
 *  room for the puddle, so it stands as tall as the bar allows. */
export function regionStripViewBox(code: string): string | null {
  const focus = (geometry.regions as Record<string, { focus: number[] }>)[code]?.focus;
  if (!focus) return null;
  const [x0, y0, x1, y1] = focus;
  return [x0 - STRIP_PAD, y0 - STRIP_PAD, x1 - x0 + 2 * STRIP_PAD, y1 - y0 + 2 * STRIP_PAD].map(Math.round).join(" ");
}
