<script lang="ts">
  import * as Dialog from '$lib/components/ui/dialog/index.js';
  import { Input } from '$lib/components/ui/input/index.js';

  let name = $state('');
  let saved = $state('');
</script>

<Dialog.Root>
  <Dialog.Trigger class="rounded-md border border-border px-3 py-2 text-sm">编辑名称</Dialog.Trigger>
  <Dialog.Content>
    <Dialog.Header>
      <Dialog.Title>编辑项目名称</Dialog.Title>
      <Dialog.Description>名称只会保存在当前预览页面。</Dialog.Description>
    </Dialog.Header>
    <label class="grid gap-2 text-sm" for="dialog-name">项目名称
      <Input id="dialog-name" bind:value={name} placeholder="我的项目" />
    </label>
    <Dialog.Footer>
      <Dialog.Close class="rounded-md border border-border px-3 py-2 text-sm">取消</Dialog.Close>
      <Dialog.Close class="rounded-md bg-primary px-3 py-2 text-sm text-primary-foreground" onclick={() => (saved = name || '未命名项目')}>保存</Dialog.Close>
    </Dialog.Footer>
  </Dialog.Content>
</Dialog.Root>
{#if saved}<p class="mt-2 text-sm text-muted-foreground">已保存：{saved}</p>{/if}
