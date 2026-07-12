<script lang='ts'>
  import { untrack } from 'svelte'
  import CurveEditor from './components/CurveEditor.svelte'
  import DurationSlider from './components/DurationSlider.svelte'
  import OutputBar from './components/OutputBar.svelte'
  import Persimmon from './components/Persimmon.svelte'
  import PresetGrid from './components/PresetGrid.svelte'
  import PropertyPicker from './components/PropertyPicker.svelte'
  import Stage from './components/Stage.svelte'
  import ThemeToggle from './components/ThemeToggle.svelte'
  import { playground } from './lib/playground.svelte'
  import { CURVE_PARAM, decodeCurve, encodeCurve } from './lib/urlState'

  const fromUrl = decodeCurve(new URLSearchParams(location.search).get(CURVE_PARAM))
  if (fromUrl)
    playground.setCurve(fromUrl)

  // every curve is a shareable link — written on replay (drag release, preset,
  // replay button), not per pointermove, so dragging doesn't spam replaceState
  $effect(() => {
    // eslint-disable-next-line no-unused-expressions
    playground.replayToken
    const curve = untrack(() => playground.bezier)
    const url = new URL(location.href)
    url.searchParams.set(CURVE_PARAM, encodeCurve(curve))
    history.replaceState(null, '', url)
  })
</script>

<div class='page'>
  <header>
    <hgroup>
      <h1>
        <span class='mascot' aria-hidden='true'><Persimmon /></span>
        kaki
      </h1>
      <p>an easing playground — grab the curve, watch the persimmon go</p>
    </hgroup>
    <ThemeToggle />
  </header>

  <main>
    <section class='hero' aria-label='Easing editor and preview'>
      <CurveEditor />
      <div class='side'>
        <Stage />
        <PropertyPicker />
        <DurationSlider />
        <OutputBar />
      </div>
    </section>

    <PresetGrid />
  </main>

  <footer>
    <p>
      <small>
        wears the <b>Kabuki</b> palette · built with Svelte 5 · no persimmons were bruised
      </small>
    </p>
  </footer>
</div>

<style>
  .page {
    max-width: 68rem;
    margin-inline: auto;
    padding: var(--space-lg) var(--space-gutter) var(--space-xl);
  }

  header {
    display: flex;
    align-items: start;
    justify-content: space-between;
    gap: var(--space-md);
    margin-block-end: var(--space-xl);
  }

  h1 {
    display: flex;
    align-items: center;
    gap: var(--space-xs);
    font-size: var(--font-size-4xl);
    font-weight: var(--font-weight-bold);
  }

  .mascot {
    width: 0.85em;
    height: 0.85em;
    rotate: -8deg;
    transition: rotate var(--duration-slow) var(--ease-out);
  }

  h1:hover .mascot {
    rotate: 8deg;
  }

  hgroup > p {
    color: var(--color-text-secondary);
    font-size: var(--font-size-lg);
    margin-block-start: var(--space-2xs);
  }

  .hero {
    display: grid;
    grid-template-columns: minmax(0, 5fr) minmax(0, 6fr);
    gap: var(--space-lg);
  }

  /* stage soaks up whatever height the editor column sets */
  .side {
    display: grid;
    grid-template-rows: 1fr auto auto auto;
    gap: var(--space-md);
  }

  @media (max-width: 800px) {
    .hero {
      grid-template-columns: 1fr;
    }
  }

  footer {
    margin-block-start: var(--space-3xl);
    color: var(--color-text-muted);
  }

  footer b {
    color: var(--color-accent-subtle-fg);
  }
</style>
