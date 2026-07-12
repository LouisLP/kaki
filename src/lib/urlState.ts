/**
 * Curve <-> "?curve=x1,y1,x2,y2" codec. Pure string functions here; the
 * history.replaceState wiring lives in App.svelte.
 */

import type { Bezier } from './bezier'
import { clampBezier } from './bezier'

export const CURVE_PARAM = 'curve'

export function encodeCurve(b: Bezier): string {
  return [b.x1, b.y1, b.x2, b.y2].join(',')
}

export function decodeCurve(raw: string | null): Bezier | null {
  if (!raw)
    return null
  const parts = raw.split(',').map(Number)
  if (parts.length !== 4 || parts.some(n => !Number.isFinite(n)))
    return null
  const [x1, y1, x2, y2] = parts
  return clampBezier({ x1, y1, x2, y2 })
}
