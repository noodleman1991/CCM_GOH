import { describe, expect, it } from 'vitest'
import { placePinPopover } from '../pin-popover-placement'

describe('placePinPopover', () => {
  it('opens under the map when the card is taller than the map area', () => {
    expect(placePinPopover({ areaHeight: 180, popoverHeight: 220, anchorY: 90 })).toEqual({ inline: true })
  })

  it('goes below the pin when there is room', () => {
    expect(placePinPopover({ areaHeight: 500, popoverHeight: 200, anchorY: 100 })).toEqual({ inline: false, top: 114 })
  })

  it('goes above a pin near the bottom instead of running past the map', () => {
    const p = placePinPopover({ areaHeight: 500, popoverHeight: 200, anchorY: 420 })
    expect(p).toEqual({ inline: false, top: 206 })
  })

  it('stays inside the area when neither side has room', () => {
    const p = placePinPopover({ areaHeight: 260, popoverHeight: 200, anchorY: 130 })
    expect(p.inline).toBe(false)
    if (!p.inline) {
      expect(p.top).toBeGreaterThanOrEqual(8)
      expect(p.top + 200).toBeLessThanOrEqual(252)
    }
  })
})
