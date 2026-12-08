<script lang="ts">
  import FieldDescription from '$lib/components/ui/field/field-description.svelte';
  import { Input } from '$lib/components/ui/input/index.js';

  let value = $state('');
</script>

<div class="flex flex-col gap-2">
  <label for="gallery-input">显示名称</label>
  <Input id="gallery-input" bind:value aria-describedby="gallery-input-help" placeholder="输入名称试试" />
  <FieldDescription id="gallery-input-help">仅在当前页面预览，不提交到服务器。</FieldDescription>
  <output>预览：{value || '（空）'}</output>
</div>
