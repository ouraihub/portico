<script lang="ts">
  import { untrack } from 'svelte';
  import AppearanceControls from './AppearanceControls.svelte';
  import type { WorkspaceData, WorkspaceNotifications } from './model.js';

  let { data, save, clearPreferences }: {
    data: WorkspaceData;
    save: (values: { name: string; compact: boolean; notifications: WorkspaceNotifications; startInCalendar: boolean }) => void;
    clearPreferences: () => void;
  } = $props();

  let name = $state(untrack(() => data.name));
  let compact = $state(untrack(() => data.compact));
  let notifications = $state<WorkspaceNotifications>(untrack(() => ({ tasks: data.notifications?.tasks ?? true, messages: data.notifications?.messages ?? true, email: data.notifications?.email ?? false })));
  let startInCalendar = $state(untrack(() => data.startInCalendar ?? false));
  let saved = $state(false);
  function valuesSnapshot(values: { name: string; compact: boolean; notifications: WorkspaceNotifications; startInCalendar: boolean }) {
    return JSON.stringify(values);
  }
  const normalizedName = $derived(name.trim() || data.name);
  const currentValues = $derived({ name: normalizedName, compact, notifications: { ...notifications }, startInCalendar });
  let savedSnapshot = $state(valuesSnapshot(untrack(() => ({ name: data.name, compact: data.compact, notifications: { tasks: data.notifications?.tasks ?? true, messages: data.notifications?.messages ?? true, email: data.notifications?.email ?? false }, startInCalendar: data.startInCalendar ?? false }))));
  const settingsState = $derived(valuesSnapshot(currentValues) === savedSnapshot ? (saved ? 'saved' : 'unchanged') : 'dirty');
  function persist() {
    if (settingsState !== 'dirty') return;
    const values = { ...currentValues, notifications: { ...currentValues.notifications } };
    save(values);
    name = values.name;
    savedSnapshot = valuesSnapshot(values);
    saved = true;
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
  </section>

  <section class="wp-settings-group wp-about" aria-labelledby="wp-about-title">
    <header><h2 id="wp-about-title">关于工作台</h2><p>个人工作台 · 本地工作管理工具</p></header>
    <p>用于整理任务、项目、日程、资料与团队协作记录。工作数据保存在当前浏览器中，不会自动同步到其他设备或发送至服务器。</p>
  </section>
  <footer class="wp-settings-footer"><span aria-live="polite">{settingsState === 'saved' ? '设置已保存' : settingsState === 'dirty' ? '有未保存的更改' : '设置未更改'}</span><button type="button" disabled={settingsState !== 'dirty'} onclick={persist}>保存设置</button></footer>
</div>
