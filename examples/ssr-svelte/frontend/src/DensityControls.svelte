<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';

  let { select, sample, status }: { select: HTMLSelectElement; sample: HTMLElement; status: HTMLElement } = $props();
</script>

<Button id="try-density" variant="outline" onclick={() => {
  sample.dataset.density = select.value;
  status.textContent = select.selectedOptions[0].text;
}}>本地预览</Button>
