import geometry from './region-geometry-soft.json'
import { CCM } from '@/lib/ccm-colors'

/**
 * The sea of every hub map: midnight water with two broad contour bands that
 * swell and narrow around the land, as on the agenda covers. Build-time
 * geometry; renders INSIDE a map's <svg>, under its land.
 *
 * Flat fills ONLY — the covers have no texture, grain or outlines.
 */
export function OceanBands() {
  return (
    <g aria-hidden="true">
      {/* Overdraw the frame so the ocean bleeds to the rounded container edge. */}
      <rect x="-90" y="-90" width="1140" height="680" fill={CCM.midnight} />
      <path d={geometry.bands.outer} fill={CCM.sea} />
      <path d={geometry.bands.inner} fill={CCM.water} />
    </g>
  )
}
