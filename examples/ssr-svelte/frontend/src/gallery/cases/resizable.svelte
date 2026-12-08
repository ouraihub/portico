<script lang="ts">
  import * as Resizable from '$lib/components/ui/resizable/index.js';
</script>

<div class="h-36 max-w-xl rounded-lg border">
  <Resizable.PaneGroup direction="horizontal">
    <Resizable.Pane defaultSize={35} minSize={20} class="p-4 text-sm">目录</Resizable.Pane>
    <Resizable.Handle withHandle />
    <Resizable.Pane defaultSize={65} class="p-4 text-sm">预览内容</Resizable.Pane>
  </Resizable.PaneGroup>
</div>
