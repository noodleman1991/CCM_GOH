import geometry from "@/components/maps/region-geometry-soft.json";
import { CCM } from "@/lib/ccm-colors";
import type { RegionCode } from "@/lib/maps/region-codes";

/** The picture's shape: 16:9, like the case-study covers editors upload. */
export const PLACE_ART_ASPECT = 16 / 9;

/** The drawn sea runs past the world's edge by this much (scripts/build-region-map.ts). */
const SEA = { x: -90, y: -90, w: 1140, h: 680 };
/** How much of the world a picture around a place shows, in map units (of 960). */
const PLACE_WIDTH = 420;
/** Room around a region framed without a place. */
const REGION_PAD = 36;

type Box = { x: number; y: number; w: number; h: number };

const clamp = (v: number, lo: number, hi: number) => Math.min(Math.max(v, lo), hi);

/** A 16:9 box of width `w` centred on (cx, cy), kept inside the drawn sea. */
function frameAt(cx: number, cy: number, w: number): Box {
  w = Math.min(w, SEA.w, SEA.h * PLACE_ART_ASPECT);
  const h = w / PLACE_ART_ASPECT;
  return {
    x: clamp(cx - w / 2, SEA.x, SEA.x + SEA.w - w),
    y: clamp(cy - h / 2, SEA.y, SEA.y + SEA.h - h),
    w,
    h,
  };
}

/**
 * The section of the map a case study's picture shows: a window around its
 * place when it has one, otherwise its whole region, otherwise the world.
 */
export function placeArtFrame(region: RegionCode | null, point: { x: number; y: number } | null): Box {
  if (point) return frameAt(point.x, point.y, PLACE_WIDTH);
  const focus = region ? geometry.regions[region]?.focus : null;
  if (!focus) return frameAt(480, 250, 960);
  const [x0, y0, x1, y1] = focus;
  const w = Math.max(x1 - x0 + 2 * REGION_PAD, (y1 - y0 + 2 * REGION_PAD) * PLACE_ART_ASPECT);
  return frameAt((x0 + x1) / 2, (y0 + y1) / 2, w);
}

/**
 * A case study's default picture, in the agenda covers' style: banded sea,
 * pale land, its region in gold on the white puddle, and a pin on the spot.
 * A standalone SVG document (flat fills only), sized `width`×`height`.
 */
export function placeArtSvg({
  region,
  point,
  width = 1200,
}: {
  region: RegionCode | null;
  /** The place in map units (lib/maps/project-point.ts), or null. */
  point: { x: number; y: number } | null;
  width?: number;
}): string {
  const height = Math.round(width / PLACE_ART_ASPECT);
  const box = placeArtFrame(region, point);
  const art = region ? geometry.regions[region] : null;
  const r = box.w / 60; // pin size, in map units
  const pin = point
    ? `<g transform="translate(${point.x} ${point.y})">` +
      `<path d="M0 0C${-r * 0.35} ${-r * 0.9} ${-r} ${-r * 1.35} ${-r} ${-r * 2.1}A${r} ${r} 0 1 1 ${r} ${-r * 2.1}C${r} ${-r * 1.35} ${r * 0.35} ${-r * 0.9} 0 0Z" fill="${CCM.midnight}" stroke="#fff" stroke-width="${r * 0.32}" stroke-linejoin="round"/>` +
      `<circle cy="${-r * 2.1}" r="${r * 0.42}" fill="#fff"/></g>`
    : "";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" viewBox="${box.x} ${box.y} ${box.w} ${box.h}" preserveAspectRatio="xMidYMid slice">` +
    `<rect x="${SEA.x}" y="${SEA.y}" width="${SEA.w}" height="${SEA.h}" fill="${CCM.midnight}"/>` +
    `<path d="${geometry.bands.outer}" fill="${CCM.sea}"/>` +
    `<path d="${geometry.bands.inner}" fill="${CCM.water}"/>` +
    (art ? `<path d="${art.puddle}" fill="#fff"/>` : "") +
    `<path d="${geometry.land}" fill="${CCM.sky}"/>` +
    (art ? `<path d="${art.d}" fill="${CCM.gold}"/>` : "") +
    pin +
    `</svg>`
  );
}

/** A place name as label lines: one line when short, else two, broken at the
 *  comma (or space) nearest the middle. The renderer's own wrapping overlaps
 *  the next line, so the label never relies on it. */
export function placeLines(place: string): string[] {
  if (place.length <= 30) return [place];
  const mid = place.length / 2;
  let best = -1;
  for (const sep of [", ", " "]) {
    for (let i = place.indexOf(sep); i !== -1; i = place.indexOf(sep, i + 1)) {
      if (best === -1 || Math.abs(i - mid) < Math.abs(best - mid)) best = i;
    }
    if (best !== -1) break;
  }
  if (best === -1) return [place];
  const cut = place.startsWith(", ", best) ? best + 1 : best;
  return [place.slice(0, cut).trim(), place.slice(cut).trim()];
}
