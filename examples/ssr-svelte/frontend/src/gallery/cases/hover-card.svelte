<script lang="ts">
  import * as HoverCard from '$lib/components/ui/hover-card/index.js';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="#case-hover-card" onclick={(event) => event.preventDefault()} class="font-medium text-primary underline underline-offset-4">@设计团队</HoverCard.Trigger>
  <HoverCard.Content class="w-64">
    <div class="grid gap-1">
      <h3 class="font-semibold">设计团队</h3>
      <p class="text-sm text-muted-foreground">负责界面系统和组件体验。</p>
      <p class="text-xs text-muted-foreground">悬停或聚焦查看简介</p>
    </div>
  </HoverCard.Content>
</HoverCard.Root>
