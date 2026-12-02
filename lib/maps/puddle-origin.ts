import geometry from "@/components/maps/region-geometry-soft.json";
import type { RegionCode } from "@/lib/maps/region-codes";

/** Where a region's puddle grows from, as a CSS transform-origin in map units:
 *  the middle of its framing box (its drawn box spans the world for Oceania). */
export function puddleOrigin(region: RegionCode): string {
  const [x0, y0, x1, y1] = geometry.regions[region].focus;
  return `${(x0 + x1) / 2}px ${(y0 + y1) / 2}px`;
}
