/**
 * Build-time geometry generator for the regional map.
 *
 * Loads Natural Earth world geometry (world-atlas, 110m), groups countries into
 * the 7 UN-M49 SDG regions via the tested `isoToRegion` map, merges each region's
 * countries into one shape, projects with Natural Earth I, and writes a tiny JSON
 * of SVG path strings to `components/maps/region-geometry.json`.
 *
 * Run: `pnpm build:map`  (uses tsx so the .ts imports resolve).
 * The output JSON is committed; this script only re-runs if the membership or
 * source geometry changes.
 */
import { writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";
import { geoCentroid, geoNaturalEarth1, geoPath } from "d3-geo";
import { merge } from "topojson-client";
import countriesLib from "i18n-iso-countries";
import { isoToRegion } from "../lib/maps/iso-to-region";
import { REGION_CODES, type RegionCode } from "../lib/maps/region-codes";
import { parseD, ringArea, type Ring } from "../lib/maps/smooth-geometry";
import { blur, contours, curveD, distanceTo, fillRings, makeField, mapField, wobble, type Field, type Frame } from "../lib/maps/blob-art";

const require = createRequire(import.meta.url);
const world = require("world-atlas/countries-110m.json");

const __dirname = dirname(fileURLToPath(import.meta.url));

const VIEWBOX_W = 960;
const VIEWBOX_H = 500;

// d3-geo needs a GeoJSON FeatureCollection to fit the projection. topojson's
// `merge` already returns GeoJSON geometry in lon/lat, which geoPath projects.
const allGeoms = world.objects.countries.geometries;

// numeric ISO (world-atlas id) → alpha-3, so we can call isoToRegion.
function numericToAlpha3(id: string): string | undefined {
  return countriesLib.numericToAlpha3(id.padStart(3, "0")) || undefined;
}

// Fit the projection to the whole world once, so every region shares one frame.
const worldFeature = merge(world, allGeoms);
const projection = geoNaturalEarth1().fitSize(
  [VIEWBOX_W, VIEWBOX_H],
  worldFeature as any
);
// 1-decimal coordinate precision: at a 960×500 frame this is sub-pixel, so no
// visible quality loss, but it roughly halves the committed JSON size.
const path = geoPath(projection).digits(1);

const out: {
  viewBox: string;
  projection?: { scale: number; translate: [number, number] };
  regions: Record<string, { d: string }>;
} = { viewBox: `0 0 ${VIEWBOX_W} ${VIEWBOX_H}`, regions: {} };

for (const code of REGION_CODES) {
  const members = allGeoms.filter((g: any) => {
    const a3 = numericToAlpha3(String(g.id));
    return a3 ? isoToRegion(a3) === code : false;
  });
  if (members.length === 0) {
    console.warn(`⚠️  No geometry for region ${code}`);
    continue;
  }
  const mergedGeo = merge(world, members);
  const d = path(mergedGeo as any);
  if (!d) {
    console.warn(`⚠️  Empty path for region ${code}`);
    continue;
  }
  out.regions[code] = { d };
}

// Serialize the fitted projection so runtime code can project points
// WITHOUT re-fitting (identical frame guaranteed).
const projectionConstants = {
  scale: projection.scale(),
  translate: projection.translate() as [number, number],
};
out.projection = projectionConstants;

// ── Per-country geometry (LocaleMap + atlas country breakdown) ──────────────
const countriesOut: {
  viewBox: string;
  projection: typeof projectionConstants;
  countries: Record<string, { d: string; region: string | null }>;
} = { viewBox: `0 0 ${VIEWBOX_W} ${VIEWBOX_H}`, projection: projectionConstants, countries: {} };

for (const g of allGeoms) {
  const a3 = numericToAlpha3(String(g.id));
  if (!a3) continue;
  const mergedCountry = merge(world, [g]);
  const d = path(mergedCountry as any);
  if (!d) continue;
  countriesOut.countries[a3] = { d, region: isoToRegion(a3) ?? null };
}

const countryTarget = join(__dirname, "../components/maps/country-geometry.json");
writeFileSync(countryTarget, JSON.stringify(countriesOut));
console.log(`✅ Wrote ${countryTarget} with ${Object.keys(countriesOut.countries).length} countries`);

const target = join(__dirname, "../components/maps/region-geometry.json");
writeFileSync(target, JSON.stringify(out));
console.log(
  `✅ Wrote ${target} with ${Object.keys(out.regions).length} regions:`,
  Object.keys(out.regions)
);

// ── Illustration ("cover art") variant ──────────────────────────────────────
// What every hub map renders: blob-rounded land, two wavering ocean bands and
// one white puddle per region, in the agenda covers' style. Built from the
// finer 50m outlines so island nations are on the map at all — the smallest
// are drawn as chunky dots, like the covers draw theirs. Same projection
// frame as above, so pins land in the right place.
const fine = require("world-atlas/countries-50m.json");
const FRAME: Frame = { x: -90, y: -90, w: 1140, h: 680, scale: 2 };
const LAND = 0.42;

const owned = new Map<RegionCode, Ring[][]>(REGION_CODES.map((c) => [c, []]));
const dots: { code: RegionCode; x: number; y: number; area: number; first: boolean }[] = [];
for (const g of fine.objects.countries.geometries) {
  const a3 = g.id ? numericToAlpha3(String(g.id)) : undefined;
  const home = a3 ? isoToRegion(a3) : null;
  if (!home) continue;
  const f = merge(fine, [g]) as any;
  const parts = f.coordinates
    .map((coordinates: any) => {
      const rings = parseD(path({ type: "Polygon", coordinates } as any) ?? "");
      const [lon, lat] = geoCentroid({ type: "Polygon", coordinates } as any);
      // French Guiana is part of France in the source; on the map it is South America.
      const code: RegionCode = a3 === "FRA" && lon < -45 && lat < 20 ? "lac" : home;
      return { rings, code, lat, area: rings.reduce((s, r) => Math.max(s, Math.abs(ringArea(r))), 0) };
    })
    .filter((p: any) => p.rings.length > 0)
    .sort((a: any, b: any) => b.area - a.area);
  parts.forEach((p: any, i: number) => {
    if (p.area >= 12) owned.get(p.code)!.push(p.rings);
    else if ((i === 0 || p.area > 0.4) && (Math.abs(p.lat) < 35 || p.area > 14)) {
      const ring = p.rings[0];
      const c = [0, 1].map((k) => ring.reduce((s: number, q: any) => s + q[k], 0) / ring.length);
      dots.push({ code: p.code, x: c[0], y: c[1], area: p.area, first: i === 0 });
    }
  });
}

const perRegion = new Map<RegionCode, Field>();
for (const code of REGION_CODES) {
  const field = makeField(FRAME);
  for (const rings of owned.get(code)!) fillRings(field, FRAME, rings);
  perRegion.set(code, field);
}
const union = (fields: Field[]) =>
  mapField(fields[0], FRAME, (i) => Math.min(1, fields.reduce((s, f) => s + f.data[i], 0)));
// Fatten islands before melting, or the thin ones (New Zealand, Japan, Cuba)
// would shrink to crumbs. An island is a whole landmass, never a small country
// on a continent — and it must not grow into the mainland beside it.
const allLand = union([...perRegion.values()]);
const islands = makeField(FRAME);
fillRings(islands, FRAME, contours(allLand, FRAME, 0.5).filter((r) => Math.abs(ringArea(r)) < 750));
const mainland = distanceTo(mapField(allLand, FRAME, (i) => (allLand.data[i] && !islands.data[i] ? 1 : 0)), FRAME, 0.5);
for (const [code, field] of perRegion) {
  const near = distanceTo(mapField(field, FRAME, (i) => field.data[i] * islands.data[i]), FRAME, 0.5);
  perRegion.set(
    code,
    mapField(field, FRAME, (i) => (field.data[i] || (near.data[i] <= 1.8 && mainland.data[i] > 4) ? 1 : 0))
  );
}
const bigLand = distanceTo(union([...perRegion.values()]), FRAME, 0.5);
// Island dots: every island nation first, then the larger islets, spaced apart.
const placed: { x: number; y: number }[] = [];
dots.sort((a, b) => Number(b.first) - Number(a.first) || b.area - a.area);
for (const dot of dots) {
  const col = Math.round((dot.x - FRAME.x) * FRAME.scale);
  const row = Math.round((dot.y - FRAME.y) * FRAME.scale);
  if (bigLand.data[row * bigLand.w + col] < 5) continue;
  if (placed.some((p) => Math.hypot(p.x - dot.x, p.y - dot.y) < 12.5)) continue;
  placed.push(dot);
  const r = Math.min(5.6, 4 + Math.sqrt(dot.area) / 4);
  const disc: Ring = Array.from({ length: 20 }, (_, i) => {
    const a = (i / 20) * 2 * Math.PI;
    const k = r * (1 + 0.2 * Math.sin(2 * a + dot.x));
    return [dot.x + k * Math.cos(a), dot.y + k * Math.sin(a)];
  });
  fillRings(perRegion.get(dot.code)!, FRAME, [disc]);
}

const soft = blur(union([...perRegion.values()]), FRAME, 2.7);
const claims = REGION_CODES.map((c) => blur(perRegion.get(c)!, FRAME, 4.5));
const landOf = (idx: number) =>
  mapField(soft, FRAME, (i) => {
    let other = 0;
    for (let k = 0; k < claims.length; k++) if (k !== idx) other = Math.max(other, claims[k].data[i]);
    return Math.min(soft.data[i] - LAND, claims[idx].data[i] - other);
  });
const regionFields = REGION_CODES.map((_, idx) => landOf(idx));

const reach = distanceTo(soft, FRAME, LAND);
const band = (px: number, sway: number, period: number, seed: number, melt: number) =>
  curveD(
    contours(
      blur(mapField(reach, FRAME, (i, x, y) => (reach.data[i] < px + sway * wobble(x, y, period, seed) ? 1 : 0)), FRAME, melt),
      FRAME,
      0.5
    ),
    { tolerance: 0.6, minArea: 250 }
  );

const puddle = (idx: number) => {
  const mine = distanceTo(regionFields[idx], FRAME, 0);
  const others = distanceTo(mapField(soft, FRAME, (i) => Math.max(...regionFields.filter((_, k) => k !== idx).map((r) => r.data[i]))), FRAME, 0);
  // Spread wide, then pulled back in: the gaps between a region's islands fill
  // and its archipelagos sit in ONE puddle, as on the covers.
  const wide = distanceTo(mapField(mine, FRAME, (i) => (mine.data[i] < 48 ? 0 : 1)), FRAME, 0.5);
  // Tapers out where a neighbour's coast is nearer.
  const raw = mapField(mine, FRAME, (i, x, y) =>
    (mine.data[i] < 20 + 10 * wobble(x, y, 170, idx * 1.7 + 1) || wide.data[i] > 30) && mine.data[i] < others.data[i] + 1 ? 1 : 0
  );
  return curveD(contours(blur(raw, FRAME, 5.5), FRAME, 0.5), { tolerance: 0.5, minArea: 60 });
};

const boxOf = (rings: Ring[]) => {
  const xs = rings.flat().map((p) => p[0]);
  const ys = rings.flat().map((p) => p[1]);
  return [Math.min(...xs), Math.min(...ys), Math.max(...xs), Math.max(...ys)].map((n) => Math.round(n));
};
const art = {
  viewBox: out.viewBox,
  projection: projectionConstants,
  land: curveD(contours(soft, FRAME, LAND)),
  regions: {} as Record<string, { d: string; puddle: string; focus: number[] }>,
  bands: { outer: band(66, 46, 300, 2.6, 13), inner: band(21, 13, 190, 4.2, 6) },
};
REGION_CODES.forEach((code, idx) => {
  const rings = contours(regionFields[idx], FRAME, 0).filter((r) => Math.abs(ringArea(r)) >= 3);
  // The box to frame the region by: its main landmasses, plus islands near
  // them. Islands across the date line would otherwise stretch Oceania's
  // frame over the whole world.
  const main = boxOf(rings.filter((r) => Math.abs(ringArea(r)) >= 120));
  const near = rings.filter((r) => r.every(([x, y]) => x > main[0] - 70 && x < main[2] + 70 && y > main[1] - 70 && y < main[3] + 70));
  art.regions[code] = { d: curveD(rings), puddle: puddle(idx), focus: boxOf(near) };
});

const softTarget = join(__dirname, "../components/maps/region-geometry-soft.json");
writeFileSync(softTarget, JSON.stringify(art));
console.log(`✅ Wrote ${softTarget} (${JSON.stringify(art).length} bytes, ${placed.length} island dots)`);
