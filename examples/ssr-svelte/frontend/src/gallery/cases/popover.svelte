<script lang="ts">
  import * as Popover from '$lib/components/ui/popover/index.js';
  import { Input } from '$lib/components/ui/input/index.js';

  let note = $state('');
</script>

<Popover.Root>
  <Popover.Trigger class="rounded-md border border-border px-3 py-2 text-sm">添加备注</Popover.Trigger>
  <Popover.Content class="w-72">
    <Popover.Header>
      <Popover.Title>备注</Popover.Title>
      <Popover.Description>为当前页面添加一段本地备注。</Popover.Description>
    </Popover.Header>
    <Input class="mt-4" bind:value={note} placeholder="例如：待复查" />
    <Popover.Close class="mt-3 rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground">完成</Popover.Close>
  </Popover.Content>
</Popover.Root>
{#if note}<p class="mt-2 text-sm text-muted-foreground">备注：{note}</p>{/if}
