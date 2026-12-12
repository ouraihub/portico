<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { t } from '../../locale.js';

  const root = document.documentElement;
  const storageKey = 'portico.ssr-svelte.appearance';
  const palettes = [
    { value: 'forest', zh: '森林绿', en: 'Forest' },
    { value: 'neutral', zh: '中性灰', en: 'Neutral' },
    { value: 'slate', zh: '蓝灰', en: 'Slate' },
    { value: 'stone', zh: '琥珀棕', en: 'Stone' },
    { value: 'wisteria', zh: '紫藤', en: 'Wisteria' },
    { value: 'rose', zh: '玫瑰', en: 'Rose' },
    { value: 'lagoon', zh: '深海青', en: 'Lagoon' },
  ];
  let palette = $state('forest');
  let dark = $state(false);
  let mode = $derived(dark ? 'dark' : 'light');
  let selected = $derived(palettes.find(item => item.value === palette) ?? palettes[0]);
  let picker: HTMLDivElement;
  let trigger = $state<HTMLButtonElement | null>(null);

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

<svelte:window onpageshow={(event) => { if (event.persisted) restore(); }} onstorage={(event) => { if (event.key === storageKey) restore(); }} />

<div class="page-appearance" role="group" aria-label={$t('外观设置', 'Appearance')}>
  <Button id="theme-palette" variant="outline" bind:ref={trigger} popovertarget="palette-picker">
    <span class="palette-swatch" data-palette={palette} data-theme={mode} aria-hidden="true"></span>
    {$t('配色', 'Palette')} · {$t(selected.zh, selected.en)}
  </Button>
  <div id="palette-picker" popover="auto" role="group" aria-label={$t('选择配色', 'Choose palette')} bind:this={picker}>
    <div class="palette-options">
      {#each palettes as item (item.value)}
        <button type="button" aria-pressed={item.value === palette} onclick={() => {
          palette = item.value;
          save();
          picker.hidePopover();
          trigger?.focus();
        }}>
          <span class="palette-swatch" data-palette={item.value} data-theme={mode} aria-hidden="true"></span>
          <span>{$t(item.zh, item.en)}</span>
        </button>
      {/each}
    </div>
  </div>
  <Button id="theme-mode" variant={dark ? 'default' : 'outline'} aria-pressed={dark} onclick={() => { dark = !dark; save(); }}>
    {$t('深色模式', 'Dark mode')}
  </Button>
</div>
