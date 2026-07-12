/**
 * The one shared piece of state: current curve, preview property, duration,
 * and a replay token the stage keys on to restart its CSS animation.
 */

import type { Bezier } from './bezier'
import { clamp, clampBezier, DEFAULT_BEZIER, round2, toCss, X_MAX, X_MIN, Y_MAX, Y_MIN } from './bezier'

export type PreviewProperty = 'move' | 'scale' | 'spin' | 'fade'

export const PREVIEW_PROPERTIES: PreviewProperty[] = ['move', 'scale', 'spin', 'fade']

class Playground {
  x1 = $state(DEFAULT_BEZIER.x1)
  y1 = $state(DEFAULT_BEZIER.y1)
  x2 = $state(DEFAULT_BEZIER.x2)
  y2 = $state(DEFAULT_BEZIER.y2)

  property = $state<PreviewProperty>('move')
  durationMs = $state(800)
  replayToken = $state(0)

  get bezier(): Bezier {
    return { x1: this.x1, y1: this.y1, x2: this.x2, y2: this.y2 }
  }

  get css(): string {
    return toCss(this.bezier)
  }

  replay() {
    this.replayToken += 1
  }

  setCurve(b: Bezier, options: { replay?: boolean } = {}) {
    const c = clampBezier(b)
    this.x1 = c.x1
    this.y1 = c.y1
    this.x2 = c.x2
    this.y2 = c.y2
    if (options.replay)
this.replay()
  }

  /** Live drag updates — clamped and snapped, no replay until release. */
  setHandle(which: 1 | 2, x: number, y: number) {
    const cx = clamp(round2(x), X_MIN, X_MAX)
    const cy = clamp(round2(y), Y_MIN, Y_MAX)
    if (which === 1) {
      this.x1 = cx
      this.y1 = cy
    }
 else {
      this.x2 = cx
      this.y2 = cy
    }
  }

  nudgeHandle(which: 1 | 2, dx: number, dy: number) {
    if (which === 1)
this.setHandle(1, this.x1 + dx, this.y1 + dy)
    else this.setHandle(2, this.x2 + dx, this.y2 + dy)
  }
}

export const playground = new Playground()
