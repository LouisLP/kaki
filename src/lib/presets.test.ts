import { describe, expect, it } from 'vitest'
import { presets } from './presets'
import { clampBezier, X_MAX, X_MIN, Y_MAX, Y_MIN } from './bezier'

describe('presets', () => {
  it('has unique names', () => {
    const names = presets.map((p) => p.name)
    expect(new Set(names).size).toBe(names.length)
  })

  it('every curve is valid: x in [0,1], y within overshoot bounds', () => {
    for (const p of presets) {
      const { bezier } = p
      expect(bezier.x1, p.name).toBeGreaterThanOrEqual(X_MIN)
      expect(bezier.x1, p.name).toBeLessThanOrEqual(X_MAX)
      expect(bezier.x2, p.name).toBeGreaterThanOrEqual(X_MIN)
      expect(bezier.x2, p.name).toBeLessThanOrEqual(X_MAX)
      expect(bezier.y1, p.name).toBeGreaterThanOrEqual(Y_MIN)
      expect(bezier.y1, p.name).toBeLessThanOrEqual(Y_MAX)
      expect(bezier.y2, p.name).toBeGreaterThanOrEqual(Y_MIN)
      expect(bezier.y2, p.name).toBeLessThanOrEqual(Y_MAX)
    }
  })

  it('every preset survives clamping unchanged (already clean values)', () => {
    for (const p of presets) {
      expect(clampBezier(p.bezier), p.name).toEqual(p.bezier)
    }
  })
})
