<script lang="ts">
  import { playground } from '../lib/playground.svelte'
  import Persimmon from './Persimmon.svelte'
</script>

<figure class="stage" style:--curve={playground.css} style:--duration="{playground.durationMs}ms">
  {#key playground.replayToken}
    <div class="track" data-property={playground.property}>
      <div class="actor">
        <Persimmon />
      </div>
    </div>
  {/key}
  <button class="replay" onclick={() => playground.replay()} aria-label="Replay animation">
    <svg viewBox="0 0 24 24" aria-hidden="true">
      <path
        d="M4 12a8 8 0 1 1 2.6 5.9"
        fill="none"
        stroke="currentColor"
        stroke-width="2.6"
        stroke-linecap="round"
      />
      <path d="M4 22v-5h5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" />
    </svg>
  </button>
  <figcaption class="visually-hidden">
    Live preview: the persimmon animates with the current easing curve.
  </figcaption>
</figure>

<style>
  .stage {
    position: relative;
    background: var(--color-bg-surface);
    border: var(--border-width-chunky) solid var(--color-border-ink);
    border-radius: var(--radius-xl);
    box-shadow: var(--shadow-sticker);
    padding: var(--space-lg);
    display: grid;
    align-items: center;
    min-height: 240px;
  }

  .track {
    container-type: inline-size;
    position: relative;
    height: 150px;
  }

  /* travel guide, move mode only */
  .track[data-property='move']::before {
    content: '';
    position: absolute;
    inset-inline: 8px;
    top: 50%;
    border-top: 2.5px dashed var(--color-border-default);
  }

  .actor {
    position: absolute;
    width: 88px;
    height: 88px;
    top: calc(50% - 44px);
    filter: drop-shadow(var(--shadow-sticker-sm));
    animation-duration: var(--duration);
    animation-timing-function: var(--curve);
    animation-fill-mode: both;
  }

  .track[data-property='move'] .actor {
    left: 0;
    animation-name: move;
  }

  .track[data-property='scale'] .actor {
    left: calc(50% - 44px);
    animation-name: grow;
  }

  .track[data-property='spin'] .actor {
    left: calc(50% - 44px);
    animation-name: spin;
  }

  .track[data-property='fade'] .actor {
    left: calc(50% - 44px);
    animation-name: fade;
  }

  @keyframes move {
    from {
      translate: 0 0;
    }
    to {
      translate: calc(100cqw - 100%) 0;
    }
  }

  @keyframes grow {
    from {
      scale: 0.15;
    }
    to {
      scale: 1;
    }
  }

  @keyframes spin {
    from {
      rotate: -360deg;
    }
    to {
      rotate: 0deg;
    }
  }

  @keyframes fade {
    from {
      opacity: 0;
    }
    to {
      opacity: 1;
    }
  }

  @media (prefers-reduced-motion: reduce) {
    .actor {
      animation: none;
    }
  }

  .replay {
    position: absolute;
    right: var(--space-md);
    bottom: var(--space-md);
    width: 3rem;
    height: 3rem;
    display: grid;
    place-content: center;
    background: var(--color-accent-default);
    color: var(--color-text-on-accent);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-full);
    box-shadow: var(--shadow-sticker-sm);
    transition:
      translate var(--duration-fast) var(--ease-out),
      box-shadow var(--duration-fast) var(--ease-out),
      background-color var(--duration-fast) var(--ease-out);
  }

  .replay svg {
    width: 1.4rem;
    height: 1.4rem;
  }

  .replay:hover {
    background: var(--color-accent-hover);
    translate: -1px -1px;
    box-shadow: 0.3rem 0.3rem 0 0 var(--shadow-sticker-color);
  }

  .replay:active {
    background: var(--color-accent-active);
    translate: 2px 2px;
    box-shadow: none;
  }
</style>
