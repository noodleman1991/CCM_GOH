'use client'
import { useEffect, useRef, useState } from 'react'
import { useTranslations } from 'next-intl'

import { cn } from '@/lib/utils'
import geometry from './region-geometry-soft.json'
import { OceanBands } from './ocean-bands'
import type { RegionDatum } from '@/lib/maps/region-facets'
import type { RegionCode } from '@/lib/maps/region-codes'
import { puddleOrigin } from '@/lib/maps/puddle-origin'
import { regionCrop } from '@/lib/maps/region-crop'
import { PIN_HEAD_LIFT, PIN_SCALE, type PinCluster } from '@/lib/maps/cluster-pins'
import { CCM } from '@/lib/ccm-colors'
import { mixHex } from '@/lib/mix-hex'

/**
 * Presentational choropleth: renders the 7 region paths from the build-time
 * geometry, shaded by each datum's `intensity` (water-tinted → pure sky).
 * Data-agnostic — the parent supplies data + labels + handlers. Mobile-first: the SVG scales fluidly to its container and regions are large tap
 * targets. Geometry orientation is fixed (no RTL flip); interaction labels are
 * locale-driven by the parent.
 */
export function RegionChoropleth({
  data,
  activeCode,
  selectedCode,
  onHover,
  onSelect,
  labelFor,
  className,
  pins,
  onPinClick,
  focus,
}: {
  data: RegionDatum[]
  activeCode?: RegionCode | null
  /** The COMMITTED selection (URL region) — painted artwork gold on a white
   *  puddle. `activeCode` stays the
   *  transient hover/focus state. */
  selectedCode?: RegionCode | null
  onHover?: (code: RegionCode | null) => void
  onSelect?: (code: RegionCode) => void
  labelFor: (code: RegionCode) => string
  className?: string
  pins?: PinCluster[]
  onPinClick?: (cluster: PinCluster) => void
  /** Focus-clipping mode (community-page embeds): crop the viewport to this
   *  region and scale glyphs so they keep their on-screen size. Unknown code
   *  → null crop → full-world rendering (identical to omitting the prop). */
  focus?: RegionCode | null
}) {
  const t = useTranslations('common')
  const byCode = new Map(data.map((d) => [d.code, d]))
  const regions = geometry.regions as Record<RegionCode, { d: string; puddle: string; focus: number[] }>

  // Sized in viewBox units (960×500) so pins render ~40px at typical map
  // widths — prominent, per the approved mock.
  const crop = focus ? regionCrop(focus) : null
  // Under a crop, glyph sizes must be MEASURED, not derived from the zoom
  // factor alone: `crop.w / 960` assumed the cropped map renders at the same
  // pixel width as the full map, but the locked embed ALSO shrinks the map to
  // a ~44% column, so the two effects stacked and pins rendered half-size
  // (bug report 2026-08-04, spotted on the ar community page). Instead,
  // observe the svg's rendered width and scale glyphs so their on-screen size
  // matches the unlocked map's reference density (960 units across ~1120px).
  const svgRef = useRef<SVGSVGElement | null>(null)
  const [pxPerUnit, setPxPerUnit] = useState<number | null>(null)
  useEffect(() => {
    if (!crop) return
    const el = svgRef.current
    if (!el) return
    const measure = () => {
      const w = el.clientWidth
      if (w > 0) setPxPerUnit(w / crop.w)
    }
    measure()
    const ro = new ResizeObserver(measure)
    ro.observe(el)
    return () => ro.disconnect()
  }, [crop])
  const REF_PX_PER_UNIT = 1120 / 960
  const s = crop ? (pxPerUnit ? REF_PX_PER_UNIT / pxPerUnit : crop.w / 960) : 1

  // Pane-free region selection (Gate-2 §atlas): the map itself names regions —
  // hovering/focusing a region floats a name+count pill above it. Positioned
  // from the region's framing box (its drawn bbox would put Oceania's pill
  // mid-Atlantic: it has islands on both edges of the map).
  const [hoverLabel, setHoverLabel] = useState<{ code: RegionCode; x: number; y: number } | null>(null)
  const showLabel = (code: RegionCode) => {
    const [x0, y0, x1] = regions[code].focus
    // Clamp to the ACTIVE viewport's top, not the world's — under a focus
    // crop (community-page embeds), the world top is off-screen, so a sliced
    // neighbour region's pill must clamp against the crop's own top edge or
    // it renders above the visible, overflow-hidden area. Floor = the pill's
    // HALF-HEIGHT (15) plus breathing room: the old 14-unit floor was smaller
    // than the half-height, so top regions (ENAM) still poked past the frame
    // (user 2026-08-05).
    setHoverLabel({ code, x: (x0 + x1) / 2, y: Math.max(y0 - 6 * s, (crop?.y ?? 0) + 19 * s) })
  }

  // The covers' pale sky land. Counts only deepen it: the busiest region is
  // pure sky, an empty one a third of the way to the water band — still clearly
  // land. Mixed in JS, not color-mix(): an SVG fill has no fallback on pre-16.2
  // iOS Safari, where the region would paint black/blank (lib/mix-hex.ts).
  const maxIntensity = Math.max(0, ...data.map((d) => d.intensity))
  const fillFor = (intensity: number) =>
    mixHex(CCM.sky, CCM.water, maxIntensity > 0 ? 0.68 + 0.32 * intensity : 1)
  // A lone region (selected, or the focused page's own) reads best against
  // even land, as on the covers.
  const evenLand = Boolean(selectedCode)

  return (
    <svg
      ref={svgRef}
      viewBox={crop ? `${crop.x} ${crop.y} ${crop.w} ${crop.h}` : geometry.viewBox}
      className={cn('h-auto w-full select-none overflow-hidden rounded-2xl', className)}
      role="img"
      aria-label={t('regionalMap')}
    >
      <OceanBands />
      {/* Puddles lie on the sea, UNDER all land: hovering a region wets a faint
          one, selecting it pours the full white one (covers' signature). */}
      {activeCode && activeCode !== selectedCode && regions[activeCode] && (
        <path key={`hover-${activeCode}`} d={regions[activeCode].puddle} fill="#fff" fillOpacity={0.4}
          style={{ transformOrigin: puddleOrigin(activeCode) }} className="map-puddle-pour pointer-events-none" aria-hidden="true" />
      )}
      {selectedCode && regions[selectedCode] && (
        <path key={selectedCode} data-puddle={selectedCode} d={regions[selectedCode].puddle} fill="#fff"
          style={{ transformOrigin: puddleOrigin(selectedCode) }} className="map-puddle-pour pointer-events-none" aria-hidden="true" />
      )}
      {/* One seamless underlay, so neighbouring regions never show a hairline of sea. */}
      <path d={geometry.land} fill={CCM.sky} aria-hidden="true" />
      {Object.entries(regions).map(([code, { d }]) => {
        const datum = byCode.get(code as RegionCode)
        const intensity = datum?.intensity ?? 0
        const isActive = activeCode === code
        const isSelected = selectedCode === code
        return (
          <path
            key={code}
            d={d}
            tabIndex={0}
            role="button"
            // Name only until the counts have loaded — "Oceania: 0" while the
            // request is in flight told screen readers every region was empty.
            aria-label={datum ? `${labelFor(code as RegionCode)}: ${datum.value}` : labelFor(code as RegionCode)}
            // Hover/focus is UNMISSABLE: the region jumps to a bright
            // secondary-leaning cyan (clearly outside the resting sky→water
            // ramp) with a soft white glow. The committed selection is
            // painted by the gold overlay below, so its base path just stays
            // put underneath. No strokes at all (the earlier dotted borders
            // are gone): the artwork is flat fills only.
            fill={
              isActive && !isSelected
                // Hover = a clean LUMINANCE lift of the land colour (white
                // into sky) — unmistakably brighter, no hue clash. Gold stays
                // reserved for the committed selection; the earlier gold-tint
                // mix read as khaki (user 2026-08-05). Literal white, never
                // an undefined var (the black-hover bug).
                ? mixHex('#ffffff', CCM.sky, 0.45)
                : evenLand ? CCM.sky : fillFor(intensity)
            }
            className="cursor-pointer outline-none transition-[fill] duration-200 motion-reduce:transition-none"
            onMouseEnter={() => { onHover?.(code as RegionCode); showLabel(code as RegionCode) }}
            onMouseLeave={() => { onHover?.(null); setHoverLabel(null) }}
            onFocus={() => { onHover?.(code as RegionCode); showLabel(code as RegionCode) }}
            onBlur={() => { onHover?.(null); setHoverLabel(null) }}
            onClick={() => onSelect?.(code as RegionCode)}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                onSelect?.(code as RegionCode)
              }
            }}
          />
        )
      })}
      {/* Committed selection: a flat #FFBF05 gold shape with a clean edge
          (user 2026-09-29). No outline — a dashed gold stroke on the
          boundary showed only its outer half, as a row of rounded gold nibs
          that read as a grainy, bitten coastline at every size.
          Pointer-events off — the base path underneath keeps handling
          interaction, so keyboard/AT behaviour is unchanged. */}
      {selectedCode && regions[selectedCode] && (
        <g className="pointer-events-none animate-in fade-in duration-300 motion-reduce:animate-none" aria-hidden="true">
          <path d={regions[selectedCode].d} fill={CCM.gold} />
        </g>
      )}
      {pins?.map((c, i) => {
        const isCluster = c.count > 1
        // Pins are ARTWORK GOLD like the illustrations (user 2026-08-05) —
        // type colours moved entirely to the popover's mini-legend. White
        // stroke separates a gold pin from the gold selected region beneath.
        const color = CCM.gold
        // Unified flat droplet language (user 2026-08-05): ONE shape for
        // every pin. Exact = solid gold droplet with a WHITE HOLE in the
        // head (the count sits in the hole; singles get a small white dot) —
        // without the hole, gold pins conflated with the gold selected
        // region beneath them. Country-level approximate = the same droplet
        // hollow (white fill, gold outline). Popover carries the per-type
        // breakdown.
        const k = (isCluster ? PIN_SCALE.cluster : PIN_SCALE.single) * s
        const headCY = c.y - PIN_HEAD_LIFT * k
        const baseLabel = isCluster ? `${c.count} — ${c.items[0]?.title ?? ''}` : c.items[0]?.title ?? ''
        return (
          <g
            key={`${c.x}-${c.y}-${i}`}
            role="button"
            tabIndex={0}
            aria-label={c.approx ? `${baseLabel} · ${t('approxLocation')}` : baseLabel}
            className="group/pin cursor-pointer outline-none"
            onClick={(e) => { e.stopPropagation(); onPinClick?.(c) }}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); onPinClick?.(c) }
            }}
          >
            {/* Same-hue halo blooms on hover/focus, centred on the head. */}
            <circle cx={c.x} cy={headCY} r={9 * k} fill={color}
              className="opacity-0 transition-opacity duration-200 group-hover/pin:opacity-15 group-focus-visible/pin:opacity-15 motion-reduce:transition-none" />
            <path
              d="M0 0C0 0 6.5 -6 6.5 -10.5A6.5 6.5 0 1 0 -6.5 -10.5C-6.5 -6 0 0 0 0Z"
              transform={`translate(${c.x} ${c.y}) scale(${k})`}
              fill={c.approx ? 'white' : color}
              stroke={c.approx ? color : 'white'}
              /* strokeWidth is in pre-transform units — divide by the scale
                 factor so the rendered stroke stays constant across sizes. */
              strokeWidth={(c.approx ? 2 : 1.5) / (isCluster ? PIN_SCALE.cluster : PIN_SCALE.single)}
              className="drop-shadow-[0_1.5px_3px_rgba(11,49,96,0.3)]"
            />
            {/* The white hole: keeps gold pins legible ON the gold selected
                region. Clusters carry their count in it; single exact pins a
                small dot (the classic droplet eye). Hollow approx pins are
                already white inside — no hole needed. */}
            {!c.approx && (
              /* head radius is 6.5k — the hole leaves a ~1.6k gold rim */
              <circle cx={c.x} cy={headCY} r={(isCluster ? 4.9 : 2.2) * k} fill="white" />
            )}
            {isCluster && (
              // 3-digit counts overflow the fixed white hole at the base
              // 13px size — step down to 10.5px past 99 so the digits stay
              // inside the hole; the hole itself (r=4.9k above) is unchanged.
              <text x={c.x} y={headCY + 4.5 * s} textAnchor="middle"
                fontSize={(c.count > 99 ? 10.5 : 13) * s}
                className="pointer-events-none font-heading font-bold tabular-nums"
                fill={CCM.midnight}>
                {c.count}
              </text>
            )}
          </g>
        )
      })}
      {/* Floating region name+count pill (pane-free selection) — sized UP so
          the hover response reads instantly, count in sea for contrast. */}
      {hoverLabel && (() => {
        const datum = byCode.get(hoverLabel.code)
        const name = labelFor(hoverLabel.code)
        const text = `${name} · ${datum?.value ?? 0}`
        // 8.2/char tracks the 13px heading font's real advance closer than
        // the old 7.6 — long names (Northern Africa and Western Asia) were
        // underestimated, so their pills still touched the frame even after
        // clamping (user 2026-08-05).
        const w = (text.length * 8.2 + 34) * s
        // Clamp the pill inside the ACTIVE viewport horizontally (the y clamp
        // happens in showLabel) — near a map edge the pill slides inward
        // instead of being cut by overflow-hidden.
        const vbX = crop?.x ?? 0
        const vbW = crop?.w ?? 960
        const pad = 10 * s
        const cx = Math.min(Math.max(hoverLabel.x, vbX + w / 2 + pad), vbX + vbW - w / 2 - pad)
        return (
          <g className="pointer-events-none" aria-hidden>
            <rect x={cx - w / 2} y={hoverLabel.y - 15 * s} width={w} height={30 * s} rx={15 * s}
              fill="white" className="drop-shadow-[0_3px_8px_rgba(11,49,96,0.3)]" />
            <text x={cx} y={hoverLabel.y + 4.5 * s} textAnchor="middle"
              fontSize={13 * s}
              className="font-heading font-bold" fill={CCM.midnight}>
              {name} <tspan fill={CCM.sea}>· {datum?.value ?? 0}</tspan>
            </text>
          </g>
        )
      })()}
    </svg>
  )
}
