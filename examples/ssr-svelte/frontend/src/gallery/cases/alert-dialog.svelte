<script lang="ts">
  import * as AlertDialog from '$lib/components/ui/alert-dialog/index.js';

  let result = $state('等待确认');
</script>

<div class="flex flex-wrap items-center gap-3">
  <AlertDialog.Root>
    <AlertDialog.Trigger class="rounded-md border border-border px-3 py-2 text-sm">删除草稿</AlertDialog.Trigger>
    <AlertDialog.Content>
      <AlertDialog.Header>
        <AlertDialog.Title>删除这份草稿？</AlertDialog.Title>
        <AlertDialog.Description>删除后将无法恢复，请确认你已经保存了需要的内容。</AlertDialog.Description>
      </AlertDialog.Header>
      <AlertDialog.Footer>
        <AlertDialog.Cancel>取消</AlertDialog.Cancel>
        <AlertDialog.Action onclick={() => (result = '草稿已删除')}>删除</AlertDialog.Action>
      </AlertDialog.Footer>
    </AlertDialog.Content>
  </AlertDialog.Root>
  <span aria-live="polite" class="text-sm text-muted-foreground">{result}</span>
</div>
