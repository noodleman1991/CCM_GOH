'use client'

import { useEffect, useLayoutEffect, useRef, useState, type ReactNode, type RefObject } from 'react'
import { X } from 'lucide-react'
import { cn } from '@/lib/utils'
import { placePinPopover, type PinPopoverPlacement } from '@/lib/maps/pin-popover-placement'

/**
 * The frame around a pin's cards on the Atlas map. It measures itself against
 * the real map and count chips, then stays inside the map (never over the
 * chips) or, when the map is too short for it (phones), opens straight under
 * the map in the page flow (user 2026-12-02). Give it a `key` per pin so each
 * pin is measured afresh.
 *
 * `containerRef`: the map's positioned wrapper; its first child is the map
 * itself. `legendRef`: the count chips, which overlay the
 * map's bottom edge from `sm` up and sit under it on phones. `px`/`py`: the
 * pin's position as percentages of the map. Horizontal placement stays
 * percentage-based, clamped 12px from each edge (w-72 = 18rem, half 9rem).
 */
export function PinPopover({
  containerRef,
  legendRef,
  px,
  py,
  title,
  closeLabel,
  onClose,
  children,
}: {
  containerRef: RefObject<HTMLDivElement | null>
  legendRef: RefObject<HTMLElement | null>
  px: number
  py: number
  title: string
  closeLabel: string
  onClose: () => void
  children: ReactNode
}) {
  const boxRef = useRef<HTMLDivElement>(null)
  const [place, setPlace] = useState<PinPopoverPlacement | null>(null)

  // Measure while hidden at overlay width; re-measure after a resize.
  useLayoutEffect(() => {
    if (place) return
    const map = containerRef.current?.firstElementChild
    const box = boxRef.current
    if (!map || !box) return
    const mapTop = map.getBoundingClientRect().top
    const mapH = map.getBoundingClientRect().height
    const legend = legendRef.current
    const legendOverlays = legend && getComputedStyle(legend).position === 'absolute'
    const areaHeight = legendOverlays ? legend.getBoundingClientRect().top - mapTop - 4 : mapH
    setPlace(placePinPopover({ areaHeight, popoverHeight: box.offsetHeight, anchorY: (py / 100) * mapH }))
  }, [place, containerRef, legendRef, py])

  useEffect(() => {
    const reset = () => setPlace(null)
    window.addEventListener('resize', reset)
    return () => window.removeEventListener('resize', reset)
  }, [])

  const inline = place?.inline === true
  return (
    <div
      ref={boxRef}
      className={cn(
        'z-20 rounded-lg border bg-card p-3 shadow-lg',
        inline ? 'relative mx-auto mt-2 w-full max-w-sm' : 'absolute w-72 max-w-[calc(100%-24px)]',
        !place && 'invisible',
      )}
      style={
        inline
          ? undefined
          : {
              left: `clamp(calc(12px + 9rem), ${px}%, calc(100% - 12px - 9rem))`,
              transform: 'translateX(-50%)',
              top: place && !place.inline ? place.top : 0,
            }
      }
    >
      <div className="mb-1 flex items-center justify-between">
        <span className="text-xs font-semibold text-muted-foreground">{title}</span>
        <button type="button" onClick={onClose} aria-label={closeLabel} className="rounded p-1 hover:bg-muted">
          <X className="size-3.5" />
        </button>
      </div>
      {children}
    </div>
  )
}
