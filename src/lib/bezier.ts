/**
 * Cubic-bezier easing values and their CSS representation.
 * Pure — no DOM, fully unit-testable.
 */

export interface Bezier {
  x1: number
  y1: number
  x2: number
  y2: number
}

/** CSS requires x in [0,1]; y may overshoot. We cap y so curves stay drawable. */
export const X_MIN = 0
export const X_MAX = 1
export const Y_MIN = -0.6
export const Y_MAX = 1.6

export const DEFAULT_BEZIER: Bezier = { x1: 0.22, y1: 1, x2: 0.36, y2: 1 }

export function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value))
}

/** Snap to 2 decimals — keyboard steps and drag both land on clean values. */
export function round2(value: number): number {
  return Math.round(value * 100) / 100
}

export function clampBezier(b: Bezier): Bezier {
  return {
    x1: clamp(round2(b.x1), X_MIN, X_MAX),
    y1: clamp(round2(b.y1), Y_MIN, Y_MAX),
    x2: clamp(round2(b.x2), X_MIN, X_MAX),
    y2: clamp(round2(b.y2), Y_MIN, Y_MAX),
  }
}

/** "0.22" not "0.220", "1" not "1.00" — the string people paste into CSS. */
export function formatNumber(value: number): string {
  return String(Number(value.toFixed(3)))
}

export function toCss(b: Bezier): string {
  return `cubic-bezier(${formatNumber(b.x1)}, ${formatNumber(b.y1)}, ${formatNumber(b.x2)}, ${formatNumber(b.y2)})`
}

export function bezierEquals(a: Bezier, b: Bezier, epsilon = 0.005): boolean {
  return (
    Math.abs(a.x1 - b.x1) < epsilon
    && Math.abs(a.y1 - b.y1) < epsilon
    && Math.abs(a.x2 - b.x2) < epsilon
    && Math.abs(a.y2 - b.y2) < epsilon
  )
}
