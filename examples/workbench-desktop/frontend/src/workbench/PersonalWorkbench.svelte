<script lang="ts">
  import { tick } from 'svelte';
  import Bell from '@lucide/svelte/icons/bell';
  import ArrowLeft from '@lucide/svelte/icons/arrow-left';
  import SquareTerminal from '@lucide/svelte/icons/square-terminal';
  import House from '@lucide/svelte/icons/house';
  import ListChecks from '@lucide/svelte/icons/list-checks';
  import Columns3 from '@lucide/svelte/icons/columns-3';
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left';
  import FolderOpen from '@lucide/svelte/icons/folder-open';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
  import NotebookPen from '@lucide/svelte/icons/notebook-pen';
  import Users from '@lucide/svelte/icons/users';
  import Settings from '@lucide/svelte/icons/settings';
  import Search from '@lucide/svelte/icons/search';
  import Menu from '@lucide/svelte/icons/menu';
  import Plus from '@lucide/svelte/icons/plus';
  import { Button } from '$lib/components/ui/button/index.js';
  import AppearanceControls from '../lib/components/AppearanceControls.svelte';
  import Overview from '../dashboard/Overview.svelte';
  import Tasks from '../tasks/Tasks.svelte';
  import TaskList from '../tasks/TaskList.svelte';
  import TaskToolbar from '../tasks/TaskToolbar.svelte';
  import TaskAvatar from '../lib/components/TaskAvatar.svelte';
  import TaskCreateForm from '../tasks/TaskCreateForm.svelte';
  import DueReminderDialog from '../tasks/DueReminderDialog.svelte';
  import CalendarSchedule from '../calendar/CalendarSchedule.svelte';
  import ProjectBoard from '../projects/ProjectBoard.svelte';
  import RecordEditor from '../records/RecordEditor.svelte';
  import WorkspaceRecords from '../records/WorkspaceRecords.svelte';
  import WorkspacePeople from '../records/WorkspacePeople.svelte';
  import WorkspaceSettings from './WorkspaceSettings.svelte';
  import LogSettings from './LogSettings.svelte';
  import UserManagement from './UserManagement.svelte';
  import { adminActions, desktop } from '../desktop.js';
  import { localDate, type Entry, type Status, type Task, type WorkspaceData } from '../model.js';
  import { api, errorMessage, type Settings as WorkspacePreferences, type WorkspaceResponse } from '../api.js';
  import type { TaskScope } from '../tasks/task-list.js';
  import { isDue, pendingReminders, reminderKey, reminderText, showDesktopNotification } from '../tasks/task-reminders.js';
  import LogOut from '@lucide/svelte/icons/log-out';
  import { t, statusLabel, type LocalizedMessage } from '../locale.js';

  const panels = $derived([
    { id: 'today', name: $t('今日工作台', 'Today'), icon: House },
    { id: 'tasks', name: $t('任务清单', 'Task list'), icon: ListChecks },
    { id: 'board', name: $t('任务看板', 'Task board'), icon: Columns3 },
    { id: 'calendar', name: $t('日历视图', 'Calendar'), icon: CalendarDays },
    { id: 'projects', name: $t('项目看板', 'Projects'), icon: PanelsTopLeft },
    { id: 'files', name: $t('资料归档', 'Files'), icon: FolderOpen },
    { id: 'schedule', name: $t('日程安排', 'Schedule'), icon: CalendarDays },
    { id: 'reviews', name: $t('复盘中心', 'Reviews'), icon: RotateCcw },
    { id: 'notes', name: $t('工作纪要', 'Notes'), icon: NotebookPen },
    { id: 'people', name: $t('团队协同', 'Team'), icon: Users },
    { id: 'users', name: $t('用户管理', 'User management'), icon: Users },
    { id: 'settings', name: $t('系统设置', 'Settings'), icon: Settings },
    { id: 'logs', name: $t('诊断日志', 'Diagnostic logs'), icon: SquareTerminal },
  ] as const);
  type Panel = typeof panels[number]['id'];
  const labels = $derived({
    tasks: $t('新建任务', 'New task'), projects: $t('新建项目', 'New project'), files: $t('上传', 'Upload'), schedule: $t('新建日程', 'New event'),
    reviews: $t('发起复盘', 'New review'), notes: $t('新建纪要', 'New note'), people: $t('添加成员', 'Add member'),
  });
  type CreateKind = keyof typeof labels;
  const subheadings = $derived({
    calendar: $t('查看日程安排，规划工作时间', 'See upcoming events and plan your time'), projects: $t('可视化管理项目进度', 'Track project progress'), files: $t('统一管理项目资料与文档', 'Organize project files and documents'),
    schedule: $t('管理工作日程，合理安排时间', 'Manage your work schedule'), reviews: $t('总结经验，持续改进', 'Capture lessons and next steps'), notes: $t('记录会议要点，沉淀知识', 'Keep meeting notes and decisions'),
    people: $t('高效协作，共同前进', 'Organize team records and discussions'), settings: $t('个性化配置，提升效率', 'Set up your workbench'),
    logs: $t('查看请求、桌面运行和外网发布记录', 'Inspect requests, desktop activity, and publication events'),
    users: $t('管理可以登录工作台的账号', 'Manage who can sign in to the workbench'),
  } satisfies Partial<Record<Panel, string>>);
  type TaskDefaults = Pick<Task, 'priority' | 'urgent'> & { status?: 'todo' | 'in_progress' };

  function fromHash() {
    const hash = location.hash.split('?')[0];
    return panels.find(item => '#' + item.id === hash)?.id ?? (hash === '#mine' ? 'tasks' : !hash && data.startInCalendar ? 'calendar' : 'today');
  }
  const pendingTasksHash = '#tasks?status=pending';
  function scopeFromHash(): TaskScope {
    const scope = new URLSearchParams(location.hash.split('?')[1]).get('scope');
    return scope === 'due' || scope === 'urgent' || scope === 'done' ? scope : '';
  }
  let today = $state(localDate());
  let utcOffsetMinutes = $state(480);
  let now = $state(0);
  let clockBase = 0;
  let clockSample = 0;
  let openedAt = $state<number>();
  const desktopPreferenceKey = 'portico.personal-workbench.desktop-notifications';
  function notificationPermission(): NotificationPermission | 'unsupported' {
    return window.isSecureContext && typeof Notification !== 'undefined' ? Notification.permission : 'unsupported';
  }
  function readDesktopPreference() {
    try { return localStorage.getItem(desktopPreferenceKey) === 'true'; } catch { return false; }
  }
  let desktopNotificationPermission = $state(notificationPermission());
  let desktopNotifications = $state(readDesktopPreference());
  let inBackground = $state(document.hidden || !document.hasFocus());
  const notifiedReminders = new Set<string>();
  let taskScope = $state<TaskScope>(scopeFromHash());
  let data = $state<WorkspaceData>({ tasks: [], projects: [], schedule: [], files: [], reviews: [], notes: [], people: [], name: '', compact: false, messages: [], notifications: { tasks: true, messages: true, email: false }, startInCalendar: false });
  let selected = $state<Panel>(fromHash());
  let access = $state<{ userManagement: boolean; lanUrl: string | null }>();
  let checkingAccess = $state(false);
  const admin = $derived($desktop && access?.userManagement === true ? adminActions($desktop) : null);
  $effect(() => {
    access = undefined;
    checkingAccess = false;
    if (!$desktop) return;
    let active = true;
    checkingAccess = true;
    void api.access().then(result => {
      if (active) access = result;
    }, () => { /* Keep administrator controls unavailable. */ }).finally(() => {
      if (active) checkingAccess = false;
    });
    return () => { active = false; };
  });
  let taskProject = $state(new URLSearchParams(location.hash.split('?')[1]).get('project') ?? '');
  let taskList = $state<ReturnType<typeof TaskList>>();
  let taskFilter = $state<Status | 'pending' | ''>(location.hash === pendingTasksHash ? 'pending' : '');
  let initialBoardView = $state<'status' | 'matrix'>(location.hash === '#board?view=status' ? 'status' : 'matrix');
  let current = $derived(panels.find(panel => panel.id === selected)!);
  let supportPage = $derived(selected in subheadings ? selected as keyof typeof subheadings : null);
  let createKind = $derived(selected === 'today' || selected === 'board' || selected === 'tasks' ? 'tasks' : selected === 'calendar' ? 'schedule' : selected in labels ? selected as CreateKind : null);
  let heading = $state<HTMLHeadingElement>();
  let menu: HTMLDialogElement;
  let menuButton: HTMLButtonElement;
  let menuOpen = $state(false);
  let query = $state('');
  let search = $derived(query.trim().toLowerCase());
  let results = $derived(search ? [
    ...data.tasks.map(item => ({ panel: 'tasks' as const, id: item.id, label: item.title, detail: statusLabel($t, item.status) })),
    ...data.projects.map(item => ({ panel: 'projects' as const, id: item.id, label: item.name, detail: item.detail })),
    ...data.schedule.map(item => ({ panel: 'schedule' as const, id: item.id, label: item.title, detail: `${item.date} ${item.time}` })),
    ...(['files', 'reviews', 'notes', 'people'] as const).flatMap(panel => data[panel].map(item => ({ panel, id: item.id, label: item.title, detail: item.detail }))),
  ].filter(item => (item.label + ' ' + item.detail).toLowerCase().includes(search)) : []);
  let recordEditor: ReturnType<typeof RecordEditor>;
  let settingsPanel = $state<ReturnType<typeof WorkspaceSettings>>();
  let refreshInFlight = false;
  let writesInFlight = 0;
  let editEpoch = 0;

  function hasDraft() {
    return taskDrawer?.open || recordEditor?.hasDraft() || settingsPanel?.hasDraft() ||
      !!document.querySelector('dialog[open]');
  }

  async function write<T>(operation: () => Promise<T>): Promise<T> {
    writesInFlight++;
    editEpoch++;
    try { return await operation(); }
    finally { writesInFlight--; }
  }
  let taskDrawer: HTMLDialogElement;
  let taskTrigger: HTMLElement | undefined;
  let taskDefaults = $state<TaskDefaults>();
  let editedTask = $state<Task>();
  let taskFormVersion = $state(0);
  const remindersEnabled = $derived(data.notifications?.tasks !== false);
  const reminders = $derived(remindersEnabled ? pendingReminders(data.tasks, now) : []);
  const dueReminders = $derived(reminders.filter(task => isDue(task, now)));
  const dateOnly = $derived(remindersEnabled ? data.tasks.filter(task => task.status !== 'completed' && !task.dueTime && task.dueDate && task.dueDate <= today) : []);
  let reminderPanel: HTMLElement;
  const featuredReminder = $derived(dueReminders[0] ?? reminders[0]);
  let acknowledging = $state<string>();
  let reminderError = $state<LocalizedMessage>();
  let feedback = $state<LocalizedMessage>();
  let loading = $state(true);
  let signingOut = $state(false);
  let signOutError = $state<unknown>();

  async function signOut() {
    if (signingOut) return;
    signingOut = true;
    signOutError = undefined;
    try { await api.logout(); location.replace('/login'); }
    catch (cause) { signOutError = cause; signingOut = false; }
  }
  let settingsVersion = $state(0);
  function applyWorkspace(response: WorkspaceResponse) {
    data = response.workspace;
    today = response.today;
    utcOffsetMinutes = response.utcOffsetMinutes;
    clockBase = response.serverTime;
    openedAt ??= clockBase;
    clockSample = Date.now();
    now = clockBase;
    settingsVersion++;
  }
  async function loadWorkspace() {
    if (refreshInFlight || writesInFlight || hasDraft()) return false;
    refreshInFlight = true;
    const epoch = editEpoch;
    try {
      const response = await api.workspace();
      if (epoch !== editEpoch || hasDraft()) return false;
      applyWorkspace(response);
      return true;
    } catch (cause) {
      feedback = choose => errorMessage(cause, choose);
      if ((cause as { status?: number })?.status === 401) location.replace('/login');
      return false;
    } finally { loading = false; refreshInFlight = false; }
  }
  void loadWorkspace().then(ok => { if (ok && !location.hash) selected = fromHash(); });

  function onForeground() {
    const wasInBackground = inBackground;
    refreshClock();
    if (wasInBackground && !inBackground && !loading) void loadWorkspace();
  }

  function refreshClock() {
    desktopNotificationPermission = notificationPermission();
    inBackground = document.hidden || !document.hasFocus();
    if (!clockBase) return;
    now = clockBase + Math.floor((Date.now() - clockSample) / 1000);
    today = new Date((now + utcOffsetMinutes * 60) * 1000).toISOString().slice(0, 10);
  }
  async function enableDesktopNotifications() {
    if (typeof Notification === 'undefined' || !window.isSecureContext) return 'unsupported' as const;
    desktopNotificationPermission = await Notification.requestPermission();
    return desktopNotificationPermission;
  }
  function setDesktopNotifications(enabled: boolean) {
    desktopNotifications = enabled;
    try { localStorage.setItem(desktopPreferenceKey, String(enabled)); } catch { /* Keep the preference for this tab. */ }
  }

  async function acknowledge(task: Task) {
    if (acknowledging || task.reminderAt == null || task.reminderVersion == null) return;
    const key = reminderKey(task);
    acknowledging = key;
    reminderError = undefined;
    try {
      const { id, reminderVersion, reminderAt } = task;
      await write(() => api.acknowledgeReminder(id, reminderVersion, reminderAt));
      const current = data.tasks.find(item => reminderKey(item) === key);
      if (current) current.reminderAcknowledged = true;
    } catch (cause) { reminderError = choose => errorMessage(cause, choose); }
    finally { acknowledging = undefined; }
  }

  async function viewReminder(task: Task) {
    if (reminderPanel?.matches(':popover-open')) reminderPanel.hidePopover();
    await open('tasks', { itemId: task.id });
    await startCreate('tasks', undefined, task);
  }

  $effect(() => {
    const start = openedAt;
    if (start == null) return;
    for (const task of dueReminders) {
      const key = reminderKey(task);
      if (task.dueAt! <= start || notifiedReminders.has(key)) continue;
      notifiedReminders.add(key);
      if (!desktopNotifications || !inBackground || desktopNotificationPermission !== 'granted') continue;
      try {
        showDesktopNotification($t('任务时间到了', 'Task due now'), `${task.title}\n${reminderText(task, now, $t)}`, key);
      } catch (cause) {
        // Some browsers expose the API but do not support notifications from a page.
        if (!(cause instanceof TypeError || cause instanceof DOMException)) throw cause;
      }
    }
  });

  $effect(() => {
    const timer = window.setInterval(refreshClock, 2_000);
    return () => window.clearInterval(timer);
  });


  function closeMenuOnDesktop() {
    if (menu.open && !menuButton.getClientRects().length) { menu.close(); heading?.focus(); }
  }


  function syncPanel() {
    selected = fromHash();
    taskFilter = location.hash === pendingTasksHash ? 'pending' : '';
    taskScope = scopeFromHash();
    taskProject = selected === 'tasks' ? new URLSearchParams(location.hash.split('?')[1]).get('project') ?? '' : '';
    initialBoardView = location.hash === '#board?view=status' ? 'status' : 'matrix';
    if (menu.open) menu.close();
    query = '';
    feedback = undefined;
  }

  async function open(panel: Panel, { create = false, itemId, pending = false, scope = '' }: {
    create?: boolean; itemId?: string; pending?: boolean; scope?: TaskScope;
  } = {}) {
    const hash = pending ? pendingTasksHash : scope ? `#${panel}?scope=${scope}` : '#' + panel;
    if (hash !== location.hash && (panel !== 'today' || location.hash || data.startInCalendar)) history.pushState(null, '', hash);
    syncPanel();
    await tick();
    if (itemId && taskList && panel === 'tasks') {
      await taskList.reveal(itemId);
      return;
    }
    const target = itemId ? document.getElementById(`pw-item-${itemId}`) : null;
    (target ?? heading)?.focus();
    if (create && createKind) await startCreate(createKind);
  }

  function follow(event: MouseEvent, panel: Panel) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void open(panel);
  }

  async function startCreate(action: CreateKind, defaults?: TaskDefaults, existing?: Task, record?: Entry, date?: string) {
    editEpoch++;
    if (action === 'tasks') {
      taskTrigger = document.activeElement instanceof HTMLElement ? document.activeElement : undefined;
      taskDefaults = defaults;
      editedTask = existing;
      taskFormVersion++;
      await tick();
      taskDrawer.showModal();
      taskDrawer.querySelector<HTMLInputElement>('input[name=title]')?.focus();
      return;
    }
    await recordEditor.open(action, record, date);
  }

  async function removeRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    if (!window.confirm($t(`删除「${item.title}」？此操作无法撤销。`, `Delete “${item.title}”? This cannot be undone.`))) return;
    try { await write(() => api.deleteEntry(item.id)); data[kind] = data[kind].filter(entry => entry.id !== item.id); feedback = choose => choose(`已移除：${item.title}`, `Removed: ${item.title}`); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function sendMessage(text: string) {
    const message = await write(() => api.message(text));
    data.messages = [...(data.messages ?? []), message];
  }

  async function toggleLike(id: string) {
    const message = data.messages?.find(item => item.id === id);
    if (!message) return;
    try { const result = await write(() => api.like(id, !message.liked)); data.messages = data.messages?.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function saveSettings(values: WorkspacePreferences) {
    Object.assign(data, await write(() => api.saveSettings(values)));
  }

  async function updateRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    try {
      const saved = await write(() => api.updateEntry(item.id, { completed: item.completed }));
      data[kind] = data[kind].map(entry => entry.id === saved.id ? saved : entry);
    } catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function saveTask(task: Omit<Task, 'id' | 'status' | 'revision'>) {
    const existing = editedTask;
    const result = await write(() => existing
      ? api.updateTask(existing.id, { ...task, revision: existing.revision, dueDate: task.dueDate ?? null, dueTime: task.dueTime ?? null, description: task.description ?? '', tags: task.tags ?? [], subtasks: task.subtasks ?? [] })
      : api.createTask({ ...task, status: taskDefaults?.status }));
    data.tasks = existing ? data.tasks.map(item => item.id === existing.id ? result : item) : [...data.tasks, result];
    taskDrawer.close();
    feedback = choose => choose(`已保存：${task.title}`, `Saved: ${task.title}`);
  }

  async function update(id: string, change: Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>) {
    const task = data.tasks.find(item => item.id === id);
    if (!task) return;
    const payload: Record<string, unknown> & { revision: number } = { ...change, revision: task.revision };
    if (Object.hasOwn(change, 'dueDate')) payload.dueDate = change.dueDate ?? null;
    if (Object.hasOwn(change, 'dueTime')) payload.dueTime = change.dueTime ?? null;
    try { const result = await write(() => api.updateTask(id, payload)); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function setTaskStatus(id: string, status: Status) {
    const task = data.tasks.find(item => item.id === id);
    if (!task || task.status === status) return;
    try { const result = await write(() => api.updateTask(id, { status, revision: task.revision })); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function batchStatus(ids: string[], status: Status) {
    try {
      const requested = new Set(ids);
      const items = data.tasks.filter(task => requested.has(task.id)).map(({ id, revision }) => ({ id, revision }));
      if (items.length !== requested.size) throw new Error('Task selection is stale');
      const changed = await write(() => api.batchStatus(items, status));
      data.tasks = data.tasks.map(task => changed.find(item => item.id === task.id) ?? task);
    } catch (cause) { feedback = choose => errorMessage(cause, choose); throw cause; }
  }
  async function refreshOverview() {
    if (await loadWorkspace()) feedback = choose => choose('工作台数据已刷新', 'Workbench refreshed');
  }
</script>

<svelte:window onpopstate={syncPanel} onhashchange={syncPanel} onfocus={onForeground} onblur={refreshClock} onresize={closeMenuOnDesktop} onstorage={(event) => { if (event.key === desktopPreferenceKey || event.key === null) desktopNotifications = readDesktopPreference(); }} />
<svelte:document onvisibilitychange={onForeground} />

{#snippet panelLinks()}
  {#each panels as panel (panel.id)}
    {#if (panel.id !== 'logs' && panel.id !== 'users') || admin}
      <a href={'#' + panel.id} aria-current={selected === panel.id ? 'location' : undefined} onclick={(event) => follow(event, panel.id)}>
        <panel.icon size={18} aria-hidden="true" /><span>{panel.name}</span>
      </a>
    {/if}
  {/each}
{/snippet}

{#snippet reminderBell()}
  {@const count = reminders.length + dateOnly.length}
  <button type="button" class="tl-bell" aria-label={$t(`任务提醒 ${count} 项`, `Task reminders: ${count}`)} popovertarget="pw-reminders"><Bell size={23} aria-hidden="true" />{#if count}<sup>{count}</sup>{/if}</button>
  <div id="pw-reminders" popover class="tl-popover pw-reminder-list" bind:this={reminderPanel}>
    <h2>{$t('任务提醒', 'Task reminders')}</h2>
    {#if reminders.length}
      <h3>{$t('待确认提醒', 'Unacknowledged reminders')}</h3>
      <ul>{#each reminders as task (task.id)}
        <li><button type="button" onclick={() => viewReminder(task)}><strong>{task.title}</strong><small>{reminderText(task, now, $t)}</small></button>
          <button type="button" disabled={!!acknowledging} aria-label={$t('确认提醒：', 'Acknowledge: ') + task.title} onclick={() => acknowledge(task)}>{$t('知道了', 'Got it')}</button></li>
      {/each}</ul>
    {/if}
    {#if dateOnly.length}
      <h3>{$t('按日期到期', 'Due by date')}</h3>
      {#each dateOnly as task (task.id)}<button type="button" onclick={() => viewReminder(task)}>{task.title}</button>{/each}
    {/if}
    {#if !count}<p>{remindersEnabled ? $t('没有待处理的提醒', 'No pending reminders') : $t('任务提醒已关闭', 'Task reminders are off')}</p>{/if}
  </div>
{/snippet}

{#snippet boardTools()}
  <TaskToolbar workspace bind:query {reminderBell} />
{/snippet}

{#snippet searchMatches()}
  <section class="pw-card pw-search-results" aria-label={$t('搜索结果', 'Search results')}><ul class="pw-records">
    {#each results as result (result.panel + result.id)}
      <li><button onclick={() => open(result.panel, { itemId: result.id })}><strong>{result.label}</strong><small>{panels.find(panel => panel.id === result.panel)?.name} · {result.detail}</small></button></li>
    {:else}<li class="pw-empty">{$t('没有找到匹配项目。', 'No matching items.')}</li>{/each}
  </ul></section>
{/snippet}

{#if loading}<p class="pw-muted" role="status">{$t('工作台加载中…', 'Loading workbench…')}</p>{/if}
<div class="pw-shell list-shell" class:ws-admin-shell={selected === 'logs' || selected === 'users'} class:compact={data.compact} class:board-shell={selected === 'board'}>
  <aside class="pw-sidebar">
    <a class="pw-brand" href="#today" onclick={(event) => follow(event, 'today')}>
      <TaskAvatar />{$t('个人工作台', 'Workbench')}
    </a>
    <div class="pw-mobile-actions"><button class="pw-menu" type="button" bind:this={menuButton} aria-label={$t('工作台菜单', 'Workbench menu')} aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="pw-menu-drawer" onclick={() => {
      menu.showModal();
      menuOpen = true;
    }}><Menu size={20} aria-hidden="true" />{$t('菜单', 'Menu')}</button></div>
    <nav class="pw-nav pw-nav-desktop" aria-label={$t('工作台菜单', 'Workbench menu')}>
      {@render panelLinks()}
    </nav>
    <div class="pw-account-actions">
      <button class="pw-signout" type="button" disabled={signingOut} onclick={signOut}><LogOut size={18} aria-hidden="true" />{$t('退出登录', 'Sign out')}</button>
    </div>
    <svg class="tl-rail-art" viewBox="0 0 176 265" aria-hidden="true" focusable="false">
      <path d="M0 109c28-8 60-37 95-63 18-14 26-5 43 10l38 36v173H0Z" fill="currentColor" opacity=".07" />
      <path d="M0 144c54 8 83 37 176 12v109H0Z" fill="currentColor" opacity=".11" />
      <path d="M0 207c64-33 110-42 176-20v78H0Z" fill="var(--tl-wash)" opacity=".78" />
      <g fill="currentColor" opacity=".36">
        <path d="M23 118c-13 0-14-10-8-21 2-4 4-18 8-18 5 0 8 15 10 20 4 9 3 19-10 19Zm-2-2h4v11h-4Z" />
        <path d="M52 130c-9 0-10-8-6-15 2-4 4-11 6-11 3 0 5 7 7 11 4 7 3 15-7 15Zm-2-1h4v7h-4Z" />
      </g>
      <path d="M130 172c-25 0-27-16-17-34 8-16 11-27 17-27 8 0 11 15 18 27 9 18 6 34-18 34Zm-3-3h6v15h-6Z" fill="currentColor" opacity=".58" />
    </svg>
  </aside>
  <main class="pw-main">
    {#if signOutError}<p class="ws-form-error" role="alert">{errorMessage(signOutError, $t)}</p>{/if}
    {#if feedback}<p class="pw-muted" role="status">{feedback($t)}</p>{/if}
    <p class="sr-only" role="status">{featuredReminder ? $t(`${reminders.length} 项待确认提醒：${featuredReminder.title}`, `${reminders.length} pending ${reminders.length === 1 ? 'reminder' : 'reminders'}: ${featuredReminder.title}`) : ''}</p>
    {#if featuredReminder}
      {@const task = featuredReminder}
      {@const due = isDue(task, now)}
      <aside class="pw-reminder-banner" class:due aria-labelledby="pw-reminder-title">
        <div class="pw-reminder-message">
          <span class="pw-reminder-icon"><Bell size={22} aria-hidden="true" /></span>
          <div>
            <h2 id="pw-reminder-title">{due ? $t('任务已到时间', 'Task due now') : $t('任务即将到期', 'Task due soon')}</h2>
            <p><strong>{task.title}</strong><span>{reminderText(task, now, $t)}</span></p>
          </div>
        </div>
        <div class="pw-reminder-actions">
          {#if reminders.length > 1}<Button variant="ghost" popovertarget="pw-reminders">{$t(`全部提醒（${reminders.length}）`, `All reminders (${reminders.length})`)}</Button>{/if}
          <Button variant="outline" onclick={() => viewReminder(task)}>{$t('查看任务', 'View task')}</Button>
          <Button disabled={!!acknowledging} onclick={() => acknowledge(task)}>{$t('知道了', 'Got it')}</Button>
        </div>
        {#if reminderError}<p class="ws-form-error pw-reminder-error" role="alert">{reminderError($t)}</p>{/if}
      </aside>
    {/if}

    {#if selected === 'tasks'}
      <TaskList bind:this={taskList} bind:heading tasks={data.tasks} projects={data.projects} {today} {now} {reminderBell} owner={data.name || $t('工作伙伴', 'Work partner')}
        bind:project={taskProject} bind:filter={taskFilter} bind:scope={taskScope} setStatus={setTaskStatus} {batchStatus}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }} />
    {:else if selected === 'board'}
      <Tasks tasks={data.tasks} projects={data.projects} {today} initialView={initialBoardView} {update}
        toolbar={boardTools} bind:heading searchResults={search ? searchMatches : undefined}
        createTask={(defaults, trigger, status) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', { ...defaults, status }); }} />
    {:else if selected === 'today'}
      <Overview {data} {today} {now} {reminderBell} {open} bind:heading refresh={refreshOverview}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }}
        setStatus={setTaskStatus} />
    {:else if supportPage}
      <section class="ws-panel" class:ws-account-page={selected === 'users'} class:ws-log-page={selected === 'logs'} aria-labelledby="pw-workspace-title">
        {#if selected === 'logs'}
          <Button class="wp-log-back" variant="ghost" onclick={() => open('settings')}><ArrowLeft aria-hidden="true" />{$t('返回系统设置', 'Back to settings')}</Button>
        {/if}
        <header class="ws-heading">
          <div><h1 id="pw-workspace-title" tabindex="-1" bind:this={heading}>{current.name}</h1><p>{subheadings[supportPage]}</p></div>
          <div class="ws-heading-actions">
            {@render reminderBell()}
            {#if supportPage !== 'settings' && supportPage !== 'logs' && supportPage !== 'users'}
              <label class="tl-search"><Search size={20} aria-hidden="true" /><input type="search" aria-label={$t(`搜索${current.name}`, `Search ${current.name.toLowerCase()}`)} placeholder={$t(`搜索${current.name}…`, `Search ${current.name.toLowerCase()}…`)} bind:value={query} /></label>
              <button type="button" class="tl-profile" aria-label={$t('外观设置', 'Appearance')} popovertarget="ws-appearance"><TaskAvatar /></button>
              <div id="ws-appearance" popover class="tl-popover"><AppearanceControls /></div>
            {/if}
            {#if createKind && supportPage !== 'projects' && supportPage !== 'calendar'}<button class="ws-add" type="button" onclick={() => createKind && startCreate(createKind)}><Plus size={18} aria-hidden="true" />{labels[createKind]}</button>{/if}
          </div>
        </header>
        {#if selected === 'calendar' || selected === 'schedule'}
          <CalendarSchedule appointments={data.schedule} {today} calendar={selected === 'calendar'} {query} create={(date) => startCreate('schedule', undefined, undefined, undefined, date)} />
        {:else if selected === 'projects'}
          <ProjectBoard projects={data.projects} tasks={data.tasks} {today} {query} create={() => startCreate('projects')} />
        {:else if selected === 'files' || selected === 'reviews' || selected === 'notes'}
          {@const recordKind = selected}
          {#key recordKind}
            <WorkspaceRecords kind={recordKind} entries={data[recordKind]} {query} {today} create={() => startCreate(recordKind)}
              edit={(item) => startCreate(recordKind, undefined, undefined, item)} remove={(item) => removeRecord(recordKind, item)}
              update={(item) => updateRecord(recordKind, item)} />
          {/key}
        {:else if selected === 'people'}
          <WorkspacePeople people={data.people} files={data.files} messages={data.messages ?? []} {query}
            send={sendMessage} {toggleLike} messagesEnabled={data.notifications?.messages} />
        {:else if selected === 'settings'}
          {#if !loading}{#key settingsVersion}<WorkspaceSettings bind:this={settingsPanel} {data} {admin} lanUrl={access?.lanUrl ?? undefined} openLogs={() => void open('logs')} save={saveSettings} {desktopNotificationPermission} {desktopNotifications} {enableDesktopNotifications} {setDesktopNotifications} />{/key}{/if}
        {:else if selected === 'users'}
          <div class="wp-settings">
            {#if admin}
              <UserManagement {admin} />
            {:else}
              <p class="pw-muted" role="status">{checkingAccess ? $t('正在检查权限…', 'Checking access…') : $t('用户管理仅在桌面管理员登录后可用。', 'User management requires a signed-in desktop administrator.')}</p>
            {/if}
          </div>
        {:else if selected === 'logs'}
          <div class="wp-settings">
            {#if admin}
              <LogSettings {admin} />
            {:else}
              <p class="pw-muted" role="status">{checkingAccess ? $t('正在检查权限…', 'Checking access…') : $t('诊断日志仅在桌面管理员登录后可用。', 'Diagnostic logs require a signed-in desktop administrator.')}</p>
            {/if}
          </div>
        {/if}
      </section>
    {/if}
  </main>
</div>
<DueReminderDialog dueTasks={dueReminders} {openedAt} acknowledging={!!acknowledging} error={reminderError} {acknowledge} view={viewReminder} />

<dialog class="pw-menu-drawer" id="pw-menu-drawer" aria-labelledby="pw-menu-title" bind:this={menu} onclose={() => menuOpen = false}>
  <div class="pw-card-head"><h2 id="pw-menu-title">{$t('工作台菜单', 'Workbench menu')}</h2><button type="button" onclick={() => menu.close()}>{$t('关闭', 'Close')}</button></div>
  <nav class="pw-nav" aria-label={$t('工作台菜单', 'Workbench menu')}>{@render panelLinks()}</nav>
</dialog>

<dialog class="pw-task-drawer" aria-labelledby="pw-task-drawer-title" bind:this={taskDrawer} onclose={() => taskTrigger?.focus({ preventScroll: true })}>
  {#key taskFormVersion}
    <TaskCreateForm projects={data.projects} defaults={taskDefaults} existing={editedTask} {utcOffsetMinutes} close={() => taskDrawer.close()} save={saveTask} />
  {/key}
</dialog>

<RecordEditor bind:this={recordEditor} {labels} {today} {data} onSaved={message => feedback = message} />
