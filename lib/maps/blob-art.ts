/**
 * Build-time "cover art" geometry: turns projected land rings into the brand's
 * illustrated map — coastlines melted into blobs, ocean bands that swell and
 * narrow like hand-drawn contours, and one white "puddle" per region.
 *
 * Works on a raster field rather than on the outlines themselves: blurring and
 * re-thresholding rounds BOTH headlands and bays (corner-cutting only ever
 * rounds outward corners), and lets nearby islands melt into one shape.
 * Deterministic. Run by scripts/build-region-map.ts, never in the browser.
 */
import { rdpRing, ringArea, type Ring } from './smooth-geometry'

export type Field = { data: Float32Array; w: number; h: number }
export type Frame = { x: number; y: number; w: number; h: number; scale: number }

export const makeField = (f: Frame, fill = 0): Field => {
  const w = Math.round(f.w * f.scale) + 1
  const h = Math.round(f.h * f.scale) + 1
  return { data: new Float32Array(w * h).fill(fill), w, h }
}

/** Even-odd scanline fill of rings (viewBox units) with `value`. */
export function fillRings(field: Field, f: Frame, rings: Ring[], value = 1): void {
  for (let row = 0; row < field.h; row++) {
    const y = f.y + (row + 0.001) / f.scale
    const xs: number[] = []
    for (const ring of rings) {
      for (let i = 0; i < ring.length; i++) {
        const [x1, y1] = ring[i]
        const [x2, y2] = ring[(i + 1) % ring.length]
        if (y1 <= y !== y2 <= y) xs.push(x1 + ((y - y1) / (y2 - y1)) * (x2 - x1))
      }
    }
    xs.sort((a, b) => a - b)
    for (let i = 0; i + 1 < xs.length; i += 2) {
      const a = Math.max(0, Math.ceil((xs[i] - f.x) * f.scale))
      const b = Math.min(field.w - 1, Math.floor((xs[i + 1] - f.x) * f.scale))
      for (let col = a; col <= b; col++) field.data[row * field.w + col] = value
    }
  }
}

function boxPass(src: Float32Array, dst: Float32Array, w: number, h: number, r: number): void {
  const n = 2 * r + 1
  for (let y = 0; y < h; y++) {
    const o = y * w
    let sum = 0
    for (let k = -r; k <= r; k++) sum += src[o + Math.min(w - 1, Math.max(0, k))]
    for (let x = 0; x < w; x++) {
      dst[o + x] = sum / n
      sum += src[o + Math.min(w - 1, x + r + 1)] - src[o + Math.max(0, x - r)]
    }
  }
}

function transpose(src: Float32Array, dst: Float32Array, w: number, h: number): void {
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) dst[x * h + y] = src[y * w + x]
}

/** Gaussian blur (three box passes), sigma in viewBox units. */
export function blur(field: Field, f: Frame, sigma: number): Field {
  const { w, h } = field
  const r = Math.max(1, Math.round((Math.sqrt(4 * (sigma * f.scale) ** 2 + 1) - 1) / 2))
  let a = Float32Array.from(field.data)
  let b = new Float32Array(a.length)
  for (let i = 0; i < 3; i++) { boxPass(a, b, w, h, r); [a, b] = [b, a] }
  transpose(a, b, w, h); [a, b] = [b, a]
  for (let i = 0; i < 3; i++) { boxPass(a, b, h, w, r); [a, b] = [b, a] }
  transpose(a, b, h, w)
  return { data: b, w, h }
}

/** Distance (viewBox units) to the nearest cell where field > threshold. */
export function distanceTo(field: Field, f: Frame, threshold: number): Field {
  const { w, h } = field
  const out = new Float32Array(w * h)
  for (let i = 0; i < out.length; i++) out[i] = field.data[i] > threshold ? 0 : 1e6
  const D = Math.SQRT2
  const relax = (i: number, j: number, c: number) => { if (out[j] + c < out[i]) out[i] = out[j] + c }
  for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
    const i = y * w + x
    if (x) relax(i, i - 1, 1)
    if (y) { relax(i, i - w, 1); if (x) relax(i, i - w - 1, D); if (x < w - 1) relax(i, i - w + 1, D) }
  }
  for (let y = h - 1; y >= 0; y--) for (let x = w - 1; x >= 0; x--) {
    const i = y * w + x
    if (x < w - 1) relax(i, i + 1, 1)
    if (y < h - 1) { relax(i, i + w, 1); if (x < w - 1) relax(i, i + w + 1, D); if (x) relax(i, i + w - 1, D) }
  }
  for (let i = 0; i < out.length; i++) out[i] /= f.scale
  return { data: out, w, h }
}

/** Slow deterministic wobble in about [-1, 1] — makes band widths hand-drawn. */
export function wobble(x: number, y: number, period: number, seed: number): number {
  const k = (2 * Math.PI) / period
  return (
    (Math.sin(k * (x + 0.35 * y) + seed) +
      Math.sin(k * 0.83 * (y - 0.4 * x) + seed * 2.1) +
      0.6 * Math.sin(k * 1.7 * (0.8 * x + y) + seed * 3.7)) / 2.6
  )
}

/** New field from a per-cell function of (index, x, y in viewBox units). */
export function mapField(like: Field, f: Frame, fn: (i: number, x: number, y: number) => number): Field {
  const data = new Float32Array(like.data.length)
  for (let y = 0; y < like.h; y++) for (let x = 0; x < like.w; x++) {
    const i = y * like.w + x
    data[i] = fn(i, f.x + x / f.scale, f.y + y / f.scale)
  }
  return { data, w: like.w, h: like.h }
}

/** Closed iso-lines of `field` at `level` (marching squares); the grid edge counts as outside. */
export function contours(field: Field, f: Frame, level: number): Ring[] {
  const { w, h, data } = field
  const at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? -1e-3 : data[y * w + x] - level)
  // Edge ids: horizontal edge right of (x,y) = 2i, vertical edge below = 2i+1 (on a padded grid).
  const W = w + 2
  const id = (x: number, y: number, v: 0 | 1) => 2 * ((y + 1) * W + (x + 1)) + v
  const pt = new Map<number, [number, number]>()
  const next = new Map<number, number>()
  const cross = (x: number, y: number, v: 0 | 1): number => {
    const key = id(x, y, v)
    if (!pt.has(key)) {
      const a = at(x, y)
      const b = v ? at(x, y + 1) : at(x + 1, y)
      const t = a / (a - b)
      pt.set(key, [f.x + (x + (v ? 0 : t)) / f.scale, f.y + (y + (v ? t : 0)) / f.scale])
    }
    return key
  }
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const c =
      (at(x, y) > 0 ? 8 : 0) | (at(x + 1, y) > 0 ? 4 : 0) | (at(x + 1, y + 1) > 0 ? 2 : 0) | (at(x, y + 1) > 0 ? 1 : 0)
    if (c === 0 || c === 15) continue
    const T = () => cross(x, y, 0), B = () => cross(x, y + 1, 0), L = () => cross(x, y, 1), R = () => cross(x + 1, y, 1)
    const seg = (a: number, b: number) => next.set(a, b)
    // Inside kept on the right-hand side of travel, so ends always join up.
    switch (c) {
      case 1: seg(B(), L()); break
      case 2: seg(R(), B()); break
      case 3: seg(R(), L()); break
      case 4: seg(T(), R()); break
      case 5: seg(T(), R()); seg(B(), L()); break
      case 6: seg(T(), B()); break
      case 7: seg(T(), L()); break
      case 8: seg(L(), T()); break
      case 9: seg(B(), T()); break
      case 10: seg(L(), T()); seg(R(), B()); break
      case 11: seg(R(), T()); break
      case 12: seg(L(), R()); break
      case 13: seg(B(), R()); break
      case 14: seg(L(), B()); break
    }
  }
  const rings: Ring[] = []
  while (next.size) {
    const start = next.keys().next().value as number
    const ring: Ring = []
    let k: number | undefined = start
    while (k !== undefined && next.has(k)) {
      ring.push(pt.get(k)!)
      const n: number = next.get(k)!
      next.delete(k)
      k = n
    }
    if (ring.length >= 3) rings.push(ring)
  }
  return rings
}

const r1 = (n: number) => Math.round(n * 10) / 10

/** Rings → absolute M/Q/Z path data: a smooth closed B-spline through the
 *  simplified outline, so the curve stays round at any zoom. */
export function curveD(rings: Ring[], { tolerance = 0.3, minArea = 3 } = {}): string {
  let d = ''
  for (const raw of rings) {
    if (Math.abs(ringArea(raw)) < minArea) continue
    const p = rdpRing(raw, tolerance)
    if (p.length < 3) continue
    const mid = (a: [number, number], b: [number, number]) => `${r1((a[0] + b[0]) / 2)},${r1((a[1] + b[1]) / 2)}`
    d += `M${mid(p[p.length - 1], p[0])}`
    for (let i = 0; i < p.length; i++) d += `Q${r1(p[i][0])},${r1(p[i][1])} ${mid(p[i], p[(i + 1) % p.length])}`
    d += 'Z'
  }
  return d
}
