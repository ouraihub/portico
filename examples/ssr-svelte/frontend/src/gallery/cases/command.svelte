<script lang="ts">
  import * as Command from '$lib/components/ui/command/index.js';

  let selected = $state('尚未选择操作');
  const actions = ['打开项目', '新建文件', '搜索文档', '切换主题'];
</script>

<div class="grid gap-3">
  <Command.Root class="max-w-sm rounded-lg border border-border">
    <Command.Input placeholder="搜索操作…" />
    <Command.List>
      <Command.Empty>没有匹配的操作。</Command.Empty>
      <Command.Group heading="快捷操作">
        {#each actions as action (action)}
          <Command.Item value={action} onSelect={() => (selected = action)}>{action}</Command.Item>
        {/each}
      </Command.Group>
    </Command.List>
  </Command.Root>
  <output aria-live="polite" class="text-sm text-muted-foreground">已选择：{selected}</output>
</div>
