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
  import CalendarSchedule from './CalendarSchedule.svelte';
  import ProjectBoard from './ProjectBoard.svelte';
  import WorkspaceRecords from './WorkspaceRecords.svelte';
  import WorkspacePeople from './WorkspacePeople.svelte';
  import WorkspaceSettings from './WorkspaceSettings.svelte';
  import { localDate, type Entry, type Status, type Task, type WorkspaceData } from './model.js';
  import { api, errorMessage, type Settings as WorkspacePreferences, type WorkspaceResponse } from './api.js';
  import type { TaskScope } from './task-list.js';

  const panels = [
    { id: 'today', name: '今日工作台', icon: House },
    { id: 'tasks', name: '任务清单', icon: ListChecks },
    { id: 'board', name: '任务看板', icon: Columns3 },
    { id: 'calendar', name: '日历视图', icon: CalendarDays },
    { id: 'projects', name: '项目看板', icon: PanelsTopLeft },
    { id: 'files', name: '资料归档', icon: FolderOpen },
    { id: 'schedule', name: '日程安排', icon: CalendarDays },
    { id: 'reviews', name: '复盘中心', icon: RotateCcw },
    { id: 'notes', name: '工作纪要', icon: NotebookPen },
    { id: 'people', name: '团队协同', icon: Users },
    { id: 'settings', name: '系统设置', icon: Settings },
  ] as const;
  type Panel = typeof panels[number]['id'];
  const labels = {
    tasks: '新建任务', projects: '新建项目', files: '上传', schedule: '新建日程',
    reviews: '发起复盘', notes: '新建纪要', people: '添加成员',
  } as const;
  type CreateKind = keyof typeof labels;
  type RecordKind = Exclude<CreateKind, 'tasks'>;
  type EntryPanel = Extract<CreateKind, 'files' | 'reviews' | 'notes' | 'people'>;
  const entryPanels = {
    files: '分类或来源', reviews: '结论与后续行动', notes: '要点与待跟进事项', people: '角色和职责',
  } satisfies Record<EntryPanel, string>;
  const subheadings = {
    calendar: '查看日程安排，规划工作时间', projects: '可视化管理项目进度', files: '统一管理项目资料与文档',
    schedule: '管理工作日程，合理安排时间', reviews: '总结经验，持续改进', notes: '记录会议要点，沉淀知识',
    people: '高效协作，共同前进', settings: '个性化配置，提升效率',
  } satisfies Partial<Record<Panel, string>>;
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
    ...data.tasks.map(item => ({ panel: 'tasks' as const, id: item.id, label: item.title, detail: item.status })),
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
  let recordError = $state('');
  let recordSaving = $state(false);
  let reminderPanel = $state<HTMLElement>();
  const dueReminders = $derived(data.notifications?.tasks === false ? [] : data.tasks.filter(task => task.status !== '已完成' && task.dueDate && task.dueDate <= today));
  let feedback = $state('');
  let loading = $state(true);
  let settingsVersion = $state(0);
  function applyWorkspace(response: WorkspaceResponse) {
    data = response.workspace;
    today = response.today;
    utcOffsetMinutes = response.utcOffsetMinutes;
    settingsVersion++;
  }
  async function loadWorkspace() {
    loading = true;
    try {
      applyWorkspace(await api.workspace());
      return true;
    } catch (cause) {
      feedback = errorMessage(cause);
      if ((cause as { status?: number })?.status === 401) location.href = '/login';
      return false;
    } finally { loading = false; }
  }
  void loadWorkspace().then(ok => { if (ok && !location.hash) selected = fromHash(); });

  function shiftedDate() {
    return new Date(Date.now() + utcOffsetMinutes * 60_000).toISOString().slice(0, 10);
  }

  $effect(() => {
    const timer = window.setInterval(refreshDate, 60_000);
    return () => window.clearInterval(timer);
  });

  function refreshDate() { today = shiftedDate(); }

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
    feedback = '';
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
    recordError = '';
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
    if (!title) { recordError = '请输入名称或选择文件。'; return; }
    recordSaving = true;
    recordError = '';
    try {
      if (action === 'projects') {
        const project = await api.createProject({ name: title, detail, dueDate: text('date') || undefined });
        data.projects = [...data.projects, project];
      } else if (action === 'schedule') {
        const time = text('time');
        const endTime = text('endTime');
        if (endTime && endTime <= time) { recordError = '结束时间必须晚于开始时间。'; return; }
        const scope = text('scope');
        const appointment = await api.createAppointment({ date: text('date'), time, endTime: endTime || undefined, title, location: text('location') || undefined, scope: scope === 'team' || scope === 'shared' ? scope : 'mine' });
        data.schedule = [...data.schedule, appointment].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
      } else {
        let attachmentBase64: string | undefined;
        if (attachment instanceof File && attachment.name) {
          if (attachment.size > 512 * 1024) { recordError = '附件不能超过 512 KB。'; return; }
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
      feedback = '已保存：' + title;
    } catch (cause) { recordError = errorMessage(cause); }
    finally { recordSaving = false; }
  }

  async function removeRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    if (!window.confirm(`删除「${item.title}」？此操作无法撤销。`)) return;
    try { await api.deleteEntry(item.id); data[kind] = data[kind].filter(entry => entry.id !== item.id); feedback = '已移除：' + item.title; }
    catch (cause) { feedback = errorMessage(cause); }
  }

  async function sendMessage(text: string) {
    const message = await api.message(text);
    data.messages = [...(data.messages ?? []), message];
  }

  async function toggleLike(id: string) {
    const message = data.messages?.find(item => item.id === id);
    if (!message) return;
    try { const result = await api.like(id, !message.liked); data.messages = data.messages?.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = errorMessage(cause); }
  }

  async function saveSettings(values: WorkspacePreferences) {
    Object.assign(data, await api.saveSettings(values));
  }

  async function importWorkspace(value: WorkspaceData) {
    applyWorkspace(await api.importWorkspace(value));
    feedback = '旧版数据已导入，浏览器原数据仍保留。';
  }

  async function updateRecord(kind: 'files' | 'reviews' | 'notes', item: Entry) {
    try {
      const saved = await api.updateEntry(item.id, { completed: item.completed });
      data[kind] = data[kind].map(entry => entry.id === saved.id ? saved : entry);
    } catch (cause) { feedback = errorMessage(cause); }
  }

  async function saveTask(task: Omit<Task, 'id' | 'status'>) {
    const id = editedTask?.id;
    const result = id ? await api.updateTask(id, { ...task, dueDate: task.dueDate ?? null, dueTime: task.dueTime ?? null, description: task.description ?? '', tags: task.tags ?? [], subtasks: task.subtasks ?? [] }) : await api.createTask({ ...task, status: taskDefaults?.status });
    data.tasks = id ? data.tasks.map(item => item.id === id ? result : item) : [...data.tasks, result];
    taskDrawer.close();
    feedback = '已保存：' + task.title;
  }

  async function update(id: string, change: Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>) {
    const task = data.tasks.find(item => item.id === id);
    if (!task) return;
    const payload: Record<string, unknown> = { ...change };
    if (Object.hasOwn(change, 'dueDate')) payload.dueDate = change.dueDate ?? null;
    if (Object.hasOwn(change, 'dueTime')) payload.dueTime = change.dueTime ?? null;
    try { const result = await api.updateTask(id, payload); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = errorMessage(cause); }
  }

  async function setTaskStatus(id: string, status: Status) {
    const task = data.tasks.find(item => item.id === id);
    if (!task || task.status === status) return;
    try { const result = await api.updateTask(id, { status }); data.tasks = data.tasks.map(item => item.id === id ? result : item); }
    catch (cause) { feedback = errorMessage(cause); }
  }

  async function batchStatus(ids: string[], status: Status) {
    try {
      const changed = await api.batchStatus(ids, status);
      data.tasks = data.tasks.map(task => changed.find(item => item.id === task.id) ?? task);
    } catch (cause) { feedback = errorMessage(cause); throw cause; }
  }
  async function refreshOverview() {
    if (await loadWorkspace()) feedback = '工作台数据已刷新';
  }
</script>

<svelte:window onpopstate={syncPanel} onhashchange={syncPanel} onfocus={refreshDate} onresize={closeMenuOnDesktop} />

{#snippet panelLinks()}
  {#each panels as panel (panel.id)}
    <a href={'#' + panel.id} aria-current={selected === panel.id ? 'location' : undefined} onclick={(event) => follow(event, panel.id)}>
      <panel.icon size={18} aria-hidden="true" /><span>{panel.name}</span>
    </a>
  {/each}
{/snippet}

{#snippet boardTools(showCreate: boolean)}
  <div class="pw-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label="搜索工作台" placeholder="搜索工作台…" bind:value={query} />{#if query}<button type="button" class="pw-search-clear" onclick={() => { query = ''; document.querySelector<HTMLInputElement>('.pw-board-actions input')?.focus(); }}>清除</button>{/if}</div>
  <AppearanceControls />
  {#if showCreate}<Button onclick={() => startCreate('tasks')}><Plus size={16} aria-hidden="true" />新建任务</Button>{/if}
{/snippet}

{#snippet searchMatches()}
  <section class="pw-card pw-search-results" aria-label="搜索结果"><ul class="pw-records">
    {#each results as result (result.panel + result.id)}
      <li><button onclick={() => open(result.panel, { itemId: result.id })}><strong>{result.label}</strong><small>{panels.find(panel => panel.id === result.panel)?.name} · {result.detail}</small></button></li>
    {:else}<li class="pw-empty">没有找到匹配项目。</li>{/each}
  </ul></section>
{/snippet}

{#if loading}<p class="pw-muted" role="status">工作台加载中…</p>{/if}
<div class="pw-shell list-shell" class:compact={data.compact} class:board-shell={selected === 'board'} class:today-shell={selected === 'today'} class:workspace-shell={supportPage !== null}>
  <aside class="pw-sidebar">
    <a class="pw-brand" href="#today" onclick={(event) => follow(event, 'today')}>
      <TaskAvatar />个人工作台
    </a>
    <button class="pw-menu" type="button" bind:this={menuButton} aria-label="工作台菜单" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="pw-menu-drawer" onclick={() => {
      menu.showModal();
      menuOpen = true;
    }}><Menu size={20} aria-hidden="true" /> 菜单</button>
    <nav class="pw-nav pw-nav-desktop" aria-label="工作台菜单">
      {@render panelLinks()}
    </nav>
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
      <h1 class="sr-only" tabindex="-1" bind:this={heading}>任务看板</h1>
    {/if}
    {#if feedback}<p class="pw-muted" role="status">{feedback}</p>{/if}

    {#if selected === 'tasks'}
      <TaskList bind:this={taskList} bind:heading tasks={data.tasks} projects={data.projects} {today} owner={data.name} remindersEnabled={data.notifications?.tasks}
        bind:project={taskProject} bind:filter={taskFilter} bind:scope={taskScope} setStatus={setTaskStatus} {batchStatus}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }} />
    {:else if selected === 'board'}
      <Tasks tasks={data.tasks} projects={data.projects} {today} initialView={initialBoardView} {update}
        toolbar={boardTools} searchResults={search ? searchMatches : undefined}
        createTask={(defaults, trigger, status) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', { ...defaults, status }); }} />
    {:else if selected === 'today'}
      <Overview {data} {today} {open} bind:heading refresh={refreshOverview}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }}
        setStatus={setTaskStatus} />
    {:else if supportPage}
      <section class="ws-panel" aria-labelledby="pw-workspace-title">
        <header class="ws-heading">
          <div><h1 id="pw-workspace-title" tabindex="-1" bind:this={heading}>{current.name}</h1><p>{subheadings[supportPage]}</p></div>
          <div class="ws-heading-actions">
            {#if supportPage !== 'settings'}
              <label class="tl-search"><Search size={20} aria-hidden="true" /><input type="search" aria-label={'搜索' + current.name} placeholder={'搜索' + current.name + '…'} bind:value={query} /></label>
              <button type="button" class="tl-bell" aria-label={`截止提醒 ${dueReminders.length} 项`} popovertarget="ws-reminders"><Bell size={23} aria-hidden="true" />{#if dueReminders.length}<sup>{dueReminders.length}</sup>{/if}</button>
              <div id="ws-reminders" popover class="tl-popover" bind:this={reminderPanel}>
                <h2>截止提醒</h2>
                {#each dueReminders as task (task.id)}<button type="button" onclick={() => { reminderPanel?.hidePopover(); void open('tasks', { itemId: task.id }); }}>{task.title}</button>
                {:else}<p>暂无到期任务</p>{/each}
              </div>
              <button type="button" class="tl-profile" aria-label="外观设置" popovertarget="ws-appearance"><TaskAvatar /></button>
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
          <WorkspacePeople people={data.people} files={data.files} messages={data.messages ?? []} owner={data.name} {query}
            send={sendMessage} {toggleLike} messagesEnabled={data.notifications?.messages} />
        {:else if selected === 'settings'}
          {#if !loading}{#key settingsVersion}<WorkspaceSettings {data} save={saveSettings} {importWorkspace} />{/key}{/if}
        {/if}
      </section>
    {/if}
  </main>
</div>

<dialog class="pw-menu-drawer" id="pw-menu-drawer" aria-labelledby="pw-menu-title" bind:this={menu} onclose={() => menuOpen = false}>
  <div class="pw-card-head"><h2 id="pw-menu-title">工作台菜单</h2><button type="button" onclick={() => menu.close()}>关闭</button></div>
  <nav class="pw-nav" aria-label="工作台菜单">{@render panelLinks()}</nav>
</dialog>

<dialog class="pw-task-drawer" aria-labelledby="pw-task-drawer-title" bind:this={taskDrawer} onclose={() => taskTrigger?.focus({ preventScroll: true })}>
  {#key taskFormVersion}
    <TaskCreateForm projects={data.projects} defaults={taskDefaults} existing={editedTask} close={() => taskDrawer.close()} save={saveTask} />
  {/key}
</dialog>

<dialog class="pw-dialog" aria-labelledby="pw-dialog-title" bind:this={dialog} oncancel={(event) => { if (recordSaving) event.preventDefault(); }}>
  {#key recordVersion}
  <form class="pw-form" onsubmit={save}>
    <h2 id="pw-dialog-title">{editedEntry ? '编辑记录' : labels[kind]}</h2>
    <label>{kind === 'people' ? '姓名' : '名称'}<input name="title" value={editedEntry?.title ?? ''} required={kind !== 'files'} maxlength="80" pattern=".*\S.*" /></label>
    {#if kind === 'schedule'}
      <label>日期<input name="date" type="date" required /></label>
      <label>开始时间<input name="time" type="time" required /></label>
      <label>结束时间<input name="endTime" type="time" /></label>
      <label>地点<input name="location" maxlength="80" /></label>
      <label>日程范围<select name="scope"><option value="mine">我的日程</option><option value="team">团队日程</option><option value="shared">共享日程</option></select></label>
    {:else}
      <label>{kind === 'projects' ? '项目说明' : entryPanels[kind]}<textarea name="detail" maxlength="500" rows="3" value={editedEntry?.detail ?? ''}></textarea></label>
      {#if kind === 'projects'}<label>截止日期<input name="date" type="date" /></label>{/if}
      {#if kind === 'files'}
        <label>类型<select name="category" value={editedEntry?.category ?? '文档'}>{#each ['文档', '图片', '代码', '其他'] as category (category)}<option>{category}</option>{/each}</select></label>
        <label>本地附件（最多 512 KB）<input name="file" type="file" /></label>
      {:else if kind === 'reviews'}
        <label>复盘类型<select name="category" value={editedEntry?.category ?? '项目复盘'}><option>项目复盘</option><option>团队复盘</option><option>个人复盘</option></select></label>
        <label class="pw-check"><input type="checkbox" name="completed" checked={editedEntry?.completed} />已完成</label>
      {:else if kind === 'notes'}
        <label class="pw-check"><input type="checkbox" name="shared" checked={editedEntry?.shared} />团队共享</label>
      {/if}
    {/if}
    {#if recordError}<p class="ws-form-error" role="alert">{recordError}</p>{/if}
    <div class="pw-actions"><Button variant="outline" disabled={recordSaving} onclick={() => dialog.close()}>取消</Button><Button type="submit" disabled={recordSaving}>保存</Button></div>
  </form>
  {/key}
</dialog>
