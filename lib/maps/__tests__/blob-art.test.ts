import { describe, expect, it } from 'vitest'
import { blur, contours, curveD, distanceTo, fillRings, makeField, type Frame } from '../blob-art'
import { ringArea, type Ring } from '../smooth-geometry'
import { REGION_CODES } from '../region-codes'
import geometry from '@/components/maps/region-geometry-soft.json'

const F: Frame = { x: 0, y: 0, w: 60, h: 60, scale: 2 }
const square: Ring = [[20, 20], [40, 20], [40, 40], [20, 40]]
const area = (rings: Ring[]) => rings.reduce((s, r) => s + Math.abs(ringArea(r)), 0)

describe('blob-art', () => {
  it('traces a filled shape back to about its own area', () => {
    const field = makeField(F)
    fillRings(field, F, [square])
    const rings = contours(field, F, 0.5)
    expect(rings).toHaveLength(1)
    expect(area(rings)).toBeGreaterThan(380)
    expect(area(rings)).toBeLessThan(440)
  })

  it('leaves holes as their own rings', () => {
    const field = makeField(F)
    fillRings(field, F, [square, [[26, 26], [34, 26], [34, 34], [26, 34]]])
    expect(contours(field, F, 0.5)).toHaveLength(2)
  })

  it('rounds corners off', () => {
    const field = makeField(F)
    fillRings(field, F, [square])
    const pts = contours(blur(field, F, 3), F, 0.5).flat()
    expect(Math.min(...pts.map(([x, y]) => Math.hypot(x - 20, y - 20)))).toBeGreaterThan(1)
  })

  it('measures distance in map units', () => {
    const field = makeField(F)
    fillRings(field, F, [square])
    const d = distanceTo(field, F, 0.5)
    expect(d.data[60 * d.w + 100]).toBeCloseTo(10, 0) // (50, 30): 10 right of the square
  })

  it('writes smooth closed curves', () => {
    expect(curveD([square])).toMatch(/^M[\d.,]+(Q[\d.,]+ [\d.,]+){4}Z$/)
  })
})

describe('the committed map art', () => {
  it('has land, a puddle and a framing box for every region, flat curves only', () => {
    for (const code of REGION_CODES) {
      const r = geometry.regions[code]
      expect(r.d, code).toMatch(/^M.*Z$/)
      expect(r.puddle, code).toMatch(/^M.*Z$/)
      expect(r.focus, code).toHaveLength(4)
    }
  })

  it('stays light enough to ship to the browser', () => {
    expect(JSON.stringify(geometry).length).toBeLessThan(125_000)
  })
})
