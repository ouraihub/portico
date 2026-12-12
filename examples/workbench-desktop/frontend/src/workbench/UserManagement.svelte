<script lang="ts">
  import { flushSync, onMount } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import { CircleUserRound, Eye, EyeOff, LockKeyhole, Mail, Plus, RefreshCw, UserRound, X } from '@lucide/svelte';
  import Switch from '$lib/components/ui/Switch.svelte';
  import type { AccountPage, AccountRole, ManagedAccount, AdminActions, UserManagementAction } from '../desktop.js';
  import { t, type LocalizedMessage } from '../locale.js';

  let { admin }: { admin: AdminActions } = $props();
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

  let page = $state<AccountPage>();
  let role = $state<AccountRole>('member');
  let enabled = $state(true);
  let showPassword = $state(false);
  let offset = $state(0);
  let operation = $state<Operation>({ action: 'list', offset: 0 });
  let busy = $state(false);
  let error = $state<LocalizedMessage>();
  let listError = $state(false);
  let saved = $state(false);
  let dialog: HTMLDialogElement;
  let form: HTMLFormElement;

  onMount(() => { void execute({ action: 'list', offset: 0 }); });

  function open(next: Operation) {
    if (busy) return;
    if (next.action === 'list') { void execute(next); return; }
    flushSync(() => {
      form.reset();
      operation = next;
      error = undefined;
      role = 'member';
      enabled = true;
      showPassword = false;
    });
    // An open native dialog also prevents the workbench's background settings refresh.
    dialog.showModal();
  }

  function close() {
    form.reset();
    dialog.close();
  }

  function send(current: Operation) {
    if (current.action === 'list') return admin.users({ action: 'list', offset: current.offset });
    if (current.action === 'enable' || current.action === 'disable') {
      return admin.users({ action: current.action, id: current.account.id });
    }
    const passwordInput = form.elements.namedItem('password') as HTMLInputElement;
    const password = passwordInput.value;
    if (current.action === 'create') {
      const email = (form.elements.namedItem('email') as HTMLInputElement).value.trim();
      const name = (form.elements.namedItem('name') as HTMLInputElement).value.trim();
      return admin.users({ action: 'create', email, name, password, role, enabled });
    }
    return admin.users({ action: 'reset', id: current.account.id, password });
  }

  function submit(event: SubmitEvent) {
    event.preventDefault();
    void execute(operation);
  }

  async function execute(current: Operation) {
    if (busy) return;
    busy = true;
    error = undefined;
    listError = current.action === 'list';
    try {
      const data = await send(current);
      if (current.action === 'list' && 'accounts' in data && Array.isArray(data.accounts)) {
        page = data;
        offset = current.offset;
        saved = false;
      } else if (current.action !== 'list' && 'saved' in data && data.saved === true) {
        close();
        saved = true;
        try {
          const updated = await admin.users({ action: 'list', offset });
          if ('accounts' in updated) page = updated;
        } catch {
          page = undefined;
        }
        return;
      } else {
        throw new Error('Unexpected manage_users response');
      }
    } catch {
      error = current.action === 'list'
        ? choose => choose('无法加载账号。请确认管理员仍已登录。', 'Could not load accounts. Check that you are still signed in as an administrator.')
        : current.action === 'create'
          ? choose => choose('无法创建账号。请检查用户名和邮箱是否已被使用。', 'Could not create the account. Check whether the username or email is already in use.')
          : choose => choose('无法确认账号已更新，请刷新列表后重试。', 'Could not confirm the account update. Refresh the list and try again.');
    } finally {
      busy = false;
    }
  }
</script>

<section class="wp-settings-group wp-accounts" aria-labelledby="wp-users-title">
  <header class="wp-accounts-head">
    <div>
      <h2 id="wp-users-title">{$t('账号列表', 'Accounts')}</h2>
      <p>{$t('管理员账号需要由运维人员恢复。', 'Contact the operator to recover the administrator account.')}</p>
    </div>
    <div class="user-actions">
      <Button variant="outline" disabled={busy} onclick={() => open({ action: 'list', offset })}><RefreshCw aria-hidden="true" />{$t('刷新列表', 'Refresh list')}</Button>
      <Button disabled={busy} aria-haspopup="dialog" onclick={() => open({ action: 'create' })}><Plus aria-hidden="true" />{actions.create($t)}</Button>
    </div>
  </header>

  {#if busy && !page}<p class="wp-account-notice" role="status">{$t('正在加载账号…', 'Loading accounts…')}</p>{/if}
  {#if saved}<p class="wp-account-notice" role="status">{page ? $t('更改已保存。', 'Changes saved.') : $t('更改已保存，请刷新列表。', 'Changes saved. Refresh the list.')}</p>{/if}
  {#if listError && error}<p class="wp-account-notice ws-form-error" role="alert">{error($t)}</p>{/if}

  {#if page}
    <ul class="user-list">
      {#each page.accounts as account (account.id)}
        {@const toggle = account.disabled ? 'enable' : 'disable'}
        <li class="wp-account-row">
          <span class="wp-account-avatar" aria-hidden="true"><CircleUserRound size={22} /></span>
          <div class="wp-account-identity">
            <strong>{account.name}</strong><span>{account.email}</span>
            <div class="wp-account-badges">
              <span class:wp-account-disabled={account.disabled} class="wp-account-status">{account.disabled ? $t('已停用', 'Disabled') : $t('已启用', 'Enabled')}</span>
              {#if account.administrator}<span class="wp-account-role">{$t('管理员', 'Administrator')}</span>{/if}
            </div>
          </div>
          {#if !account.protected}
            <div class="user-actions wp-account-actions">
              <Button variant="outline" disabled={busy} aria-haspopup="dialog" aria-label={`${actions[toggle]($t)}: ${account.email}`} onclick={() => open({ action: toggle, account })}>{actions[toggle]($t)}</Button>
              <Button variant="outline" disabled={busy} aria-haspopup="dialog" aria-label={`${actions.reset($t)}: ${account.email}`} onclick={() => open({ action: 'reset', account })}>{actions.reset($t)}</Button>
            </div>
          {/if}
        </li>
      {:else}
        <li class="wp-empty">{$t('此页没有账号。', 'No accounts on this page.')}</li>
      {/each}
    </ul>
    <footer class="wp-accounts-footer">
      <div role="status"><strong>{$t(`第 ${offset / pageSize + 1} 页`, `Page ${offset / pageSize + 1}`)}</strong><small>{$t(`共 ${page.total} 条记录`, `${page.total} total accounts`)}</small></div>
      <div class="user-actions">
        <Button variant="outline" disabled={busy || offset === 0} onclick={() => open({ action: 'list', offset: offset - pageSize })}>{$t('上一页', 'Previous')}</Button>
        <Button variant="outline" disabled={busy || !page.hasMore} onclick={() => open({ action: 'list', offset: offset + pageSize })}>{$t('下一页', 'Next')}</Button>
      </div>
    </footer>
  {/if}
</section>

<dialog class="pw-dialog wp-account-dialog" class:wp-account-create={operation.action === 'create'} aria-labelledby="wp-users-dialog-title" bind:this={dialog} oncancel={event => { event.preventDefault(); if (!busy) close(); }}>
  <form autocomplete="off" bind:this={form} onsubmit={submit}>
    <header class="wp-account-dialog-head">
      <div><h2 id="wp-users-dialog-title">{actions[operation.action]($t)}</h2>
        {#if operation.action === 'create'}<p>{$t('填写账号基本信息以添加新的工作台登录用户', 'Enter the details for a new Workbench account.')}</p>{/if}
      </div>
      <Button variant="outline" size="icon-sm" class="wp-account-close" disabled={busy} aria-label={$t('关闭', 'Close')} onclick={close}><X aria-hidden="true" /></Button>
    </header>
    <div class="wp-account-form-fields">
      {#if 'account' in operation}<p class="account-details">{operation.account.email}</p>{/if}
      {#if operation.action === 'create'}
        <label for="wp-create-name">{$t('用户名', 'Username')} <span class="wp-required" aria-hidden="true">*</span></label>
        <div class="wp-account-field"><UserRound size={18} aria-hidden="true" /><input id="wp-create-name" name="name" required readonly={busy} maxlength="160" pattern="(?=.*\S)[^@]+" placeholder={$t('请输入用户名', 'Enter a username')} title={$t('输入不含 @ 的用户名。', 'Enter a username without @.')} /></div>
        <label for="wp-create-email">{$t('邮箱地址', 'Email address')} <span class="wp-required" aria-hidden="true">*</span></label>
        <div class="wp-account-field"><Mail size={18} aria-hidden="true" /><input id="wp-create-email" type="email" name="email" required readonly={busy} maxlength="254" placeholder={$t('请输入邮箱地址，例如 name@example.com', 'Enter an email, e.g. name@example.com')} /></div>
      {/if}
      {#if operation.action === 'create' || operation.action === 'reset'}
        <label for="wp-account-password">{operation.action === 'create' ? $t('初始密码', 'Initial password') : $t('新密码', 'New password')} <span class="wp-required" aria-hidden="true">*</span></label>
        <div class="wp-account-field"><LockKeyhole size={18} aria-hidden="true" /><input id="wp-account-password" type={showPassword ? 'text' : 'password'} name="password" autocomplete="new-password" required readonly={busy} minlength="8" maxlength="256" aria-describedby="wp-password-hint" placeholder={operation.action === 'create' ? $t('请输入初始密码', 'Enter an initial password') : $t('请输入新密码', 'Enter a new password')} /><Button size="icon-sm" variant="ghost" aria-pressed={showPassword} aria-label={$t('显示密码', 'Show password')} onclick={() => { showPassword = !showPassword; }}>{#if showPassword}<Eye size={18} aria-hidden="true" />{:else}<EyeOff size={18} aria-hidden="true" />{/if}</Button></div>
        <small id="wp-password-hint">{$t('密码长度至少 8 位。', 'Use at least 8 characters.')}</small>
      {/if}
      {#if operation.action === 'create'}
        <fieldset class="wp-role-group" disabled={busy}>
          <legend>{$t('角色选择', 'Role')} <span class="wp-required" aria-hidden="true">*</span></legend>
          <div class="wp-role-options">
            <label class="wp-role-option"><input type="radio" name="role" value="member" checked={role === 'member'} onchange={() => { role = 'member'; }} /><span><strong>{$t('普通用户', 'Member')}</strong><small>{$t('使用基础工作台，处理日常任务', 'Use the workbench and manage personal tasks.')}</small></span></label>
            <label class="wp-role-option"><input type="radio" name="role" value="administrator" checked={role === 'administrator'} onchange={() => { role = 'administrator'; }} /><span><strong>{$t('管理员', 'Administrator')}</strong><small>{$t('可在桌面端管理账号、日志和外网发布', 'Manage accounts, logs, and publishing in the desktop app.')}</small></span></label>
          </div>
        </fieldset>
        <fieldset class="wp-account-enable">
          <legend>{$t('账号状态', 'Account status')}</legend>
          <Switch id="wp-account-enabled" checked={enabled} onchange={({ currentTarget }) => { enabled = currentTarget.checked; }} disabled={busy} aria-describedby="wp-account-enabled-hint" />
          <div><label for="wp-account-enabled">{$t('立即启用', 'Enable immediately')}</label><small id="wp-account-enabled-hint">{enabled ? $t('创建后账号可立即登录工作台', 'The account can sign in immediately.') : $t('创建后需启用才能登录工作台', 'The account cannot sign in until enabled.')}</small></div>
        </fieldset>
      {/if}
      {#if error}<p class="ws-form-error" role="alert">{error($t)}</p>{/if}
    </div>
    <footer class="user-actions wp-account-dialog-footer">
      <Button variant="outline" disabled={busy} onclick={close}>{$t('取消', 'Cancel')}</Button>
      <Button type="submit" variant={operation.action === 'disable' ? 'destructive' : 'default'} disabled={busy}>
        {busy ? $t('正在处理…', 'Working…') : operation.action === 'create' ? $t('确认创建', 'Create account') : actions[operation.action]($t)}
      </Button>
    </footer>
  </form>
</dialog>
