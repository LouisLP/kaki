<script lang='ts'>
  type Theme = 'light' | 'dark'

  let theme = $state<Theme>(document.documentElement.dataset.theme === 'light' ? 'light' : 'dark')

  function toggle() {
    theme = theme === 'light' ? 'dark' : 'light'
    document.documentElement.dataset.theme = theme
    localStorage.setItem('kaki-theme', theme)
  }
</script>

<button onclick={toggle} aria-label="Switch to {theme === 'light' ? 'dark' : 'light'} theme">
  {#if theme === 'dark'}
    <!-- sun -->
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <circle cx='12' cy='12' r='4.5' fill='currentColor' />
      <g stroke='currentColor' stroke-width='2' stroke-linecap='round'>
        <path d='M12 2.5v2.5M12 19v2.5M2.5 12H5M19 12h2.5M5 5l1.8 1.8M17.2 17.2 19 19M19 5l-1.8 1.8M6.8 17.2 5 19' />
      </g>
    </svg>
  {:else}
    <!-- moon -->
    <svg viewBox='0 0 24 24' aria-hidden='true'>
      <path d='M20 14.5A8.5 8.5 0 0 1 9.5 4 8.5 8.5 0 1 0 20 14.5Z' fill='currentColor' />
    </svg>
  {/if}
</button>

<style>
  button {
    width: 2.75rem;
    height: 2.75rem;
    flex-shrink: 0;
    display: grid;
    place-content: center;
    color: var(--color-text-primary);
    background: var(--color-bg-surface);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-full);
    transition:
      rotate var(--duration-slow) var(--ease-out),
      background-color var(--duration-fast) var(--ease-out);
  }

  button:hover {
    background: var(--color-bg-surface-hover);
    rotate: 25deg;
  }

  svg {
    width: 1.35rem;
    height: 1.35rem;
  }
</style>
