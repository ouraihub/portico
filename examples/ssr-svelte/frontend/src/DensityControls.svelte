<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import FieldDescription from './lib/components/ui/field/field-description.svelte';

  let { select, sample }: { select: HTMLSelectElement; sample: HTMLElement } = $props();
  let preview = $state('');
</script>

<div class="actions">
  <Button id="try-density" onclick={() => {
    sample.dataset.density = select.value;
    preview = select.selectedOptions[0].text;
  }}>Try selected density</Button>
</div>
<FieldDescription role="status">{preview ? `Previewing ${preview}. Apply density to update the URL.` : ''}</FieldDescription>
