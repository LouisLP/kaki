<script lang='ts'>
  import { formatNumber } from '../lib/bezier'
  import { playground } from '../lib/playground.svelte'

  let copied = $state(false)
  let resetTimer: ReturnType<typeof setTimeout>

  async function copy() {
    try {
      await navigator.clipboard.writeText(playground.css)
    }
    catch {
      // clipboard API can be unavailable (permissions, non-secure contexts)
      const scratch = document.createElement('textarea')
      scratch.value = playground.css
      document.body.append(scratch)
      scratch.select()
      document.execCommand('copy')
      scratch.remove()
    }
    copied = true
    clearTimeout(resetTimer)
    resetTimer = setTimeout(() => (copied = false), 1500)
  }
</script>

<div class='output'>
  <code>
    cubic-bezier(<span class='p1'>{formatNumber(playground.x1)}, {formatNumber(playground.y1)}</span>,
    <span class='p2'>{formatNumber(playground.x2)}, {formatNumber(playground.y2)}</span>)
  </code>
  <button class:copied onclick={copy}>
    {copied ? 'copied!' : 'copy'}
  </button>
  <span class='visually-hidden' aria-live='polite'>{copied ? 'Copied to clipboard' : ''}</span>
</div>

<style>
  .output {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
    padding: var(--space-sm) var(--space-md);
    background: var(--color-bg-surface);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-lg);
  }

  code {
    flex: 1;
    font-size: var(--font-size-sm);
    font-variant-numeric: tabular-nums;
    overflow-x: auto;
    white-space: nowrap;
  }

  /* handle hues echoed in the output, so the numbers map to the dots */
  .p1 {
    color: var(--color-accent-subtle-fg);
    font-weight: var(--font-weight-semibold);
  }

  .p2 {
    color: var(--color-secondary-subtle-fg);
    font-weight: var(--font-weight-semibold);
  }

  button {
    padding: var(--space-2xs) var(--space-md);
    font-family: var(--font-heading);
    font-weight: var(--font-weight-semibold);
    background: var(--color-accent-default);
    color: var(--color-text-on-accent);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-sticker-sm);
    transition:
      background-color var(--duration-fast) var(--ease-out),
      translate var(--duration-fast) var(--ease-out),
      box-shadow var(--duration-fast) var(--ease-out);
  }

  button:hover {
    background: var(--color-accent-hover);
    translate: -1px -1px;
  }

  button:active {
    translate: 2px 2px;
    box-shadow: none;
  }

  button.copied {
    background: var(--color-secondary-default);
  }
</style>
