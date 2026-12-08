<script lang="ts">
  import { onMount } from 'svelte';
  import * as AlertDialog from './ui/alert-dialog/index.js';

  let open = $state(false);
  let name = $state('');
  let action = $state('');
  let trigger: HTMLAnchorElement | undefined;
  let form: HTMLFormElement;
  let cancel: HTMLButtonElement | null = $state(null);

  function openFromLink(event: MouseEvent) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey ||
        event.shiftKey || event.altKey || !(event.target instanceof Element)) return;

    const link = event.target.closest<HTMLAnchorElement>('a[data-delete-name]');
    if (!link) return;
    event.preventDefault();
    trigger = link;
    name = link.dataset.deleteName ?? '';
    action = link.href;
    open = true;
  }

  function focusCancel(event: Event) {
    if (!cancel) return;
    event.preventDefault();
    cancel.focus();
  }

  function restoreFocus(event: Event) {
    event.preventDefault();
    trigger?.focus();
  }

  onMount(() => {
    document.addEventListener('click', openFromLink);
    return () => document.removeEventListener('click', openFromLink);
  });
</script>

<AlertDialog.Root bind:open>
  <AlertDialog.Content onOpenAutoFocus={focusCancel} onCloseAutoFocus={restoreFocus}>
    <AlertDialog.Header>
      <AlertDialog.Title>确认删除用户</AlertDialog.Title>
      <AlertDialog.Description class="wrap-anywhere">将永久删除 <strong>{name}</strong>。此操作无法撤销。</AlertDialog.Description>
    </AlertDialog.Header>
    <form method="post" {action} bind:this={form}>
      <AlertDialog.Footer>
        <AlertDialog.Cancel bind:ref={cancel}>取消</AlertDialog.Cancel>
        <AlertDialog.Action variant="destructive" onclick={() => form.requestSubmit()}>
          确认删除
        </AlertDialog.Action>
      </AlertDialog.Footer>
    </form>
  </AlertDialog.Content>
</AlertDialog.Root>
