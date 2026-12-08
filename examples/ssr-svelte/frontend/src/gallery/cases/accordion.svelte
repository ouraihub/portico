<script lang="ts">
  import * as Accordion from '$lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" class="max-w-lg">
  <Accordion.Item value="rendering">
    <Accordion.Trigger>Zig 如何渲染首屏？</Accordion.Trigger>
    <Accordion.Content>Zig 返回首屏 HTML，Svelte 接管局部交互。</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="theme">
    <Accordion.Trigger>如何切换主题？</Accordion.Trigger>
    <Accordion.Content>用右上角的外观控件切换配色，案例会同步更新。</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
