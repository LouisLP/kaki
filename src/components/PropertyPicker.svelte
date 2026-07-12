<script lang='ts'>
  import type { PreviewProperty } from '../lib/playground.svelte'
  import { playground, PREVIEW_PROPERTIES } from '../lib/playground.svelte'

  function pick(property: PreviewProperty) {
    playground.property = property
    playground.replay()
  }
</script>

<fieldset>
  <legend class='visually-hidden'>Preview property</legend>
  {#each PREVIEW_PROPERTIES as property (property)}
    <label>
      <input
        type='radio'
        name='preview-property'
        value={property}
        checked={playground.property === property}
        onchange={() => pick(property)}
        class='visually-hidden'
      />
      <span class='pill'>{property}</span>
    </label>
  {/each}
</fieldset>

<style>
  fieldset {
    display: flex;
    flex-wrap: wrap;
    gap: var(--space-xs);
    border: none;
    padding: 0;
  }

  .pill {
    display: inline-block;
    padding: var(--space-2xs) var(--space-md);
    font-family: var(--font-heading);
    font-weight: var(--font-weight-semibold);
    font-size: var(--font-size-md);
    border: var(--border-width-thick) solid var(--color-border-ink);
    border-radius: var(--radius-full);
    background: var(--color-bg-surface);
    cursor: pointer;
    user-select: none;
    transition:
      background-color var(--duration-fast) var(--ease-out),
      translate var(--duration-fast) var(--ease-out),
      box-shadow var(--duration-fast) var(--ease-out);
  }

  label:hover .pill {
    background: var(--color-bg-surface-hover);
    translate: 0 -1px;
  }

  input:checked + .pill {
    background: var(--color-accent-default);
    color: var(--color-text-on-accent);
    box-shadow: var(--shadow-sticker-sm);
  }

  input:focus-visible + .pill {
    outline: var(--focus-ring);
    outline-offset: var(--focus-ring-offset);
  }
</style>
