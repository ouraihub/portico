<script lang="ts">
  import GitBranchIcon from '@lucide/svelte/icons/git-branch';
  import * as Marker from '$lib/components/ui/marker/index.js';
</script>

<div class="grid max-w-sm gap-3">
  <Marker.Root>
    <Marker.Icon><GitBranchIcon /></Marker.Icon>
    <Marker.Content>切换到预览分支</Marker.Content>
  </Marker.Root>
  <Marker.Root variant="separator"><Marker.Content>构建记录</Marker.Content></Marker.Root>
  <Marker.Root><Marker.Content>检查通过</Marker.Content></Marker.Root>
</div>
