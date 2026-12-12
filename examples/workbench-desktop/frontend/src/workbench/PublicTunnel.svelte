<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import { onMount } from 'svelte';
  import type { AdminActions, TunnelStatus } from '../desktop.js';
  import { t } from '../locale.js';

  let { admin, copyAddress }: { admin: AdminActions; copyAddress: (url: string) => Promise<void> } = $props();
  let status = $state<TunnelStatus>();
  let action = $state<'start' | 'stop'>('start');
  let busy = $state(false);
  let commandError = $state(false);
  let statusError = $state(false);
  let dialog: HTMLDialogElement;
  const failureText = {
    plugin_missing: ['找不到 data/plugins/cloudflared.exe。放入官方 Windows x64 插件后重试。', 'Place the official Windows x64 cloudflared.exe in data/plugins, then retry.'],
    launch_failed: ['无法启动 Cloudflare 插件，请查看应用日志。', 'Could not start the Cloudflare plugin. Check the application log.'],
    exited: ['Cloudflare 插件已退出，请检查网络和应用日志。', 'The Cloudflare plugin exited. Check your network and the application log.'],
    timed_out: ['连接 Cloudflare 超时，请检查网络后重试。', 'The connection to Cloudflare timed out. Check your network and retry.'],
    rate_limited: ['Cloudflare 暂时限制了临时隧道创建（429），请稍后重试。', 'Cloudflare is temporarily rate-limiting Quick Tunnel creation (429). Try again later.'],
  } as const;

  onMount(() => {
    let active = true;
    let timer: ReturnType<typeof setTimeout>;
    async function refresh() {
      try {
        if (!busy) {
          const data = await admin.tunnel('status');
          if (active && !busy) {
            status = data;
            statusError = false;
          }
        }
      } catch {
        if (active && !busy) statusError = true;
      } finally {
        if (active) timer = setTimeout(refresh, 1000);
      }
    }
    void refresh();
    return () => { active = false; clearTimeout(timer); };
  });

  function confirm(next: typeof action) {
    action = next;
    commandError = false;
    dialog.showModal();
  }

  function close() {
    dialog.close();
  }

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (busy) return;
    busy = true;
    commandError = false;
    try {
      status = await admin.tunnel(action);
      close();
    } catch { commandError = true; }
    finally { busy = false; }
  }
</script>

<section class="wp-settings-group" aria-labelledby="wp-tunnel-title">
  <header>
    <h2 id="wp-tunnel-title">{$t('临时外网访问', 'Temporary public access')}</h2>
    <p>{$t('发布后，拿到链接的人可以打开登录页。访问工作台仍需有效账号和密码。', 'Anyone with the link can open the sign-in page. A valid Workbench account is still required.')}</p>
  </header>
  <div class="wp-setting-row wp-panel-address">
    <span>
      {#if statusError}
        <small role="alert">{$t('暂时无法读取发布状态。', 'Publication status is unavailable.')}</small>
      {:else if status?.phase === 'published' && status.url}
        <strong>{$t('临时外网地址', 'Temporary public link')}</strong><small>{status.url}</small>
      {:else if status?.phase === 'starting'}
        <small role="status">{$t('正在连接 Cloudflare…', 'Connecting to Cloudflare…')}</small>
      {:else if status?.failure}
        <small role="alert">{$t(failureText[status.failure][0], failureText[status.failure][1])}</small>
      {:else}
        <small role="status">{status ? $t('未发布', 'Not published') : $t('正在读取发布状态…', 'Checking publication status…')}</small>
      {/if}
    </span>
    <div class="user-actions">
      {#if !statusError && status?.url}
        <Button variant="outline" onclick={() => status?.url && copyAddress(status.url)}>{$t('复制外网地址', 'Copy public link')}</Button>
      {/if}
      {#if status?.phase === 'starting' || status?.phase === 'published'}
        <Button variant="outline" disabled={busy} onclick={() => confirm('stop')}>{$t('停止发布', 'Stop publishing')}</Button>
      {:else}
        <Button disabled={busy || !status || statusError} onclick={() => confirm('start')}>{$t('发布到外网', 'Publish to the Internet')}</Button>
      {/if}
    </div>
  </div>
</section>

<dialog class="pw-dialog" aria-labelledby="wp-tunnel-dialog-title" bind:this={dialog} oncancel={event => { event.preventDefault(); if (!busy) close(); }}>
  <form class="pw-form" onsubmit={submit}>
    <h2 id="wp-tunnel-dialog-title">{action === 'start' ? $t('发布到外网', 'Publish to the Internet') : $t('停止发布', 'Stop publishing')}</h2>
    <p>{action === 'start' ? $t('这会创建任何人都能打开的公网登录页。只用于短期试用。', 'This creates a publicly reachable sign-in page. Use it only for short-term testing.') : $t('停止后，当前临时地址将失效。', 'The current temporary link will stop working.')}</p>
    {#if commandError}<p class="ws-form-error" role="alert">{$t('操作失败。请确认管理员仍已登录，或查看应用日志。', 'Action failed. Make sure you are signed in as an administrator, or check the logs.')}</p>{/if}
    <footer class="user-actions">
      <Button variant="outline" disabled={busy} onclick={close}>{$t('取消', 'Cancel')}</Button>
      <Button type="submit" disabled={busy}>{$t('确认', 'Confirm')}</Button>
    </footer>
  </form>
</dialog>
