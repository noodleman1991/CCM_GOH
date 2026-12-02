import geometry from '@/components/maps/region-geometry-soft.json'
import { OceanBands } from '@/components/maps/ocean-bands'
import type { RegionCode } from '@/lib/maps/region-codes'
import { cn } from '@/lib/utils'
import { CCM } from '@/lib/ccm-colors'

/**
 * Circle-clipped mini world map with one region in gold on its puddle — the
 * locked atlas embed's corner locator (spec 2026-08-03 amendment): the cropped
 * clipping shows only the region, so this situates it globally at a glance.
 * The viewBox trims only the emptiest margins (user 2026-08-04: zoomed out
 * from the earlier tight crop — most of the world shows, so the region reads
 * in true global context); `slice` keeps it edge-to-edge in the circle.
 */
export function RegionLocator({
  region,
  label,
  className,
}: {
  region: RegionCode
  label: string
  className?: string
}) {
  const art = geometry.regions[region]
  if (!art) return null
  return (
    <svg
      viewBox="70 25 820 450"
      preserveAspectRatio="xMidYMid slice"
      role="img"
      aria-label={label}
      className={cn(
        'rounded-full border-[3px] border-white shadow-md',
        className
      )}
      style={{ backgroundColor: CCM.midnight }}
    >
      <OceanBands />
      <path d={art.puddle} fill="#fff" />
      <path d={geometry.land} fill={CCM.sky} />
      <path d={art.d} fill={CCM.gold} />
    </svg>
  )
}
