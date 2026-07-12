# kaki 🟠

An easing playground. Drag a cubic-bezier curve, watch a persimmon act it out, steal the CSS.

**Stack:** Svelte 5 (runes) + Vite + TypeScript. No framework beyond that — it's one page.

## Develop

```sh
npm install
npm run dev
```

## Test & build

```sh
npm test        # vitest — pure logic only (bezier math, URL codec, presets)
npm run check   # svelte-check + tsc
npm run build   # static site in dist/, base path /kaki/
```

## How it fits together

- `src/lib/bezier.ts` — curve type, clamping, CSS string formatting. Pure.
- `src/lib/presets.ts` — every curve a single cubic-bezier can express (CSS keywords + Penner families). Bounce/elastic are deliberately absent; they'd need `linear()`.
- `src/lib/urlState.ts` — `?curve=x1,y1,x2,y2` codec, so every curve is a shareable link.
- `src/lib/playground.svelte.ts` — the one shared state object (runes class).
- `src/components/` — editor, stage, pickers. The stage animates with a **real CSS animation** using the current curve: the preview is literally what the copied CSS does.
- `src/styles/tokens/` — the **Kabuki** color system (sumi/kaki/seiji), vendored from the [`me`](https://github.com/LouisLP/me) project.

## Typography

Headings are set in [Clash Display](https://www.fontshare.com/fonts/clash-display) by the Indian Type Foundry, self-hosted under the ITF Free Font License.
