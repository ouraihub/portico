<script lang="ts">
  import * as Tooltip from '$lib/components/ui/tooltip/index.js';
</script>

<Tooltip.Provider>
  <Tooltip.Root>
    <Tooltip.Trigger class="rounded-md border border-border px-3 py-2 text-sm">同步</Tooltip.Trigger>
    <Tooltip.Content>将最新内容同步到本地</Tooltip.Content>
  </Tooltip.Root>
</Tooltip.Provider>
