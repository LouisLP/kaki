<script lang="ts">
  import { playground } from '../lib/playground.svelte'
</script>

<label>
  <span class="name">duration</span>
  <input
    type="range"
    min="200"
    max="2000"
    step="50"
    value={playground.durationMs}
    oninput={(e) => (playground.durationMs = Number(e.currentTarget.value))}
    onchange={() => playground.replay()}
  />
  <output>{playground.durationMs}ms</output>
</label>

<style>
  label {
    display: flex;
    align-items: center;
    gap: var(--space-sm);
  }

  .name {
    font-family: var(--font-heading);
    font-weight: var(--font-weight-semibold);
  }

  input {
    flex: 1;
    accent-color: var(--color-accent-default);
    min-inline-size: 8rem;
  }

  output {
    font-family: var(--font-code);
    font-size: var(--font-size-sm);
    font-variant-numeric: tabular-nums;
    color: var(--color-text-secondary);
    min-inline-size: 4ch;
    text-align: end;
  }
</style>
