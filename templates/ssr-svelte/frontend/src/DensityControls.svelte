<script lang="ts">
  import Button from './lib/components/ui/button/button.svelte';
  import FieldDescription from './lib/components/ui/field/field-description.svelte';

  let { select, sample }: { select: HTMLSelectElement; sample: HTMLElement } = $props();
  let preview = $state('');
  let dark = $state(false);
</script>

<div class="actions">
  <Button id="try-density" onclick={() => {
    sample.dataset.density = select.value;
    preview = select.selectedOptions[0].text;
  }}>Try selected density</Button>
  <Button id="preview-theme" variant="outline" aria-pressed={dark} onclick={() => {
    dark = !dark;
    if (dark) document.documentElement.dataset.theme = 'dark';
    else delete document.documentElement.dataset.theme;
  }}>Dark theme</Button>
</div>
<FieldDescription role="status">{preview ? `Previewing ${preview}. Apply density to update the URL.` : ''}</FieldDescription>
