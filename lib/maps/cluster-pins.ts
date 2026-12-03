export type FacetContentType = "caseStudy" | "livedExperience" | "newsPost" | "researchOutput" | "event" | "agenda" | "report";

/**
 * Map a pin's content type to its `COLOR.layer` key (`lib/ccm-colors.ts`), so a
 * cluster's colour always matches the type label shown alongside it in the
 * popover (a11y — colour is never the only signal). caseStudy and
 * livedExperience get their own layer colours, and so do events (the event
 * cards' teal); every other content type (newsPost, agenda, report) falls back
 * to "projects".
 */
export function layerColorKeyFor(type: FacetContentType): "cases" | "lived" | "events" | "projects" {
  if (type === "caseStudy") return "cases";
  if (type === "livedExperience") return "lived";
  if (type === "event") return "events";
  return "projects";
}

export interface PinItem {
  id: string;
  title: string;
  type: FacetContentType;
  slug: string;
  countryCode3: string | null;
  /** Country-precision item pinned at its country's geometry centre — the
   *  location is approximate by design and renders visually distinct. */
  approx?: boolean;
}

export interface PinCluster {
  x: number;
  y: number;
  count: number;
  /** Every item at this pin: the popover shows them one card at a time. */
  items: PinItem[];
  /** Distinct content types across the FULL bucket — a single-type cluster gets that type's `COLOR.layer` colour;
   *  a mixed-type cluster renders as a segmented donut (see `donutSegments`)
   *  instead of a flat "mixed" colour. */
  types: FacetContentType[];
  /** Per-type counts across the FULL bucket — feeds `donutSegments` to size
   *  each mixed cluster's donut arcs. */
  typeCounts: Partial<Record<FacetContentType, number>>;
  /** True when EVERY item in the bucket is country-precision — the whole
   *  cluster renders with the approximate (dashed) treatment. A mix of exact
   *  and approximate renders solid: at least one item truly is there. */
  approx: boolean;
}

/**
 * Pin glyph geometry in viewBox units (960×500, full world), shared with the
 * renderer (components/maps/region-choropleth.tsx) so "do two pins overlap"
 * is decided on the shapes people actually see. A pin is a droplet scaled by
 * `PIN_SCALE` (bigger when it holds several items); its round head has radius
 * `PIN_HEAD_R × scale` and sits `PIN_HEAD_LIFT × scale` above the point.
 */
export const PIN_SCALE = { single: 1.6, cluster: 2.7 } as const;
export const PIN_HEAD_R = 6.5;
export const PIN_HEAD_LIFT = 10.5;

const pinScale = (count: number) => (count > 1 ? PIN_SCALE.cluster : PIN_SCALE.single);

type Bucket = Array<PinItem & { x: number; y: number }>;

const centre = (bucket: Bucket) => ({
  x: bucket.reduce((s, p) => s + p.x, 0) / bucket.length,
  y: bucket.reduce((s, p) => s + p.y, 0) / bucket.length,
});

/** Do the drawn heads of two pins touch (with `pad` units to spare)? */
function headsOverlap(a: Bucket, b: Bucket, pad: number): boolean {
  const ca = centre(a);
  const cb = centre(b);
  const ka = pinScale(a.length);
  const kb = pinScale(b.length);
  const dx = ca.x - cb.x;
  const dy = ca.y - PIN_HEAD_LIFT * ka - (cb.y - PIN_HEAD_LIFT * kb);
  const reach = PIN_HEAD_R * (ka + kb) + pad;
  return dx * dx + dy * dy < reach * reach;
}

/**
 * Group projected points into map pins (viewBox 960×500). Pure — testable,
 * no d3.
 *
 * 1. Grid pass: points in the same `cell`-unit square share a pin.
 * 2. Overlap pass (user 2026-12-02): pins whose drawn heads would touch are
 *    merged, repeatedly, closest pair first, until none touch — so one pin
 *    can never sit on top of another and swallow its clicks (the Iraq pin
 *    covered Jordan's). `pad` (map units) is extra clearance so a pin's tip
 *    doesn't touch its neighbour's head either. A merged pin sits at the mean
 *    of all its points.
 */
export function clusterPins(
  points: Array<PinItem & { x: number; y: number }>,
  cell = 24,
  pad = 6
): PinCluster[] {
  const cells = new Map<string, Bucket>();
  for (const p of points) {
    const key = `${Math.floor(p.x / cell)}:${Math.floor(p.y / cell)}`;
    const bucket = cells.get(key) ?? [];
    bucket.push(p);
    cells.set(key, bucket);
  }

  const buckets = [...cells.values()];
  for (;;) {
    let best: [number, number, number] | null = null;
    for (let i = 0; i < buckets.length; i++) {
      for (let j = i + 1; j < buckets.length; j++) {
        if (!headsOverlap(buckets[i], buckets[j], pad)) continue;
        const a = centre(buckets[i]);
        const b = centre(buckets[j]);
        const d = (a.x - b.x) ** 2 + (a.y - b.y) ** 2;
        if (!best || d < best[2]) best = [i, j, d];
      }
    }
    if (!best) break;
    const [i, j] = best;
    buckets[i] = [...buckets[i], ...buckets[j]];
    buckets.splice(j, 1);
  }

  return buckets.map((bucket) => {
    const typeCounts: Partial<Record<FacetContentType, number>> = {};
    for (const p of bucket) typeCounts[p.type] = (typeCounts[p.type] ?? 0) + 1;
    const { x, y } = centre(bucket);
    return {
      x,
      y,
      count: bucket.length,
      items: bucket.map(({ x: _x, y: _y, ...item }) => item),
      types: [...new Set(bucket.map((p) => p.type))],
      typeCounts,
      approx: bucket.every((p) => p.approx === true),
    };
  });
}

export interface DonutSegment {
  type: FacetContentType | "other";
  /** Share of the circle, 0–1; all segments in the returned array sum to 1
   *  (modulo floating-point). */
  share: number;
  /** SVG `stroke-dasharray` pair (`"filled gap"`) for a circle of the given
   *  circumference, so the caller can drop it straight onto a `<circle>`. */
  dashArray: string;
  /** SVG `stroke-dashoffset` — where this segment starts, going clockwise
   *  from 12 o'clock. */
  dashOffset: number;
}

/**
 * Turn a mixed pin cluster's type counts into segmented-donut arc geometry.
 * Pure + testable (no DOM/SVG dependency): callers drop `dashArray`/`dashOffset`
 * straight onto a `<circle>` with the matching `circumference` as its
 * `stroke-dasharray` basis. Caps at 3 segments by count desc, folding any
 * remainder into a synthetic "other" segment (slate) rather than drawing an
 * unreadable sliver per extra type — mirrors the popover's "count desc"
 * ordering so the two views agree on what's dominant.
 */
export function donutSegments(
  counts: Partial<Record<FacetContentType, number>>,
  circumference = 2 * Math.PI * 10,
  /** Visual breathing gap between segments (in circumference units) — pins v2
   *  renders rounded caps with a small gap so the ring reads as crafted.
   *  Applied only when there are 2+ segments; a gap never shrinks a segment
   *  below a quarter of its true arc (tiny shares stay visible). `share`
   *  still reports the TRUE proportion — the gap is presentation only. */
  gap = 0
): DonutSegment[] {
  const total = Object.values(counts).reduce((s, n) => s + (n ?? 0), 0);
  if (total <= 0) return [];

  const ranked = (Object.entries(counts) as Array<[FacetContentType, number]>)
    .filter(([, n]) => n > 0)
    .sort((a, b) => b[1] - a[1]);

  const MAX_SEGMENTS = 3;
  const top = ranked.slice(0, MAX_SEGMENTS);
  const restCount = ranked.slice(MAX_SEGMENTS).reduce((s, [, n]) => s + n, 0);

  const parts: Array<{ type: FacetContentType | "other"; count: number }> = [
    ...top.map(([type, count]) => ({ type, count })),
    ...(restCount > 0 ? [{ type: "other" as const, count: restCount }] : []),
  ];

  const effectiveGap = parts.length > 1 ? gap : 0;
  let offset = 0;
  return parts.map(({ type, count }) => {
    const share = count / total;
    const arcLength = share * circumference;
    const drawn = Math.max(arcLength - effectiveGap, arcLength / 4);
    const segment: DonutSegment = {
      type,
      share,
      dashArray: `${drawn} ${circumference - drawn}`,
      // Centre the drawn arc inside its true slot so gaps split evenly
      // between neighbours.
      dashOffset: -(offset + (arcLength - drawn) / 2),
    };
    offset += arcLength;
    return segment;
  });
}
