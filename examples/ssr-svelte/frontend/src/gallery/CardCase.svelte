<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';
</script>

<Card.Root>
  <Card.Header>
    <Card.Title>首屏渲染</Card.Title>
    <Card.Description>按职责组合子组件。</Card.Description>
  </Card.Header>
  <Card.Content>Zig 输出首屏 HTML，Svelte 在浏览器增强局部交互。</Card.Content>
  <Card.Footer>
    <a class="underline underline-offset-4" href="/preview">查看 SSR 预览</a>
  </Card.Footer>
</Card.Root>
