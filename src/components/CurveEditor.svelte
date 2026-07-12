<script lang='ts'>
  import { playground } from '../lib/playground.svelte'

  // Curve space -> viewBox space. Y is mildly compressed (SX 150 vs SY 100)
  // so the overshoot range fits without making the panel a skyscraper.
  const SX = 150
  const SY = 100
  const M = 24
  const Y_TOP = 1.65
  const Y_BOT = -0.65
  const W = SX + M * 2
  const H = (Y_TOP - Y_BOT) * SY + M * 2

  const px = (x: number) => M + x * SX
  const py = (y: number) => M + (Y_TOP - y) * SY

  let svgEl: SVGSVGElement
  let dragging: 1 | 2 | null = $state(null)

  const curvePath = $derived(
    `M ${px(0)} ${py(0)} C ${px(playground.x1)} ${py(playground.y1)}, ${px(playground.x2)} ${py(playground.y2)}, ${px(1)} ${py(1)}`,
  )

  function toCurveSpace(event: PointerEvent) {
    const rect = svgEl.getBoundingClientRect()
    const vx = ((event.clientX - rect.left) / rect.width) * W
    const vy = ((event.clientY - rect.top) / rect.height) * H
    return { x: (vx - M) / SX, y: Y_TOP - (vy - M) / SY }
  }

  function startDrag(which: 1 | 2, event: PointerEvent) {
    dragging = which
    ;(event.currentTarget as Element).setPointerCapture(event.pointerId)
  }

  function drag(which: 1 | 2, event: PointerEvent) {
    if (dragging !== which)
      return
    const { x, y } = toCurveSpace(event)
    playground.setHandle(which, x, y)
  }

  function endDrag(which: 1 | 2) {
    if (dragging !== which)
      return
    dragging = null
    playground.replay()
  }

  function handleKey(which: 1 | 2, event: KeyboardEvent) {
    const step = event.shiftKey ? 0.1 : 0.01
    const moves: Record<string, [number, number]> = {
      ArrowLeft: [-step, 0],
      ArrowRight: [step, 0],
      ArrowUp: [0, step],
      ArrowDown: [0, -step],
    }
    const move = moves[event.key]
    if (move) {
      event.preventDefault()
      playground.nudgeHandle(which, move[0], move[1])
    }
    else if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault()
      playground.replay()
    }
  }

  const handles = $derived([
    { which: 1 as const, x: playground.x1, y: playground.y1, from: { x: 0, y: 0 }, tone: 'kaki' },
    { which: 2 as const, x: playground.x2, y: playground.y2, from: { x: 1, y: 1 }, tone: 'seiji' },
  ])
</script>

<div class='editor'>
  <svg
    bind:this={svgEl}
    viewBox='0 0 {W} {H}'
    role='group'
    aria-label='Cubic bezier curve editor. Two draggable control points shape the easing curve.'
  >
    <defs>
      <linearGradient id='curve-gradient' x1='0%' y1='100%' x2='100%' y2='0%'>
        <stop offset='0%' stop-color='var(--color-accent-default)' />
        <stop offset='100%' stop-color='var(--color-secondary-default)' />
      </linearGradient>
    </defs>

    <!-- unit square: where a well-behaved curve lives -->
    <rect class='plot' x={px(0)} y={py(1)} width={SX} height={SY} rx='4' />
    {#each [0.25, 0.5, 0.75] as f (f)}
      <line class='gridline' x1={px(f)} y1={py(1)} x2={px(f)} y2={py(0)} />
      <line class='gridline' x1={px(0)} y1={py(f)} x2={px(1)} y2={py(f)} />
    {/each}

    <!-- linear reference -->
    <line class='linear-ref' x1={px(0)} y1={py(0)} x2={px(1)} y2={py(1)} />

    <!-- the curve -->
    <path class='curve' d={curvePath} />

    <!-- handle arms + endpoints -->
    {#each handles as h (h.which)}
      <line class='arm {h.tone}' x1={px(h.from.x)} y1={py(h.from.y)} x2={px(h.x)} y2={py(h.y)} />
      <rect class='endpoint' x={px(h.from.x) - 4.5} y={py(h.from.y) - 4.5} width='9' height='9' rx='2' />
    {/each}

    {#each handles as h (h.which)}
      <circle
        class='handle {h.tone}'
        class:dragging={dragging === h.which}
        cx={px(h.x)}
        cy={py(h.y)}
        r='11'
        tabindex='0'
        role='slider'
        aria-label='Control point {h.which}'
        aria-valuemin='0'
        aria-valuemax='1'
        aria-valuenow={h.x}
        aria-valuetext='x {h.x}, y {h.y}. Arrow keys to adjust, Enter to replay.'
        onpointerdown={e => startDrag(h.which, e)}
        onpointermove={e => drag(h.which, e)}
        onpointerup={() => endDrag(h.which)}
        onpointercancel={() => endDrag(h.which)}
        onkeydown={e => handleKey(h.which, e)}
      />
    {/each}
  </svg>
</div>

<style>
  .editor {
    background: var(--color-bg-surface);
    border: var(--border-width-chunky) solid var(--color-border-ink);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-sticker);
    padding: var(--space-md);
    display: grid;
    align-content: center;
  }

  svg {
    width: 100%;
    height: auto;
    touch-action: none;
    user-select: none;
  }

  .plot {
    fill: var(--color-bg-canvas);
    stroke: var(--color-border-default);
    stroke-width: 1.5;
  }

  .gridline {
    stroke: var(--color-border-subtle);
    stroke-width: 1;
  }

  .linear-ref {
    stroke: var(--color-text-muted);
    stroke-width: 1.5;
    stroke-dasharray: 5 6;
    stroke-linecap: round;
    opacity: 0.6;
  }

  .curve {
    fill: none;
    stroke: url(#curve-gradient);
    stroke-width: 5;
    stroke-linecap: round;
  }

  .arm {
    stroke-width: 2.5;
    opacity: 0.75;
  }

  .arm.kaki {
    stroke: var(--color-accent-default);
  }

  .arm.seiji {
    stroke: var(--color-secondary-default);
  }

  .endpoint {
    fill: var(--color-text-primary);
  }

  .handle {
    stroke: var(--color-mascot-outline);
    stroke-width: 3;
    cursor: grab;
    transition: r var(--duration-fast) var(--ease-out);
  }

  .handle:hover {
    r: 13;
  }

  .handle.dragging {
    cursor: grabbing;
    r: 14;
  }

  .handle.kaki {
    fill: var(--color-accent-default);
  }

  .handle.seiji {
    fill: var(--color-secondary-default);
  }

  /* suppress the UA ring for pointer focus; keyboard focus gets a fat stroke */
  .handle:focus {
    outline: none;
  }

  .handle:focus-visible {
    stroke: var(--color-focus-ring);
    stroke-width: 4;
  }
</style>
