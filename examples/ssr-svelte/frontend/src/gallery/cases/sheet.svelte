<script lang="ts">
  import * as Sheet from '$lib/components/ui/sheet/index.js';
  import { Input } from '$lib/components/ui/input/index.js';

  let email = $state('team@example.test');
  let saved = $state(false);
</script>

<Sheet.Root>
  <Sheet.Trigger class="rounded-md border border-border px-3 py-2 text-sm">打开通知设置</Sheet.Trigger>
  <Sheet.Content side="right">
    <Sheet.Header>
      <Sheet.Title>通知设置</Sheet.Title>
      <Sheet.Description>更新接收项目活动提醒的地址。</Sheet.Description>
    </Sheet.Header>
    <label class="grid gap-2 px-4 text-sm" for="sheet-email">通知邮箱
      <Input id="sheet-email" bind:value={email} />
    </label>
    <Sheet.Footer>
      <Sheet.Close class="rounded-md border border-border px-3 py-2 text-sm">取消</Sheet.Close>
      <Sheet.Close class="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground" onclick={() => (saved = true)}>保存</Sheet.Close>
    </Sheet.Footer>
  </Sheet.Content>
</Sheet.Root>
{#if saved}<p class="mt-2 text-sm text-muted-foreground" aria-live="polite">通知地址已更新为 {email}</p>{/if}
