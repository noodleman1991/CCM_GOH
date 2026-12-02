/**
 * Where the Atlas pin popover goes (user 2026-12-02: the card hung off the
 * bottom of the map and covered the count chips under it).
 *
 * All numbers are pixels measured on the page:
 * - `areaHeight`: the part of the map the card may cover — the map's height
 *   minus the band the count chips sit in when they overlay the map.
 * - `popoverHeight`: the card's height at its overlay width.
 * - `anchorY`: the clicked pin's distance from the top of the map.
 *
 * Returns `{ inline: true }` when the card can't fit inside that area at all
 * (short phone maps): it then opens in the page flow straight under the map,
 * covering nothing. Otherwise a `top` that keeps it inside the area: below
 * the pin if there's room, else above it, else as close to the pin as fits.
 * Pure.
 */
export type PinPopoverPlacement = { inline: true } | { inline: false; top: number }

export function placePinPopover({
  areaHeight,
  popoverHeight,
  anchorY,
  margin = 8,
  gap = 14,
}: {
  areaHeight: number
  popoverHeight: number
  anchorY: number
  margin?: number
  gap?: number
}): PinPopoverPlacement {
  const maxTop = areaHeight - margin - popoverHeight
  if (maxTop < margin) return { inline: true }

  const below = anchorY + gap
  if (below <= maxTop) return { inline: false, top: below }

  const above = anchorY - gap - popoverHeight
  if (above >= margin) return { inline: false, top: above }

  const centred = anchorY - popoverHeight / 2
  return { inline: false, top: Math.min(Math.max(centred, margin), maxTop) }
}
