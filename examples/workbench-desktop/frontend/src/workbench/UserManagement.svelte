<script lang="ts">
  import { flushSync } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import type { ManagedAccount, DesktopBridge, UserManagementAction } from '../desktop.js';
  import { t, type LocalizedMessage } from '../locale.js';

  let { bridge, disabled }: { bridge: DesktopBridge; disabled: boolean } = $props();
  type Operation = { action: 'list'; offset: number } | { action: 'create' } |
    { action: 'disable' | 'enable' | 'reset'; account: ManagedAccount };
  const pageSize = 10;
  const actions: Record<UserManagementAction, LocalizedMessage> = {
    list: choose => choose('加载账号', 'Load accounts'),
    create: choose => choose('创建账号', 'Create account'),
    disable: choose => choose('停用账号', 'Disable account'),
    enable: choose => choose('启用账号', 'Enable account'),
    reset: choose => choose('重置密码', 'Reset password'),
  };

  let page = $state<{ accounts: ManagedAccount[]; hasMore: boolean }>();
  let offset = $state(0);
  let operation = $state<Operation>({ action: 'list', offset: 0 });
  let busy = $state(false);
  let error = $state<LocalizedMessage>();
  let saved = $state(false);
  let dialog: HTMLDialogElement;
  let form: HTMLFormElement;
  let adminInput: HTMLInputElement;
  let refreshButton = $state<HTMLButtonElement | null>(null);

  function open(next: Operation) {
    if (disabled || busy) return;
    flushSync(() => {
      operation = next;
      error = undefined;
    });
    form.reset();
    // An open native dialog also prevents the workbench's background settings refresh.
    dialog.showModal();
  }

  function close() {
    form.reset();
    dialog.close();
  }

  function send(current: Operation) {
    const admin_password = adminInput.value;
    adminInput.value = '';
    if (current.action === 'list') return bridge.call('manage_users', { action: 'list', admin_password, offset: current.offset });
    if (current.action === 'enable' || current.action === 'disable') {
      return bridge.call('manage_users', { action: current.action, admin_password, id: current.account.id });
    }
    const passwordInput = form.elements.namedItem('password') as HTMLInputElement;
    const password = passwordInput.value;
    passwordInput.value = '';
    if (current.action === 'create') {
      const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
      const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
      return bridge.call('manage_users', { action: 'create', admin_password, email, name, password });
    }
    return bridge.call('manage_users', { action: 'reset', admin_password, id: current.account.id, password });
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (busy || disabled) return;
    const current = operation;
    busy = true;
    error = undefined;
    try {
      const { data } = await send(current);
      if (current.action === 'list' && 'accounts' in data && Array.isArray(data.accounts)) {
        page = data;
        offset = current.offset;
        saved = false;
      } else if (current.action !== 'list' && 'saved' in data && data.saved === true) {
        page = undefined;
        saved = true;
      } else {
        throw new Error('Unexpected manage_users response');
      }
      close();
      if (current.action !== 'list') refreshButton?.focus();
    } catch {
      error = current.action === 'list'
        ? choose => choose('无法加载账号。请确认管理员密码正确，并在本机桌面应用中重试。', 'Could not load accounts. Check your administrator password and try again in the local desktop app.')
        : current.action === 'create'
          ? choose => choose('无法确认账号已创建。请检查管理员密码及用户名或邮箱是否已被使用，重试前请先刷新列表。', 'Could not confirm account creation. Check the administrator password and whether the username or email is already in use. Refresh the list before retrying.')
          : choose => choose('无法确认账号已更新。请检查管理员密码，重试前请先刷新列表。', 'Could not confirm the account update. Check the administrator password and refresh the list before retrying.');
    } finally {
      busy = false;
    }
  }
</script>

<section class="wp-settings-group" aria-labelledby="wp-users-title">
  <header>
    <h2 id="wp-users-title">{$t('用户管理', 'User management')}</h2>
    <p>{$t('每次操作都需要重新输入管理员密码。管理员账号需要由运维人员恢复。', 'Each operation requires your administrator password. Contact the operator to recover the administrator account.')}</p>
  </header>
  <div class="wp-setting-row">
    <div class="user-actions">
      <Button bind:ref={refreshButton} variant="outline" {disabled} aria-haspopup="dialog" onclick={() => open({ action: 'list', offset })}>
        {page || saved ? $t('刷新列表', 'Refresh list') : actions.list($t)}
      </Button>
      <Button {disabled} aria-haspopup="dialog" onclick={() => open({ action: 'create' })}>{actions.create($t)}</Button>
    </div>
    <small role="status">{saved ? $t('更改已保存。请刷新列表以查看最新账号。', 'Changes saved. Refresh the list to see the updated accounts.') : ''}</small>
  </div>

  {#if page}
    <ul class="user-list">
      {#each page.accounts as account (account.id)}
        {@const toggle = account.disabled ? 'enable' : 'disable'}
        <li class="wp-setting-row user-row">
          <span class="account-details">
            <strong>{account.name}</strong><small>{account.email}</small>
            <small>{account.disabled ? $t('已停用', 'Disabled') : $t('已启用', 'Enabled')}{account.administrator ? $t(' · 管理员', ' · Administrator') : ''}</small>
          </span>
          <div class="user-actions">
            {#if !account.administrator}
              <Button variant="outline" {disabled} aria-haspopup="dialog" aria-label={`${actions[toggle]($t)}: ${account.email}`} onclick={() => open({ action: toggle, account })}>{actions[toggle]($t)}</Button>
            {/if}
            {#if !account.administrator}
              <Button variant="outline" {disabled} aria-haspopup="dialog" aria-label={`${actions.reset($t)}: ${account.email}`} onclick={() => open({ action: 'reset', account })}>{actions.reset($t)}</Button>
            {/if}
          </div>
        </li>
      {:else}
        <li class="wp-setting-row">{$t('此页没有账号。', 'No accounts on this page.')}</li>
      {/each}
    </ul>
    <div class="wp-setting-row">
      <small role="status">{$t(`第 ${offset / pageSize + 1} 页`, `Page ${offset / pageSize + 1}`)}</small>
      <div class="user-actions">
        <Button variant="outline" disabled={disabled || offset === 0} aria-haspopup="dialog" onclick={() => open({ action: 'list', offset: offset - pageSize })}>{$t('上一页', 'Previous')}</Button>
        <Button variant="outline" disabled={disabled || !page.hasMore} aria-haspopup="dialog" onclick={() => open({ action: 'list', offset: offset + pageSize })}>{$t('下一页', 'Next')}</Button>
      </div>
    </div>
  {/if}
</section>

<dialog class="pw-dialog" aria-labelledby="wp-users-dialog-title" bind:this={dialog} oncancel={event => { event.preventDefault(); if (!busy) close(); }}>
  <form class="pw-form" autocomplete="off" bind:this={form} onsubmit={submit}>
    <h2 id="wp-users-dialog-title">{actions[operation.action]($t)}</h2>
    {#if 'account' in operation}<p class="account-details">{operation.account.email}</p>{/if}
    {#if operation.action === 'create'}
      <label>{$t('用户名', 'Username')}<input name="name" required readonly={busy} maxlength="160" pattern="(?=.*\S)[^@]+" title={$t('输入不含 @ 的用户名。', 'Enter a username without @.')} /></label>
      <label>{$t('邮箱地址', 'Email address')}<input type="email" name="email" required readonly={busy} /></label>
    {/if}
    {#if operation.action === 'create' || operation.action === 'reset'}
      <label>{$t('新密码（至少 8 个字符）', 'New password (at least 8 characters)')}<input type="password" name="password" autocomplete="new-password" required readonly={busy} minlength="8" maxlength="256" /></label>
    {/if}
    <label>{$t('管理员密码', 'Administrator password')}<input type="password" name="admin_password" bind:this={adminInput} required readonly={busy} /></label>
    {#if error}<p class="ws-form-error" role="alert">{error($t)}</p>{/if}
    <footer class="user-actions">
      <Button variant="outline" disabled={busy} onclick={close}>{$t('取消', 'Cancel')}</Button>
      <Button type="submit" variant={operation.action === 'disable' ? 'destructive' : 'default'} disabled={busy}>
        {busy ? $t('正在处理…', 'Working…') : actions[operation.action]($t)}
      </Button>
    </footer>
  </form>
</dialog>
