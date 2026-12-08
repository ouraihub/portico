<script lang="ts">
  import * as Menubar from '$lib/components/ui/menubar/index.js';

  let status = $state('请选择菜单操作');
</script>

<div class="grid gap-3">
  <Menubar.Root>
    <Menubar.Menu>
      <Menubar.Trigger>文件</Menubar.Trigger>
      <Menubar.Content>
        <Menubar.Item onclick={() => (status = '新建文档')}>新建文档 <Menubar.Shortcut>⌘N</Menubar.Shortcut></Menubar.Item>
        <Menubar.Item onclick={() => (status = '打开文档')}>打开文档 <Menubar.Shortcut>⌘O</Menubar.Shortcut></Menubar.Item>
        <Menubar.Separator />
        <Menubar.Item onclick={() => (status = '已保存文档')}>保存 <Menubar.Shortcut>⌘S</Menubar.Shortcut></Menubar.Item>
      </Menubar.Content>
    </Menubar.Menu>
    <Menubar.Menu>
      <Menubar.Trigger>视图</Menubar.Trigger>
      <Menubar.Content>
        <Menubar.Item onclick={() => (status = '显示侧栏')}>显示侧栏</Menubar.Item>
        <Menubar.Item onclick={() => (status = '进入全屏')}>全屏</Menubar.Item>
      </Menubar.Content>
    </Menubar.Menu>
  </Menubar.Root>
  <output aria-live="polite" class="text-sm text-muted-foreground">{status}</output>
</div>
