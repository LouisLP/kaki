# kaki — context

## Purpose

A deployed portfolio piece: a single-page cubic-bezier easing playground. Like the `me`
portfolio, the site's own craft is the point — but where `me` is restrained, kaki is a toy.

## Design doctrine

- **Playful through form**, not voice or motion: chunky rounded shapes, thick "ink" borders,
  hard-offset sticker shadows, oversized Clash Display headings, slightly tilted preset cards.
  Microcopy stays low-key.
- **Kabuki palette, vendored.** `src/styles/tokens/` is copied from `me` and may drift freely.
  Dark is the default theme; a toggle opts into light.
- **The two control handles own the two hues.** Handle 1 is kaki, handle 2 is seiji —
  in the editor, in the output string's colored numbers, everywhere. Don't reassign these.
- **The mascot is a persimmon** (kaki fruit — same word as the palette's orange). Sticker
  style: white outline, dark ink face, in both themes.

## Recorded decisions

- **One curve engine.** Only curves expressible as a single `cubic-bezier()`. No bounce,
  no elastic, no `linear()` generator, no spring physics. If that changes, it's a v2.
- **Real CSS animations.** The stage animates via an actual CSS animation using the current
  curve — the preview is exactly what the copied CSS does. No JS rAF reimplementation,
  no scrubbing. Curve edits restart the run (on release, not per pointermove).
- **Copy output is CSS only** — the `cubic-bezier(...)` string.
- **Curve state lives in the URL** (`?curve=x1,y1,x2,y2`, replaceState) so links share curves.
- **x is clamped to [0,1]** (CSS requires it); **y is clamped to [-0.6, 1.6]** so every
  bezier-representable Penner preset (back family peaks at ±0.6/1.6) fits and stays drawable.
- **The editor's y-axis is mildly compressed** (150 viewBox units per x-unit vs 100 per
  y-unit) so the overshoot range fits without the panel becoming a tower.
- **Vite + Svelte 5, no SvelteKit** — one page, no routing, static deploy to GitHub Pages
  at base `/kaki/`.
- **Tests cover pure logic only** (bezier math, URL codec, preset integrity). The UI is
  the demo; no component tests.
