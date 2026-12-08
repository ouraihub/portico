<script lang="ts">
  import { NativeSelect, NativeSelectOption } from '$lib/components/ui/native-select/index.js';

  let value = $state('balanced');
</script>

<div class="flex flex-col gap-2">
  <label for="gallery-native-select">Theme</label>
  <NativeSelect id="gallery-native-select" bind:value>
    <NativeSelectOption value="balanced">Balanced</NativeSelectOption>
    <NativeSelectOption value="focused">Focused</NativeSelectOption>
    <NativeSelectOption value="quiet">Quiet</NativeSelectOption>
  </NativeSelect>
  <p class="text-muted-foreground text-sm">Selected: {value}</p>
</div>
