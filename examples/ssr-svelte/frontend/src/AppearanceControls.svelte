<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';

  const root = document.documentElement;
  const chinese = root.lang.startsWith('zh');
  const storageKey = 'portico.ssr-svelte.appearance';
  const palettes = [
    { value: 'forest', label: chinese ? '森林绿' : 'Forest' },
    { value: 'neutral', label: chinese ? '中性灰 · Neutral' : 'Neutral' },
    { value: 'slate', label: chinese ? '蓝灰 · Slate' : 'Slate' },
    { value: 'stone', label: chinese ? '暖灰 · Stone' : 'Stone' },
  ];
  let palette = $state('forest');
  let dark = $state(false);

  function apply() {
    root.dataset.palette = palette;
    root.dataset.theme = dark ? 'dark' : 'light';
  }

  function restore() {
    try {
      const [savedPalette, mode] = (localStorage.getItem(storageKey) ?? '').split(':');
      palette = palettes.find(item => item.value === savedPalette)?.value ?? 'forest';
      dark = mode === 'dark';
      apply();
    } catch {
      // Storage is optional; the controls still work for this page.
    }
  }

  function save() {
    apply();
    try {
      localStorage.setItem(storageKey, `${palette}:${dark ? 'dark' : 'light'}`);
    } catch {
      // Keep the currently applied theme if storage is unavailable.
    }
  }

  restore();
</script>

<svelte:window onpageshow={(event) => { if (event.persisted) restore(); }} />

<div class="page-appearance" role="group" aria-label={chinese ? '外观设置' : 'Appearance'}>
  <label for="theme-palette">{chinese ? '配色' : 'Palette'}</label>
  <select id="theme-palette" value={palette} onchange={(event) => { palette = event.currentTarget.value; save(); }}>
    {#each palettes as item (item.value)}
      <option value={item.value}>{item.label}</option>
    {/each}
  </select>
  <Button id="theme-mode" variant="outline" aria-pressed={dark} onclick={() => { dark = !dark; save(); }}>
    {chinese ? '深色模式' : 'Dark mode'}
  </Button>
</div>
