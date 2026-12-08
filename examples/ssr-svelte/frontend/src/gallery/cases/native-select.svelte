<script lang="ts">
  import { NativeSelect, NativeSelectOption } from '$lib/components/ui/native-select/index.js';

  let value = $state('balanced');
</script>

<div class="flex flex-col gap-2">
  <label for="gallery-native-select">阅读模式</label>
  <NativeSelect id="gallery-native-select" bind:value>
    <NativeSelectOption value="balanced">均衡</NativeSelectOption>
    <NativeSelectOption value="focused">专注</NativeSelectOption>
    <NativeSelectOption value="quiet">静音</NativeSelectOption>
  </NativeSelect>
  <p class="text-muted-foreground text-sm">绑定值： {value}</p>
</div>
