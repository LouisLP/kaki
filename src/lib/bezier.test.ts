import { describe, expect, it } from 'vitest'
import { bezierEquals, clampBezier, round2, toCss, X_MAX, X_MIN, Y_MAX, Y_MIN } from './bezier'

describe('toCss', () => {
  it('formats a curve as a CSS cubic-bezier string', () => {
    expect(toCss({ x1: 0.22, y1: 1, x2: 0.36, y2: 1 })).toBe('cubic-bezier(0.22, 1, 0.36, 1)')
  })

  it('drops trailing zeros and keeps negative overshoot values', () => {
    expect(toCss({ x1: 0.36, y1: 0, x2: 0.66, y2: -0.56 })).toBe('cubic-bezier(0.36, 0, 0.66, -0.56)')
  })

  it('rounds float noise to 3 decimals', () => {
    expect(toCss({ x1: 0.1 + 0.2, y1: 0, x2: 1, y2: 1 })).toBe('cubic-bezier(0.3, 0, 1, 1)')
  })
})

describe('clampBezier', () => {
  it('clamps x into [0,1] and y into overshoot bounds', () => {
    const clamped = clampBezier({ x1: -2, y1: 99, x2: 2, y2: -99 })
    expect(clamped).toEqual({ x1: X_MIN, y1: Y_MAX, x2: X_MAX, y2: Y_MIN })
  })

  it('snaps values to 2 decimals', () => {
    expect(clampBezier({ x1: 0.12345, y1: 0.6789, x2: 1, y2: 1 })).toEqual({
      x1: 0.12,
      y1: 0.68,
      x2: 1,
      y2: 1,
    })
  })
})

describe('round2', () => {
  it('rounds to hundredths', () => {
    expect(round2(0.005)).toBe(0.01)
    expect(round2(-0.554)).toBe(-0.55)
  })
})

describe('bezierEquals', () => {
  it('treats values within epsilon as equal', () => {
    expect(bezierEquals({ x1: 0.22, y1: 1, x2: 0.36, y2: 1 }, { x1: 0.221, y1: 1, x2: 0.36, y2: 1 })).toBe(true)
  })

  it('treats values beyond epsilon as different', () => {
    expect(bezierEquals({ x1: 0.22, y1: 1, x2: 0.36, y2: 1 }, { x1: 0.3, y1: 1, x2: 0.36, y2: 1 })).toBe(false)
  })
})
