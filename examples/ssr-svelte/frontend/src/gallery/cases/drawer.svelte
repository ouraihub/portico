<script lang="ts">
  import * as Drawer from '$lib/components/ui/drawer/index.js';

  let result = $state('');
</script>

<div>
  <Drawer.Root>
    <Drawer.Trigger class="rounded-md border border-border px-3 py-2 text-sm">打开抽屉</Drawer.Trigger>
    <Drawer.Content>
      <Drawer.Header>
        <Drawer.Title>快速设置</Drawer.Title>
        <Drawer.Description>这是一个由 Vega Drawer 驱动的本地抽屉。</Drawer.Description>
      </Drawer.Header>
      <Drawer.Footer>
        <Drawer.Close class="rounded-md border border-border px-3 py-2 text-sm">关闭</Drawer.Close>
        <Drawer.Close class="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground" onclick={() => (result = '设置已应用')}>应用设置</Drawer.Close>
      </Drawer.Footer>
    </Drawer.Content>
  </Drawer.Root>
  {#if result}<p class="mt-2 text-sm text-muted-foreground" aria-live="polite">{result}</p>{/if}
</div>

