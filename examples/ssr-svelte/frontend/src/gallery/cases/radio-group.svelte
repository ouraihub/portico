<script lang="ts">
  import { Label } from '$lib/components/ui/label/index.js';
  import * as RadioGroup from '$lib/components/ui/radio-group/index.js';

  let value = $state('comfortable');
</script>

<RadioGroup.Root bind:value class="max-w-sm">
  {#each [['compact', 'Compact'], ['comfortable', 'Comfortable'], ['spacious', 'Spacious']] as option}
    <div class="flex items-center gap-2">
      <RadioGroup.Item value={option[0]} id={`density-${option[0]}`} />
      <Label for={`density-${option[0]}`}>{option[1]}</Label>
    </div>
  {/each}
</RadioGroup.Root>
<p class="text-muted-foreground mt-2 text-sm">Density: {value}</p>
