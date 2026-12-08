<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';

  let { label = 'Dark theme' }: { label?: string } = $props();
  let dark = $state(false);
</script>

<Button id="preview-theme" variant="outline" aria-pressed={dark} onclick={() => {
  dark = !dark;
  if (dark) document.documentElement.dataset.theme = 'dark';
  else delete document.documentElement.dataset.theme;
}}>{label}</Button>
