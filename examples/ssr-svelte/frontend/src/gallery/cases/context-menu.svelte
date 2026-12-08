<script lang="ts">
  import * as ContextMenu from '$lib/components/ui/context-menu/index.js';

  let action = $state('右键打开菜单');
</script>

<div class="grid gap-3">
  <ContextMenu.Root>
    <ContextMenu.Trigger class="flex min-h-28 max-w-sm items-center justify-center rounded-xl border border-dashed border-border px-4 text-sm">
      在此处右键（触屏长按）
    </ContextMenu.Trigger>
    <ContextMenu.Content class="w-48">
      <ContextMenu.Item onclick={() => (action = '已复制链接')}>复制链接</ContextMenu.Item>
      <ContextMenu.Item onclick={() => (action = '已收藏页面')}>加入收藏</ContextMenu.Item>
      <ContextMenu.Separator />
      <ContextMenu.Item variant="destructive" onclick={() => (action = '已移除项目')}>移除项目</ContextMenu.Item>
    </ContextMenu.Content>
  </ContextMenu.Root>
  <output aria-live="polite" class="text-sm text-muted-foreground">{action}</output>
</div>
