import { describe, expect, it } from 'vitest'
import { parseD, rdpRing, ringArea, type Ring } from '../smooth-geometry'

describe('parseD', () => {
  it('reads M/L/Z multi-ring path data and drops degenerate sub-paths', () => {
    const rings = parseD('M0,0L10,0L10,10L0,10ZM0,0L1,1Z')
    expect(rings).toEqual([[[0, 0], [10, 0], [10, 10], [0, 10]]])
  })
})

describe('ringArea', () => {
  it('computes the shoelace area', () => {
    expect(Math.abs(ringArea([[0, 0], [10, 0], [10, 10], [0, 10]]))).toBe(100)
  })
})

describe('rdpRing', () => {
  it('removes collinear points but keeps corners', () => {
    const ring: Ring = [[0, 0], [5, 0], [10, 0], [10, 10], [0, 10]]
    const out = rdpRing(ring, 0.5)
    expect(out.length).toBeLessThan(ring.length)
    expect(out).toContainEqual([10, 10])
  })
})
