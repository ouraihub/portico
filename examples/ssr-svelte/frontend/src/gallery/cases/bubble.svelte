<script lang="ts">
  import * as Bubble from '$lib/components/ui/bubble/index.js';
</script>

<div class="flex max-w-sm flex-col gap-3">
  <Bubble.Root align="end"><Bubble.Content>构建完成了吗？</Bubble.Content></Bubble.Root>
  <Bubble.Group>
    <Bubble.Root variant="muted"><Bubble.Content>前端资源已经生成。</Bubble.Content></Bubble.Root>
    <Bubble.Root variant="muted"><Bubble.Content>下一步运行 Zig 示例。</Bubble.Content></Bubble.Root>
  </Bubble.Group>
</div>
