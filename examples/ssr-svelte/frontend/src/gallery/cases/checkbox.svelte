<script lang="ts">
  import { Checkbox } from '$lib/components/ui/checkbox/index.js';

  let checked = $state(false);
</script>

<div class="flex items-center gap-3">
  <Checkbox id="gallery-checkbox" bind:checked />
  <label for="gallery-checkbox">Enable email notifications</label>
  <span class="text-muted-foreground text-sm">({checked ? 'on' : 'off'})</span>
</div>
