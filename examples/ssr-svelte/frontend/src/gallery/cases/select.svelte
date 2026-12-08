<script lang="ts">
  import * as Select from '$lib/components/ui/select/index.js';

  const labelId = $props.id();
  const statuses = [
    { value: 'draft', label: '草稿' },
    { value: 'review', label: '待审核' },
    { value: 'published', label: '已发布' },
  ];
  let value = $state('');
</script>

<div class="grid max-w-xs gap-2">
  <p id={labelId} class="text-sm font-medium">发布状态</p>
  <Select.Root type="single" bind:value>
    <Select.Trigger aria-labelledby={labelId} class="w-40">
      <Select.Value placeholder="选择状态" />
    </Select.Trigger>
    <Select.Content>
      {#each statuses as status (status.value)}
        <Select.Item value={status.value} label={status.label}>{status.label}</Select.Item>
      {/each}
    </Select.Content>
  </Select.Root>
  <output class="text-sm text-muted-foreground">绑定值：{value || '未选择'}</output>
</div>
