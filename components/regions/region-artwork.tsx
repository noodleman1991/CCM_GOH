import geometry from "@/components/maps/region-geometry-soft.json";
import { OceanBands } from "@/components/maps/ocean-bands";
import { CCM } from "@/lib/ccm-colors";
import { puddleOrigin } from "@/lib/maps/puddle-origin";
import { regionArtViewBox, regionStripViewBox } from "@/lib/maps/region-crop";
import type { RegionCode } from "@/lib/maps/region-codes";
import { cn } from "@/lib/utils";

/**
 * A region's picture, in the agenda covers' style: the region in gold on its
 * white puddle, pale land around it, banded sea. The puddle swells a little
 * when a surrounding `group` (a card) is hovered. Decorative. The whole region always shows: a frame wider than the
 * picture shows more of the world around it. `strip` frames the region tightly
 * for a long, low bar.
 */
export function RegionArtwork({
  region,
  strip = false,
  className,
}: {
  region: RegionCode;
  strip?: boolean;
  className?: string;
}) {
  const art = geometry.regions[region];
  const viewBox = strip ? regionStripViewBox(region) : regionArtViewBox(region);
  if (!art || !viewBox) return null;
  return (
    <svg
      viewBox={viewBox}
      preserveAspectRatio={strip ? "xMidYMin meet" : "xMidYMid meet"}
      aria-hidden="true"
      focusable="false"
      className={cn("block w-full", className)}
      style={{ backgroundColor: CCM.midnight }}
    >
      <OceanBands />
      <path d={art.puddle} fill="#fff" className="map-puddle-swell" style={{ transformOrigin: puddleOrigin(region) }} />
      <path d={geometry.land} fill={CCM.sky} />
      <path d={art.d} fill={CCM.gold} />
    </svg>
  );
}
