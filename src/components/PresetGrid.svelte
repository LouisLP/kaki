<script lang='ts'>
  import type { Preset } from '../lib/presets'
  import { bezierEquals } from '../lib/bezier'
  import { playground } from '../lib/playground.svelte'
  import { presets } from '../lib/presets'

  // mini-thumb coordinate mapping (y compressed like the main editor)
  const tx = (x: number) => 8 + x * 48
  const ty = (y: number) => 49 - y * 30

  const thumbPath = (p: Preset) =>
    `M ${tx(0)} ${ty(0)} C ${tx(p.bezier.x1)} ${ty(p.bezier.y1)}, ${tx(p.bezier.x2)} ${ty(p.bezier.y2)}, ${tx(1)} ${ty(1)}`

  function apply(p: Preset) {
    playground.setCurve(p.bezier, { replay: true })
  }
</script>

<section aria-labelledby='presets-heading'>
  <h2 id='presets-heading'>the sticker sheet</h2>
  <p class='hint'>peel one off — every preset snaps into the editor.</p>
  <ul>
    {#each presets as p (p.name)}
      <li>
        <button class:active={bezierEquals(p.bezier, playground.bezier)} onclick={() => apply(p)}>
          <svg viewBox='0 0 64 68' aria-hidden='true'>
            <path d={thumbPath(p)} />
            <circle class='dot' cx={tx(0)} cy={ty(0)} r='3' />
            <circle class='dot' cx={tx(1)} cy={ty(1)} r='3' />
          </svg>
          <span>{p.name}</span>
        </button>
      </li>
    {/each}
  </ul>
</section>

<style>
  section {
    margin-block-start: var(--space-2xl);
  }

  h2 {
    font-size: var(--font-size-2xl);
    font-weight: var(--font-weight-bold);
  }

  .hint {
    color: var(--color-text-secondary);
    margin-block: var(--space-2xs) var(--space-lg);
  }

  ul {
    list-style: none;
    padding: 0;
    display: grid;
    gap: var(--space-md);
    grid-template-columns: repeat(auto-fill, minmax(min(9.5rem, 100%), 1fr));
  }

  button {
    width: 100%;
    display: grid;
    justify-items: center;
    gap: var(--space-2xs);
    padding: var(--space-md) var(--space-sm);
    background: var(--color-bg-surface);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-lg);
    font-family: var(--font-heading);
    font-weight: var(--font-weight-medium);
    font-size: var(--font-size-sm);
    transition:
      rotate var(--duration-normal) var(--ease-out),
      translate var(--duration-fast) var(--ease-out),
      box-shadow var(--duration-fast) var(--ease-out),
      background-color var(--duration-fast) var(--ease-out);
  }

  /* sticker-sheet scatter: every card sits slightly off-axis */
  li:nth-child(3n) button {
    rotate: 1.2deg;
  }

  li:nth-child(3n + 1) button {
    rotate: -1deg;
  }

  li:nth-child(5n) button {
    rotate: 1.8deg;
  }

  button:hover {
    rotate: 0deg;
    translate: 0 -3px;
    box-shadow: var(--shadow-sticker-sm);
    background: var(--color-bg-surface-raised);
  }

  button.active {
    background: var(--color-accent-subtle-bg);
    border-color: var(--color-accent-default);
    box-shadow: var(--shadow-sticker-sm);
  }

  svg {
    width: 3.5rem;
    height: auto;
    overflow: visible;
  }

  path {
    fill: none;
    stroke: var(--color-text-secondary);
    stroke-width: 3.5;
    stroke-linecap: round;
  }

  button.active path,
  button:hover path {
    stroke: var(--color-accent-default);
  }

  .dot {
    fill: var(--color-text-muted);
  }

  span {
    color: var(--color-text-primary);
  }
</style>
