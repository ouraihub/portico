<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area/index.js';

  const updates = ['已连接本地服务', '已加载主题配色', '已渲染案例页', '已启用交互控件', '可以开始预览'];
</script>

<ScrollArea class="h-32 w-64 rounded-lg border p-3">
  <div class="flex flex-col gap-3 text-sm">
    {#each Array(4) as _, group}
      {#each updates as update}
        <div>{update} {group + 1}</div>
      {/each}
    {/each}
  </div>
</ScrollArea>
