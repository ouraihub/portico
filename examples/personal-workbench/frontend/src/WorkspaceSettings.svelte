<script lang="ts">
  import { untrack } from 'svelte';
  import AppearanceControls from './AppearanceControls.svelte';
  import LanguageSwitch from './LanguageSwitch.svelte';
  import type { WorkspaceData, WorkspaceNotifications } from './model.js';
  import { readLegacyData } from './model.js';
  import { api, errorMessage, type Settings } from './api.js';
  import { t, type LocalizedMessage } from './locale.js';
  import { showDesktopNotification } from './task-reminders.js';

  let { data, save, importWorkspace, desktopNotificationPermission, desktopNotifications, enableDesktopNotifications, setDesktopNotifications }: {
    data: WorkspaceData;
    save: (values: Settings) => Promise<void>;
    importWorkspace: (value: WorkspaceData) => Promise<void>;
    desktopNotificationPermission: NotificationPermission | 'unsupported';
    desktopNotifications: boolean;
    enableDesktopNotifications: () => Promise<NotificationPermission | 'unsupported'>;
    setDesktopNotifications: (enabled: boolean) => void;
  } = $props();
  let name = $state(untrack(() => data.name));
  let compact = $state(untrack(() => data.compact));
  let notifications = $state<WorkspaceNotifications>(untrack(() => ({ tasks: data.notifications?.tasks ?? true, messages: data.notifications?.messages ?? true, email: data.notifications?.email ?? false })));
  let requestingDesktop = $state(false);
  let testNotificationFailed = $state(false);
  let startInCalendar = $state(untrack(() => data.startInCalendar ?? false));
  let saved = $state(false);
  let busy = $state(false);
  let error = $state<LocalizedMessage>();
  let noLegacyData = $state(false);
  function valuesSnapshot(values: Settings) { return JSON.stringify(values); }
  const normalizedName = $derived(name.trim());
  const currentValues = $derived({ name: normalizedName, compact, notifications: { ...notifications }, startInCalendar });
  let savedSnapshot = $state(valuesSnapshot(untrack(() => currentValues)));
  const settingsState = $derived(valuesSnapshot(currentValues) === savedSnapshot ? (saved ? 'saved' : 'unchanged') : 'dirty');

  async function persist() {
    if (busy || settingsState !== 'dirty') return;
    const values = { ...currentValues, notifications: { ...currentValues.notifications } };
    busy = true;
    error = undefined;
    try { await save(values); savedSnapshot = valuesSnapshot(values); saved = true; }
    catch (cause) { error = choose => errorMessage(cause, choose); }
    finally { busy = false; }
  }
  async function enableDesktop() {
    if (requestingDesktop) return;
    requestingDesktop = true;
    try {
      if (await enableDesktopNotifications() === 'granted') setDesktopNotifications(true);
    } catch (cause) { error = choose => errorMessage(cause, choose); }
    finally { requestingDesktop = false; }
  }

  function sendTestNotification() {
    testNotificationFailed = false;
    try {
      const notice = showDesktopNotification($t('个人工作台 · 测试通知', 'Workbench · Test notification'), $t('这是一条测试通知，不会影响任务提醒。', 'This test notification does not affect task reminders.'), 'workbench-test');
      notice.onerror = () => { testNotificationFailed = true; };
    } catch (cause) {
      if (!(cause instanceof TypeError || cause instanceof DOMException)) throw cause;
      testNotificationFailed = true;
    }
  }

  async function importLegacy() {
    if (busy) return;
    busy = true;
    error = undefined;
    noLegacyData = false;
    try {
      const legacy = readLegacyData();
      if (!legacy) { noLegacyData = true; return; }
      const account = await api.me();
      const scope = `${legacy.tasks.length} ${$t('项任务', 'tasks')}, ${legacy.projects.length} ${$t('个项目', 'projects')}, ${legacy.schedule.length} ${$t('项日程', 'events')}, ${legacy.files.length + legacy.reviews.length + legacy.notes.length + legacy.people.length} ${$t('条记录', 'records')}, ${legacy.messages?.length ?? 0} ${$t('条讨论', 'messages')} ${$t('及工作台设置', 'and workbench settings')}`;
      if (window.confirm($t(`导入到 ${account.email}？\n导入范围：${scope}。原浏览器数据不会删除。`, `Import into ${account.email}?\nScope: ${scope}. The original browser data will be kept.`))) await importWorkspace(legacy);
    } catch (cause) {
      error = cause instanceof SyntaxError
        ? choose => choose('浏览器中的旧版工作台数据格式无效。', 'The legacy workbench data in this browser is invalid.')
        : choose => errorMessage(cause, choose);
    }
    finally { busy = false; }
  }


  function clearPreferences() {
    try {
      localStorage.removeItem('portico.ssr-svelte.appearance');
      window.dispatchEvent(new StorageEvent('storage', { key: 'portico.ssr-svelte.appearance' }));
    } catch (cause) { error = choose => errorMessage(cause, choose); }
  }
</script>

<div class="wp-settings">
  <section class="wp-settings-group" aria-labelledby="wp-general-title">
    <header><h2 id="wp-general-title">{$t('通用设置', 'General settings')}</h2><p>{$t('管理工作台显示和启动方式', 'Configure your workbench')}</p></header>
    <div class="wp-setting-row"><span><strong>{$t('界面主题', 'Appearance')}</strong><small>{$t('配色和明暗模式会保存在此浏览器', 'Theme and display mode are saved in this browser')}</small></span><AppearanceControls /></div>
    <label class="wp-setting-row"><span><strong>{$t('工作台名称', 'Workbench name')}</strong><small>{$t('显示在个人工作台中', 'Shown in your workbench')}</small></span><input aria-label={$t('工作台名称', 'Workbench name')} placeholder={$t('工作伙伴', 'Work partner')} bind:value={name} maxlength="40" /></label>
    <label class="wp-setting-row"><span><strong>{$t('紧凑布局', 'Compact layout')}</strong><small>{$t('减少列表间距，一屏显示更多内容', 'Reduce spacing to show more items')}</small></span><input type="checkbox" bind:checked={compact} /></label>
    <label class="wp-setting-row"><span><strong>{$t('启动时打开日历', 'Open calendar on start')}</strong><small>{$t('关闭时进入今日工作台', 'Otherwise open Today')}</small></span><input type="checkbox" bind:checked={startInCalendar} /></label>
    <div class="wp-setting-row"><span><strong>{$t('界面语言', 'Interface language')}</strong></span><LanguageSwitch /></div>
  </section>
  <section class="wp-settings-group" aria-labelledby="wp-notification-title">
    <header><h2 id="wp-notification-title">{$t('通知设置', 'Notifications')}</h2><p>{$t('管理任务提醒和团队动态。', 'Manage task reminders and team activity.')}</p></header>
    <label class="wp-setting-row"><span><strong>{$t('任务截止提醒', 'Task reminders')}</strong><small>{$t('显示工作台到期列表和任务定时提示；不影响已导入的系统日历', 'Show due tasks and timed reminders; imported calendar events are unaffected')}</small></span><input type="checkbox" bind:checked={notifications.tasks} /></label>
    <div class="wp-setting-row">
      <span><strong>{$t('浏览器桌面通知', 'Browser desktop notifications')}</strong><small>{$t('保持工作台打开，切到其他标签页或应用时也能收到到点提醒。此设置仅保存在当前浏览器。', 'Get due reminders in other tabs or apps while the workbench stays open. This preference is saved in this browser.')}</small></span>
      {#if desktopNotificationPermission === 'unsupported'}
        <small>{$t('需要受支持的桌面浏览器和 HTTPS 或本地地址。', 'Requires a supported desktop browser and HTTPS or a local address.')}</small>
      {:else if desktopNotificationPermission === 'denied'}
        <small>{$t('浏览器已阻止。请在此站点的权限设置中允许通知。', 'Blocked by your browser. Allow notifications in this site’s permissions.')}</small>
      {:else if desktopNotificationPermission === 'default'}
        <button type="button" class="wp-secondary-action" disabled={requestingDesktop} onclick={enableDesktop}>{requestingDesktop ? $t('正在请求…', 'Requesting…') : $t('开启桌面通知', 'Enable desktop notifications')}</button>
      {:else}
        <input type="checkbox" aria-label={$t('浏览器桌面通知', 'Browser desktop notifications')} checked={desktopNotifications} onchange={({ currentTarget }) => setDesktopNotifications(currentTarget.checked)} />
      {/if}
    </div>
    {#if desktopNotificationPermission === 'granted'}
      <div class="wp-setting-row">
        <span>
          <strong>{$t('测试桌面通知', 'Test desktop notification')}</strong>
          <small>{$t('立即发送一条测试通知，不必等待任务到期。', 'Send a test notification now, without waiting for a task to be due.')}</small>
          {#if testNotificationFailed}<small role="alert">{$t('发送失败，请检查浏览器和系统的通知设置。', 'Could not send a notification. Check your browser and system notification settings.')}</small>{/if}
        </span>
        <button type="button" class="wp-secondary-action" onclick={sendTestNotification}>{$t('发送测试通知', 'Send test notification')}</button>
      </div>
    {/if}
    <label class="wp-setting-row"><span><strong>{$t('团队消息', 'Team messages')}</strong><small>{$t('在团队协同的通知页显示讨论动态', 'Show discussions in Team activity')}</small></span><input type="checkbox" bind:checked={notifications.messages} /></label>
    <label class="wp-setting-row"><span><strong>{$t('邮件通知', 'Email notifications')}</strong><small>{$t('当前版本只保存偏好，不发送邮件', 'Preference only; email delivery is not available')}</small></span><input type="checkbox" bind:checked={notifications.email} /></label>
  </section>
  <section class="wp-settings-group" aria-labelledby="wp-advanced-title">
    <header><h2 id="wp-advanced-title">{$t('高级设置', 'Advanced')}</h2><p>{$t('管理此浏览器保存的外观偏好', 'Manage appearance preferences saved in this browser')}</p></header>
    <div class="wp-setting-row"><span><strong>{$t('外观缓存', 'Appearance cache')}</strong><small>{$t('重置配色和深色模式；不会删除工作记录', 'Reset theme and dark mode; work records are kept')}</small></span><button type="button" class="wp-secondary-action" onclick={clearPreferences}>{$t('重置外观', 'Reset appearance')}</button></div>
    <div class="wp-setting-row"><span><strong>{$t('旧版工作台数据', 'Legacy workbench data')}</strong><small>{$t('将此浏览器保留的旧记录导入当前账号', 'Import old browser data into this account')}</small></span><button type="button" class="wp-secondary-action" disabled={busy} onclick={importLegacy}>{$t('导入旧版数据', 'Import legacy data')}</button></div>
  </section>
  <section class="wp-settings-group wp-about" aria-labelledby="wp-about-title">
    <header><h2 id="wp-about-title">{$t('关于工作台', 'About')}</h2><p>{$t('个人工作台 · 本地工作管理工具', 'Personal workbench · Work management')}</p></header>
    <p>{$t('任务、项目、日程和业务记录按账号保存在服务端。语言与外观偏好保存在此浏览器。', 'Tasks, projects, events, and records are stored per account on the server. Language and appearance preferences are stored in this browser.')}</p>
  </section>
  {#if error}<p class="ws-form-error" role="alert">{error($t)}</p>{/if}
  {#if noLegacyData}<p role="status">{$t('此浏览器没有旧版工作台数据。', 'No legacy workbench data was found in this browser.')}</p>{/if}
  <footer class="wp-settings-footer"><span aria-live="polite">{settingsState === 'saved' ? $t('设置已保存', 'Settings saved') : settingsState === 'dirty' ? $t('有未保存的更改', 'Unsaved changes') : $t('设置未更改', 'No changes')}</span><button type="button" disabled={busy || settingsState !== 'dirty'} onclick={persist}>{$t('保存设置', 'Save settings')}</button></footer>
</div>
