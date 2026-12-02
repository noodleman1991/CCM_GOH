/**
 * Ring helpers for the build-time map geometry (scripts/build-region-map.ts and
 * lib/maps/blob-art.ts): path parsing, area, simplification. Pure functions.
 */

export type Ring = [number, number][]

/** Parse "M…L…Z"-only path data (1-decimal coords) into rings. Subpaths with
 *  fewer than 3 points are dropped — they can't enclose area. */
export function parseD(d: string): Ring[] {
  const rings: Ring[] = []
  for (const chunk of d.split('M').filter(Boolean)) {
    const body = chunk.replace(/Z\s*$/i, '')
    const pts = body
      .split('L')
      .map((p) => p.split(',').map(Number) as [number, number])
      .filter((p) => p.length === 2 && p.every(Number.isFinite))
    if (pts.length >= 3) rings.push(pts)
  }
  return rings
}

/** Signed shoelace area (viewBox units²). */
export function ringArea(ring: Ring): number {
  let a = 0
  for (let i = 0; i < ring.length; i++) {
    const [x1, y1] = ring[i]
    const [x2, y2] = ring[(i + 1) % ring.length]
    a += x1 * y2 - x2 * y1
  }
  return a / 2
}

function perpDist(p: [number, number], a: [number, number], b: [number, number]): number {
  const dx = b[0] - a[0]
  const dy = b[1] - a[1]
  const len = Math.hypot(dx, dy)
  if (len === 0) return Math.hypot(p[0] - a[0], p[1] - a[1])
  return Math.abs(dy * p[0] - dx * p[1] + b[0] * a[1] - b[1] * a[0]) / len
}

/** Ramer–Douglas–Peucker simplification on an open polyline. */
export function rdp(pts: Ring, tol: number): Ring {
  if (pts.length < 3) return pts
  let maxD = 0
  let idx = 0
  for (let i = 1; i < pts.length - 1; i++) {
    const d = perpDist(pts[i], pts[0], pts[pts.length - 1])
    if (d > maxD) {
      maxD = d
      idx = i
    }
  }
  if (maxD <= tol) return [pts[0], pts[pts.length - 1]]
  const left = rdp(pts.slice(0, idx + 1), tol)
  const right = rdp(pts.slice(idx), tol)
  return left.slice(0, -1).concat(right)
}

/** RDP for a CLOSED ring: close it for the pass, then reopen. */
export function rdpRing(ring: Ring, tol: number): Ring {
  const closed = ring.concat([ring[0]])
  const out = rdp(closed, tol)
  out.pop()
  return out
}
