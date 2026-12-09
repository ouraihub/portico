<script lang="ts">
  import { tick } from 'svelte';
  import Bell from '@lucide/svelte/icons/bell';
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
  import AppearanceControls from './AppearanceControls.svelte';
  import Overview from './Overview.svelte';
  import Tasks from './Tasks.svelte';
  import TaskList from './TaskList.svelte';
  import TaskAvatar from './TaskAvatar.svelte';
  import TaskCreateForm from './TaskCreateForm.svelte';
  import DueReminderDialog from './DueReminderDialog.svelte';
  import CalendarSchedule from './CalendarSchedule.svelte';
  import ProjectBoard from './ProjectBoard.svelte';
  import WorkspaceRecords from './WorkspaceRecords.svelte';
  import WorkspacePeople from './WorkspacePeople.svelte';
  import WorkspaceSettings from './WorkspaceSettings.svelte';
  import { localDate, type Entry, type Status, type Task, type WorkspaceData } from './model.js';
  import { api, errorMessage, type Settings as WorkspacePreferences, type WorkspaceResponse } from './api.js';
  import type { TaskScope } from './task-list.js';
  import { isDue, pendingReminders, reminderKey, reminderText } from './task-reminders.js';
  import LanguageSwitch from './LanguageSwitch.svelte';
  import LogOut from '@lucide/svelte/icons/log-out';
  import { t, statusLabel, type LocalizedMessage } from './locale.js';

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
    { id: 'settings', name: $t('系统设置', 'Settings'), icon: Settings },
  ] as const);
  type Panel = typeof panels[number]['id'];
  const labels = $derived({
    tasks: $t('新建任务', 'New task'), projects: $t('新建项目', 'New project'), files: $t('上传', 'Upload'), schedule: $t('新建日程', 'New event'),
    reviews: $t('发起复盘', 'New review'), notes: $t('新建纪要', 'New note'), people: $t('添加成员', 'Add member'),
  });
  type CreateKind = keyof typeof labels;
  type RecordKind = Exclude<CreateKind, 'tasks'>;
  type EntryPanel = Extract<CreateKind, 'files' | 'reviews' | 'notes' | 'people'>;
  const entryPanels = $derived({
    files: $t('分类或来源', 'Category or source'), reviews: $t('结论与后续行动', 'Findings and next steps'), notes: $t('要点与待跟进事项', 'Key points and follow-ups'), people: $t('角色和职责', 'Role and responsibilities'),
  } satisfies Record<EntryPanel, string>);
  const subheadings = $derived({
    calendar: $t('查看日程安排，规划工作时间', 'See upcoming events and plan your time'), projects: $t('可视化管理项目进度', 'Track project progress'), files: $t('统一管理项目资料与文档', 'Organize project files and documents'),
    schedule: $t('管理工作日程，合理安排时间', 'Manage your work schedule'), reviews: $t('总结经验，持续改进', 'Capture lessons and next steps'), notes: $t('记录会议要点，沉淀知识', 'Keep meeting notes and decisions'),
    people: $t('高效协作，共同前进', 'Organize team records and discussions'), settings: $t('个性化配置，提升效率', 'Set up your workbench'),
  } satisfies Partial<Record<Panel, string>>);
  type TaskDefaults = Pick<Task, 'priority' | 'urgent'> & { status?: '待办' | '进行中' };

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
  let dialog: HTMLDialogElement;
  let taskDrawer: HTMLDialogElement;
  let taskTrigger: HTMLElement | undefined;
  let taskDefaults = $state<TaskDefaults>();
  let editedTask = $state<Task>();
  let taskFormVersion = $state(0);
  let kind = $state<RecordKind>('projects');
  let recordVersion = $state(0);
  let editedEntry = $state<Entry>();
  let recordError = $state<LocalizedMessage>();
  let recordSaving = $state(false);
  const remindersEnabled = $derived(data.notifications?.tasks !== false);
  const reminders = $derived(remindersEnabled ? pendingReminders(data.tasks, now) : []);
  const dueReminders = $derived(reminders.filter(task => isDue(task, now)));
  const dateOnly = $derived(remindersEnabled ? data.tasks.filter(task => task.status !== '已完成' && !task.dueTime && task.dueDate && task.dueDate <= today) : []);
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
    loading = true;
    try {
      applyWorkspace(await api.workspace());
      return true;
    } catch (cause) {
      feedback = choose => errorMessage(cause, choose);
      if ((cause as { status?: number })?.status === 401) location.href = '/login';
      return false;
    } finally { loading = false; }
  }
  void loadWorkspace().then(ok => { if (ok && !location.hash) selected = fromHash(); });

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
      await api.acknowledgeReminder(task.id, task.reminderVersion, task.reminderAt);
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
        const notice = new Notification($t('任务时间到了', 'Task due now'), {
          body: `${task.title}\n${reminderText(task, now, $t)}`,
          tag: key,
        });
        notice.onclick = () => {
          notice.close();
          window.focus();
        };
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
    kind = action;
    editedEntry = record;
    recordError = undefined;
    recordVersion++;
    await tick();
    const day = dialog.querySelector<HTMLInputElement>('input[name=date]');
    if (day) day.value = date ?? (action === 'schedule' ? today : '');
    dialog.showModal();
  }

  async function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    if (recordSaving) return;
    const editor = event.currentTarget;
    const values = new FormData(editor);
    const text = (key: string) => String(values.get(key) ?? '').trim();
    const action = kind;
    const previous = editedEntry;
    const attachment = values.get('file');
    const title = text('title') || (action === 'files' && attachment instanceof File ? attachment.name : '');
    const detail = text('detail');
    if (!title) { recordError = choose => choose('请输入名称或选择文件。', 'Enter a name or choose a file.'); return; }
    recordSaving = true;
    recordError = undefined;
    try {
      if (action === 'projects') {
        const project = await api.createProject({ name: title, detail, dueDate: text('date') || undefined });
        data.projects = [...data.projects, project];
      } else if (action === 'schedule') {
        const time = text('time');
        const endTime = text('endTime');
        if (endTime && endTime <= time) { recordError = choose => choose('结束时间必须晚于开始时间。', 'End time must be after start time.'); return; }
        const scope = text('scope');
        const appointment = await api.createAppointment({ date: text('date'), time, endTime: endTime || undefined, title, location: text('location') || undefined, scope: scope === 'team' || scope === 'shared' ? scope : 'mine' });
        data.schedule = [...data.schedule, appointment].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
      } else {
        let attachmentBase64: string | undefined;
        if (attachment instanceof File && attachment.name) {
          if (attachment.size > 512 * 1024) { recordError = choose => choose('附件不能超过 512 KB。', 'Attachments cannot exceed 512 KiB.'); return; }
          attachmentBase64 = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1] ?? ''); reader.onerror = () => reject(reader.error); reader.readAsDataURL(attachment); });
        }
        const payload: Record<string, unknown> = { kind: action, title, detail, date: previous?.date ?? today };
        if (action === 'notes') payload.shared = values.has('shared');
        if (action === 'reviews') { payload.completed = values.has('completed'); payload.category = text('category'); }
        if (action === 'files') { payload.category = text('category'); if (attachmentBase64 !== undefined) { payload.attachmentBase64 = attachmentBase64; payload.fileName = attachment instanceof File ? attachment.name : undefined; } }
        const item = previous ? await api.updateEntry(previous.id, payload) : await api.createEntry(payload);
        data[action] = previous ? data[action].map(entry => entry.id === previous.id ? item : entry) : [...data[action], item];
      }
      dialog.close();
      feedback = choose => choose(`已保存：${title}`, `Saved: ${title}`);
    } catch (cause) { recordError = choose => errorMessage(cause, choose); }
    finally { recordSaving = false; }
  }

  async function removeRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    if (!window.confirm($t(`删除「${item.title}」？此操作无法撤销。`, `Delete “${item.title}”? This cannot be undone.`))) return;
    try { await api.deleteEntry(item.id); data[kind] = data[kind].filter(entry => entry.id !== item.id); feedback = choose => choose(`已移除：${item.title}`, `Removed: ${item.title}`); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function sendMessage(text: string) {
    const message = await api.message(text);
    data.messages = [...(data.messages ?? []), message];
  }

  async function toggleLike(id: string) {
    const message = data.messages?.find(item => item.id === id);
    if (!message) return;
    try { const result = await api.like(id, !message.liked); data.messages = data.messages?.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function saveSettings(values: WorkspacePreferences) {
    Object.assign(data, await api.saveSettings(values));
  }

  async function importWorkspace(value: WorkspaceData) {
    applyWorkspace(await api.importWorkspace(value));
    feedback = choose => choose('旧版数据已导入，浏览器原数据仍保留。', 'Legacy data imported. The original browser data was kept.');
  }

  async function updateRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    try {
      const saved = await api.updateEntry(item.id, { completed: item.completed });
      data[kind] = data[kind].map(entry => entry.id === saved.id ? saved : entry);
    } catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function saveTask(task: Omit<Task, 'id' | 'status'>) {
    const id = editedTask?.id;
    const result = id ? await api.updateTask(id, { ...task, dueDate: task.dueDate ?? null, dueTime: task.dueTime ?? null, description: task.description ?? '', tags: task.tags ?? [], subtasks: task.subtasks ?? [] }) : await api.createTask({ ...task, status: taskDefaults?.status });
    data.tasks = id ? data.tasks.map(item => item.id === id ? result : item) : [...data.tasks, result];
    taskDrawer.close();
    feedback = choose => choose(`已保存：${task.title}`, `Saved: ${task.title}`);
  }

  async function update(id: string, change: Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>) {
    const task = data.tasks.find(item => item.id === id);
    if (!task) return;
    const payload: Record<string, unknown> = { ...change };
    if (Object.hasOwn(change, 'dueDate')) payload.dueDate = change.dueDate ?? null;
    if (Object.hasOwn(change, 'dueTime')) payload.dueTime = change.dueTime ?? null;
    try { const result = await api.updateTask(id, payload); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function setTaskStatus(id: string, status: Status) {
    const task = data.tasks.find(item => item.id === id);
    if (!task || task.status === status) return;
    try { const result = await api.updateTask(id, { status }); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = choose => errorMessage(cause, choose); }
  }

  async function batchStatus(ids: string[], status: Status) {
    try {
      const changed = await api.batchStatus(ids, status);
      data.tasks = data.tasks.map(task => changed.find(item => item.id === task.id) ?? task);
    } catch (cause) { feedback = choose => errorMessage(cause, choose); throw cause; }
  }
  async function refreshOverview() {
    if (await loadWorkspace()) feedback = choose => choose('工作台数据已刷新', 'Workbench refreshed');
  }
</script>

<svelte:window onpopstate={syncPanel} onhashchange={syncPanel} onfocus={refreshClock} onblur={refreshClock} onresize={closeMenuOnDesktop} onstorage={(event) => { if (event.key === desktopPreferenceKey || event.key === null) desktopNotifications = readDesktopPreference(); }} />
<svelte:document onvisibilitychange={refreshClock} />

{#snippet panelLinks()}
  {#each panels as panel (panel.id)}
    <a href={'#' + panel.id} aria-current={selected === panel.id ? 'location' : undefined} onclick={(event) => follow(event, panel.id)}>
      <panel.icon size={18} aria-hidden="true" /><span>{panel.name}</span>
    </a>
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

{#snippet boardTools(showCreate: boolean)}
  <div class="pw-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label={$t('搜索工作台', 'Search workbench')} placeholder={$t('搜索工作台…', 'Search workbench…')} bind:value={query} />{#if query}<button type="button" class="pw-search-clear" onclick={() => { query = ''; document.querySelector<HTMLInputElement>('.pw-board-actions input')?.focus(); }}>{$t('清除', 'Clear')}</button>{/if}</div>
  {@render reminderBell()}
  <AppearanceControls />
  {#if showCreate}<Button onclick={() => startCreate('tasks')}><Plus size={16} aria-hidden="true" />{labels.tasks}</Button>{/if}
{/snippet}

{#snippet searchMatches()}
  <section class="pw-card pw-search-results" aria-label={$t('搜索结果', 'Search results')}><ul class="pw-records">
    {#each results as result (result.panel + result.id)}
      <li><button onclick={() => open(result.panel, { itemId: result.id })}><strong>{result.label}</strong><small>{panels.find(panel => panel.id === result.panel)?.name} · {result.detail}</small></button></li>
    {:else}<li class="pw-empty">{$t('没有找到匹配项目。', 'No matching items.')}</li>{/each}
  </ul></section>
{/snippet}

{#if loading}<p class="pw-muted" role="status">{$t('工作台加载中…', 'Loading workbench…')}</p>{/if}
<div class="pw-shell list-shell" class:compact={data.compact} class:board-shell={selected === 'board'} class:today-shell={selected === 'today'} class:workspace-shell={supportPage !== null}>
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
      <LanguageSwitch />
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
    {#if selected === 'board'}
      <h1 class="sr-only" tabindex="-1" bind:this={heading}>{$t('任务看板', 'Task board')}</h1>
    {/if}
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
        toolbar={boardTools} searchResults={search ? searchMatches : undefined}
        createTask={(defaults, trigger, status) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', { ...defaults, status }); }} />
    {:else if selected === 'today'}
      <Overview {data} {today} {now} {reminderBell} {open} bind:heading refresh={refreshOverview}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }}
        setStatus={setTaskStatus} />
    {:else if supportPage}
      <section class="ws-panel" aria-labelledby="pw-workspace-title">
        <header class="ws-heading">
          <div><h1 id="pw-workspace-title" tabindex="-1" bind:this={heading}>{current.name}</h1><p>{subheadings[supportPage]}</p></div>
          <div class="ws-heading-actions">
            {@render reminderBell()}
            {#if supportPage !== 'settings'}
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
          {#if !loading}{#key settingsVersion}<WorkspaceSettings {data} save={saveSettings} {importWorkspace} {desktopNotificationPermission} {desktopNotifications} {enableDesktopNotifications} {setDesktopNotifications} />{/key}{/if}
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

<dialog class="pw-dialog" aria-labelledby="pw-dialog-title" bind:this={dialog} oncancel={(event) => { if (recordSaving) event.preventDefault(); }}>
  {#key recordVersion}
  <form class="pw-form" onsubmit={save}>
    <h2 id="pw-dialog-title">{editedEntry ? $t('编辑记录', 'Edit record') : labels[kind]}</h2>
    <label>{kind === 'people' ? $t('姓名', 'Name') : $t('名称', 'Title')}<input name="title" value={editedEntry?.title ?? ''} required={kind !== 'files'} maxlength="80" pattern=".*\S.*" /></label>
    {#if kind === 'schedule'}
      <label>{$t('日期', 'Date')}<input name="date" type="date" required /></label>
      <label>{$t('开始时间', 'Start time')}<input name="time" type="time" required /></label>
      <label>{$t('结束时间', 'End time')}<input name="endTime" type="time" /></label>
      <label>{$t('地点', 'Location')}<input name="location" maxlength="80" /></label>
      <label>{$t('日程范围', 'Calendar category')}<select name="scope"><option value="mine">{$t('我的日程', 'Personal')}</option><option value="team">{$t('团队日程', 'Team')}</option><option value="shared">{$t('共享日程', 'Shared')}</option></select></label>
    {:else}
      <label>{kind === 'projects' ? $t('项目说明', 'Project description') : entryPanels[kind]}<textarea name="detail" maxlength="500" rows="3" value={editedEntry?.detail ?? ''}></textarea></label>
      {#if kind === 'projects'}<label>{$t('截止日期', 'Due date')}<input name="date" type="date" /></label>{/if}
      {#if kind === 'files'}
        <label>{$t('类型', 'Type')}<select name="category" value={editedEntry?.category ?? '文档'}>{#each [['文档', 'Documents'], ['图片', 'Images'], ['代码', 'Code'], ['其他', 'Other']] as [value, label] (value)}<option {value}>{$t(value, label)}</option>{/each}</select></label>
        <label>{$t('本地附件（最多 512 KB）', 'Attachment (up to 512 KiB)')}<input name="file" type="file" /></label>
      {:else if kind === 'reviews'}
        <label>{$t('复盘类型', 'Review type')}<select name="category" value={editedEntry?.category ?? '项目复盘'}>{#each [['项目复盘', 'Project review'], ['团队复盘', 'Team review'], ['个人复盘', 'Personal review']] as [value, label] (value)}<option {value}>{$t(value, label)}</option>{/each}</select></label>
        <label class="pw-check"><input type="checkbox" name="completed" checked={editedEntry?.completed} />{$t('已完成', 'Completed')}</label>
      {:else if kind === 'notes'}
        <label class="pw-check"><input type="checkbox" name="shared" checked={editedEntry?.shared} />{$t('团队共享', 'Team category')}</label>
      {/if}
    {/if}
    {#if recordError}<p class="ws-form-error" role="alert">{recordError($t)}</p>{/if}
    <div class="pw-actions"><Button variant="outline" disabled={recordSaving} onclick={() => dialog.close()}>{$t('取消', 'Cancel')}</Button><Button type="submit" disabled={recordSaving}>{$t('保存', 'Save')}</Button></div>
  </form>
  {/key}
</dialog>
