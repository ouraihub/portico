<script lang="ts">
  import { Slider } from '$lib/components/ui/slider/index.js';

  let value = $state(42);
</script>

<div class="flex max-w-sm flex-col gap-3">
  <Slider type="single" bind:value min={0} max={100} step={1} aria-label="Volume" />
  <output class="text-muted-foreground text-sm">Volume: {value}%</output>
</div>
