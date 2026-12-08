<script lang="ts">
  import * as DropdownMenu from '$lib/components/ui/dropdown-menu/index.js';

  let status = $state('');
  let compact = $state(false);
</script>

<div class="flex flex-wrap items-center gap-3">
  <DropdownMenu.Root>
    <DropdownMenu.Trigger class="rounded-md border border-border px-3 py-2 text-sm">项目操作</DropdownMenu.Trigger>
    <DropdownMenu.Content>
      <DropdownMenu.Label>当前项目</DropdownMenu.Label>
      <DropdownMenu.Item onclick={() => (status = '已打开项目')}>打开项目</DropdownMenu.Item>
      <DropdownMenu.Item onclick={() => (status = '已复制项目')}>复制项目</DropdownMenu.Item>
      <DropdownMenu.Separator />
      <DropdownMenu.CheckboxItem bind:checked={compact}>紧凑视图</DropdownMenu.CheckboxItem>
      <DropdownMenu.Item variant="destructive" onclick={() => (status = '已移入回收站')}>删除项目</DropdownMenu.Item>
    </DropdownMenu.Content>
  </DropdownMenu.Root>
  <span class="text-sm text-muted-foreground">{status || (compact ? '紧凑视图' : '标准视图')}</span>
</div>
