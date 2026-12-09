<script lang="ts">
  import { untrack } from 'svelte';
  import AppearanceControls from './AppearanceControls.svelte';
  import type { WorkspaceData, WorkspaceNotifications } from './model.js';
  import { readLegacyData } from './model.js';
  import { api, errorMessage, type Settings } from './api.js';

  let { data, save, importWorkspace }: {
    data: WorkspaceData;
    save: (values: Settings) => Promise<void>;
    importWorkspace: (value: WorkspaceData) => Promise<void>;
  } = $props();

  let name = $state(untrack(() => data.name));
  let compact = $state(untrack(() => data.compact));
  let notifications = $state<WorkspaceNotifications>(untrack(() => ({ tasks: data.notifications?.tasks ?? true, messages: data.notifications?.messages ?? true, email: data.notifications?.email ?? false })));
  let startInCalendar = $state(untrack(() => data.startInCalendar ?? false));
  let saved = $state(false);
  let busy = $state(false);
  let error = $state('');
  let notice = $state('');
  function valuesSnapshot(values: { name: string; compact: boolean; notifications: WorkspaceNotifications; startInCalendar: boolean }) {
    return JSON.stringify(values);
  }
  const normalizedName = $derived(name.trim() || data.name);
  const currentValues = $derived({ name: normalizedName, compact, notifications: { ...notifications }, startInCalendar });
  let savedSnapshot = $state(valuesSnapshot(untrack(() => ({ name: data.name, compact: data.compact, notifications: { tasks: data.notifications?.tasks ?? true, messages: data.notifications?.messages ?? true, email: data.notifications?.email ?? false }, startInCalendar: data.startInCalendar ?? false }))));
  const settingsState = $derived(valuesSnapshot(currentValues) === savedSnapshot ? (saved ? 'saved' : 'unchanged') : 'dirty');
  async function persist() {
    if (busy || settingsState !== 'dirty') return;
    const values = { ...currentValues, notifications: { ...currentValues.notifications } };
    busy = true;
    error = '';
    try {
      await save(values);
      savedSnapshot = valuesSnapshot(values);
      saved = true;
    } catch (cause) { error = errorMessage(cause); }
    finally { busy = false; }
  }

  async function importLegacy() {
    if (busy) return;
    busy = true;
    error = '';
    notice = '';
    try {
      const legacy = readLegacyData();
      if (!legacy) { notice = '此浏览器没有旧版工作台数据。'; return; }
      const account = await api.me();
      const scope = `${legacy.tasks.length} 项任务、${legacy.projects.length} 个项目、${legacy.schedule.length} 项日程、${legacy.files.length + legacy.reviews.length + legacy.notes.length + legacy.people.length} 条记录、${legacy.messages?.length ?? 0} 条讨论及工作台设置`;
      if (window.confirm(`导入到 ${account.email}？\n导入范围：${scope}。原浏览器数据不会删除。`)) await importWorkspace(legacy);
    } catch (cause) { error = errorMessage(cause); }
    finally { busy = false; }
  }

  async function logout() {
    if (busy) return;
    busy = true;
    error = '';
    try { await api.logout(); location.replace('/login'); }
    catch (cause) { error = errorMessage(cause); }
    finally { busy = false; }
  }

  function clearPreferences() {
    try {
      localStorage.removeItem('portico.ssr-svelte.appearance');
      window.dispatchEvent(new StorageEvent('storage', { key: 'portico.ssr-svelte.appearance' }));
    } catch (cause) { error = errorMessage(cause); }
  }

</script>

<div class="wp-settings">
  <section class="wp-settings-group" aria-labelledby="wp-general-title">
    <header><h2 id="wp-general-title">通用设置</h2><p>管理工作台显示和启动方式</p></header>
    <div class="wp-setting-row"><span><strong>界面主题</strong><small>配色和明暗模式会保存在此浏览器</small></span><AppearanceControls /></div>
    <label class="wp-setting-row"><span><strong>工作台名称</strong><small>显示在个人工作台中</small></span><input aria-label="工作台名称" bind:value={name} maxlength="40" /></label>
    <label class="wp-setting-row"><span><strong>紧凑布局</strong><small>减少列表间距，一屏显示更多内容</small></span><input type="checkbox" bind:checked={compact} /></label>
    <label class="wp-setting-row"><span><strong>启动时打开日历</strong><small>关闭时进入今日工作台</small></span><input type="checkbox" bind:checked={startInCalendar} /></label>
    <div class="wp-setting-row wp-static-row"><span><strong>界面语言</strong></span><span class="wp-readonly">简体中文</span></div>
  </section>

  <section class="wp-settings-group" aria-labelledby="wp-notification-title">
    <header><h2 id="wp-notification-title">通知设置</h2><p>仅影响本地工作台提醒，不会发送邮件或系统通知</p></header>
    <label class="wp-setting-row"><span><strong>任务截止提醒</strong><small>在工作台显示到期任务</small></span><input type="checkbox" bind:checked={notifications.tasks} /></label>
    <label class="wp-setting-row"><span><strong>团队消息</strong><small>在团队协同的通知页显示讨论动态</small></span><input type="checkbox" bind:checked={notifications.messages} /></label>
    <label class="wp-setting-row"><span><strong>邮件通知</strong><small>本地演示不发送邮件，此项仅保存偏好</small></span><input type="checkbox" bind:checked={notifications.email} /></label>
  </section>

  <section class="wp-settings-group" aria-labelledby="wp-advanced-title">
    <header><h2 id="wp-advanced-title">高级设置</h2><p>管理此浏览器保存的外观偏好</p></header>
    <div class="wp-setting-row"><span><strong>外观缓存</strong><small>重置配色和深色模式；不会删除工作记录</small></span><button type="button" class="wp-secondary-action" onclick={clearPreferences}>重置外观</button></div>
    <div class="wp-setting-row"><span><strong>旧版工作台数据</strong><small>将此浏览器保留的旧记录导入当前账号</small></span><button type="button" class="wp-secondary-action" disabled={busy} onclick={importLegacy}>导入旧版数据</button></div>
    <div class="wp-setting-row"><span><strong>当前账号</strong><small>退出后需要重新登录</small></span><button type="button" class="wp-secondary-action" disabled={busy} onclick={logout}>退出登录</button></div>
  </section>

  <section class="wp-settings-group wp-about" aria-labelledby="wp-about-title">
    <header><h2 id="wp-about-title">关于工作台</h2><p>个人工作台 · 本地工作管理工具</p></header>
    <p>任务、项目、日程和业务记录按账号保存在服务端。主题配色与深浅模式只保存在此浏览器。</p>
  </section>
  {#if error}<p class="ws-form-error" role="alert">{error}</p>{/if}
  {#if notice}<p role="status">{notice}</p>{/if}
  <footer class="wp-settings-footer"><span aria-live="polite">{settingsState === 'saved' ? '设置已保存' : settingsState === 'dirty' ? '有未保存的更改' : '设置未更改'}</span><button type="button" disabled={busy || settingsState !== 'dirty'} onclick={persist}>保存设置</button></footer>
</div>
