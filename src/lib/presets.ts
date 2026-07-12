import type { Bezier } from './bezier'

export interface Preset {
  name: string
  bezier: Bezier
}

function preset(name: string, x1: number, y1: number, x2: number, y2: number): Preset {
  return {
    name,
    bezier: { x1, y1, x2, y2 },
  }
}

/**
 * Every curve that fits a single cubic-bezier: the CSS keywords plus the
 * Penner families (values from easings.net). Bounce/elastic are deliberately
 * absent — they need linear(), a second engine this playground doesn't have.
 */
export const presets: Preset[] = [
  // CSS keywords
  preset('linear', 0, 0, 1, 1),
  preset('ease', 0.25, 0.1, 0.25, 1),
  preset('ease-in', 0.42, 0, 1, 1),
  preset('ease-out', 0, 0, 0.58, 1),
  preset('ease-in-out', 0.42, 0, 0.58, 1),

  // sine
  preset('in-sine', 0.12, 0, 0.39, 0),
  preset('out-sine', 0.61, 1, 0.88, 1),
  preset('in-out-sine', 0.37, 0, 0.63, 1),

  // quad
  preset('in-quad', 0.11, 0, 0.5, 0),
  preset('out-quad', 0.5, 1, 0.89, 1),
  preset('in-out-quad', 0.45, 0, 0.55, 1),

  // cubic
  preset('in-cubic', 0.32, 0, 0.67, 0),
  preset('out-cubic', 0.33, 1, 0.68, 1),
  preset('in-out-cubic', 0.65, 0, 0.35, 1),

  // quart
  preset('in-quart', 0.5, 0, 0.75, 0),
  preset('out-quart', 0.25, 1, 0.5, 1),
  preset('in-out-quart', 0.76, 0, 0.24, 1),

  // quint
  preset('in-quint', 0.64, 0, 0.78, 0),
  preset('out-quint', 0.22, 1, 0.36, 1),
  preset('in-out-quint', 0.83, 0, 0.17, 1),

  // expo
  preset('in-expo', 0.7, 0, 0.84, 0),
  preset('out-expo', 0.16, 1, 0.3, 1),
  preset('in-out-expo', 0.87, 0, 0.13, 1),

  // circ
  preset('in-circ', 0.55, 0, 1, 0.45),
  preset('out-circ', 0, 0.55, 0.45, 1),
  preset('in-out-circ', 0.85, 0, 0.15, 1),

  // back — the overshooters
  preset('in-back', 0.36, 0, 0.66, -0.56),
  preset('out-back', 0.34, 1.56, 0.64, 1),
  preset('in-out-back', 0.68, -0.6, 0.32, 1.6),
]
