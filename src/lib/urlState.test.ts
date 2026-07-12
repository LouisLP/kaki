import { describe, expect, it } from 'vitest'
import { Y_MAX } from './bezier'
import { decodeCurve, encodeCurve } from './urlState'

describe('encodeCurve / decodeCurve', () => {
  it('round-trips a curve', () => {
    const curve = { x1: 0.22, y1: 1, x2: 0.36, y2: 1 }
    expect(decodeCurve(encodeCurve(curve))).toEqual(curve)
  })

  it('round-trips overshoot values', () => {
    const curve = { x1: 0.34, y1: 1.56, x2: 0.64, y2: 1 }
    expect(decodeCurve(encodeCurve(curve))).toEqual(curve)
  })

  it('rejects missing or malformed input', () => {
    expect(decodeCurve(null)).toBeNull()
    expect(decodeCurve('')).toBeNull()
    expect(decodeCurve('0.1,0.2,0.3')).toBeNull()
    expect(decodeCurve('a,b,c,d')).toBeNull()
    expect(decodeCurve('0.1,0.2,0.3,Infinity')).toBeNull()
  })

  it('clamps hostile values instead of importing them', () => {
    expect(decodeCurve('5,999,-5,-999')).toEqual({ x1: 1, y1: Y_MAX, x2: 0, y2: -0.6 })
  })
})
