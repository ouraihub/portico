<script lang="ts">
  import { tick } from 'svelte';
  import House from '@lucide/svelte/icons/house';
  import ListChecks from '@lucide/svelte/icons/list-checks';
  import Columns3 from '@lucide/svelte/icons/columns-3';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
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
  import { localDate, projectProgress, restoreData, storageKey, type Status, type Task } from './model.js';

  const panels = [
    { id: 'today', name: '今日工作台', icon: House },
    { id: 'tasks', name: '任务清单', icon: ListChecks },
    { id: 'mine', name: '我的任务', icon: CircleCheck },
    { id: 'board', name: '任务看板', icon: Columns3 },
    { id: 'projects', name: '项目看板', icon: PanelsTopLeft },
    { id: 'files', name: '资料档案', icon: FolderOpen },
    { id: 'schedule', name: '日程安排', icon: CalendarDays },
    { id: 'reviews', name: '复盘中心', icon: RotateCcw },
    { id: 'notes', name: '工作纪要', icon: NotebookPen },
    { id: 'people', name: '团队协同', icon: Users },
    { id: 'settings', name: '系统设置', icon: Settings },
  ] as const;
  type Panel = typeof panels[number]['id'];
  const labels = {
    tasks: '新建任务', projects: '新建项目', files: '登记资料', schedule: '添加日程',
    reviews: '发起复盘', notes: '新增纪要', people: '添加成员',
  } as const;
  type CreateKind = keyof typeof labels;
  type RecordKind = Exclude<CreateKind, 'tasks'>;
  type EntryPanel = Extract<CreateKind, 'files' | 'reviews' | 'notes' | 'people'>;
  const entryPanels = {
    files: { heading: '已登记资料', detail: '分类或来源', empty: '暂无资料。' },
    reviews: { heading: '复盘记录', detail: '结论与后续行动', empty: '暂无复盘记录。' },
    notes: { heading: '纪要记录', detail: '要点与待跟进事项', empty: '暂无纪要。' },
    people: { heading: '成员与分工', detail: '角色和职责', empty: '暂无成员。' },
  } satisfies Record<EntryPanel, { heading: string; detail: string; empty: string }>;
  function fromHash() {
    return panels.find(item => '#' + item.id === location.hash.split('?')[0])?.id ?? 'today';
  }
  const pendingTasksHash = '#tasks?status=pending';
  const dateFormatter = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' });
  let today = $state(localDate());
  let date = $derived(dateFormatter.format(new Date(today + 'T12:00')));
  let data = $state(restoreData());
  let selected = $state<Panel>(fromHash());
  let listPage = $derived(selected === 'tasks' || selected === 'mine');
  let taskList = $state<ReturnType<typeof TaskList>>();
  let taskFilter = $state<Status | 'pending' | ''>(location.hash === pendingTasksHash ? 'pending' : '');
  let initialBoardView = $state<'status' | 'matrix'>(location.hash === '#board?view=status' ? 'status' : 'matrix');
  let todaysSchedule = $derived(data.schedule.filter(item => item.date === today));
  let current = $derived(panels.find(panel => panel.id === selected)!);
  let createKind = $derived(selected === 'today' || selected === 'board' || listPage ? 'tasks' : selected in labels ? selected as CreateKind : null);
  let entryPanel = $derived(selected in entryPanels ? selected as EntryPanel : null);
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
  let taskDefaults = $state<Pick<Task, 'priority' | 'urgent'>>();
  let editedTask = $state<Task>();
  let taskFormVersion = $state(0);
  let kind = $state<RecordKind>('projects');
  let feedback = $state('');
  let persistence = $state(true);

  $effect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); }
    catch { persistence = false; }
  });

  $effect(() => {
    const timer = window.setInterval(refreshDate, 60_000);
    return () => window.clearInterval(timer);
  });

  function refreshDate() {
    today = localDate();
  }

  function closeMenuOnDesktop() {
    if (menu.open && !menuButton.getClientRects().length) {
      menu.close();
      heading?.focus();
    }
  }

  function syncPanel() {
    selected = fromHash();
    taskFilter = location.hash === pendingTasksHash ? 'pending' : '';
    initialBoardView = location.hash === '#board?view=status' ? 'status' : 'matrix';
    if (menu.open) menu.close();
    query = '';
    feedback = '';
  }

  async function open(panel: Panel, { create = false, itemId, pending = false }: {
    create?: boolean; itemId?: string; pending?: boolean;
  } = {}) {
    const hash = pending ? pendingTasksHash : '#' + panel;
    if (hash !== location.hash && (panel !== 'today' || location.hash)) history.pushState(null, '', hash);
    syncPanel();
    await tick();
    if (itemId && taskList && (panel === 'tasks' || panel === 'mine')) {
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

  async function startCreate(action: CreateKind, defaults?: Pick<Task, 'priority' | 'urgent'>, existing?: Task) {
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
    await tick();
    const form = dialog.querySelector('form');
    form?.reset();
    const day = form?.querySelector<HTMLInputElement>('input[name=date]');
    if (day) day.value = localDate();
    dialog.showModal();
  }

  function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') ?? '').trim();
    const detail = String(form.get('detail') ?? '').trim();
    if (!title) return;
    const id = crypto.randomUUID();
    if (kind === 'projects') data.projects.push({ id, name: title, detail });
    else if (kind === 'schedule') {
      data.schedule.push({ id, date: String(form.get('date')), time: String(form.get('time')), title });
      data.schedule.sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
    } else data[kind].push({ id, title, detail });
    dialog.close();
    feedback = '已保存：' + title;
  }

  function saveTask(task: Omit<Task, 'id' | 'status'>) {
    if (editedTask) Object.assign(editedTask, task);
    else data.tasks.push({ ...task, id: crypto.randomUUID(), status: '待办' });
    taskDrawer.close();
    feedback = '已保存：' + task.title;
  }

  function update(id: string, change: Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>) {
    const task = data.tasks.find(item => item.id === id);
    if (task) Object.assign(task, change);
  }

  function setTaskStatus(id: string, status: Status) {
    const task = data.tasks.find(item => item.id === id);
    if (!task || task.status === status) return;
    task.statusBeforeCompletion = status === '已完成' && task.status !== '已完成' ? task.status : undefined;
    task.status = status;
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

{#snippet boardTools()}
  <div class="pw-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label="搜索工作台" placeholder="搜索任务…" bind:value={query} /></div>
  <AppearanceControls />
  <Button onclick={() => startCreate('tasks')}><Plus size={16} aria-hidden="true" />新建任务</Button>
{/snippet}

{#snippet searchMatches()}
  <section class="pw-card pw-search-results" aria-label="搜索结果"><ul class="pw-records">
    {#each results as result (result.panel + result.id)}
      <li><button onclick={() => open(result.panel, { itemId: result.id })}><strong>{result.label}</strong><small>{panels.find(panel => panel.id === result.panel)?.name} · {result.detail}</small></button></li>
    {:else}<li class="pw-empty">没有找到匹配项目。</li>{/each}
  </ul></section>
{/snippet}

<div class="pw-shell" class:compact={data.compact} class:board-shell={selected === 'board'} class:list-shell={listPage}>
  <aside class="pw-sidebar">
    <a class="pw-brand" href="#today" onclick={(event) => follow(event, 'today')}>
      {#if listPage}<TaskAvatar />{:else}<span><House size={19} aria-hidden="true" /></span>{/if}个人工作台
    </a>
    <button class="pw-menu" type="button" bind:this={menuButton} aria-label="工作台菜单" aria-haspopup="dialog" aria-expanded={menuOpen} aria-controls="pw-menu-drawer" onclick={() => {
      menu.showModal();
      menuOpen = true;
    }}><Menu size={20} aria-hidden="true" /> 菜单</button>
    <nav class="pw-nav pw-nav-desktop" aria-label="工作台菜单">
      {#if listPage}
        {#each (['board', 'tasks', 'mine', 'schedule', 'settings'] as const) as id (id)}
          {@const panel = panels.find(item => item.id === id)!}
          <a href={id === 'board' ? '#board?view=status' : '#' + id} aria-current={selected === id ? 'location' : undefined}>
            <panel.icon size={23} aria-hidden="true" /><span>{id === 'schedule' ? '日历视图' : id === 'settings' ? '设置' : panel.name}</span>
          </a>
        {/each}
      {:else if selected === 'board'}
        {#each (['board', 'tasks', 'schedule', 'settings'] as const) as id (id)}
          {@const panel = panels.find(item => item.id === id)!}
          <a href={'#' + panel.id} aria-current={selected === panel.id ? 'location' : undefined} onclick={(event) => follow(event, panel.id)}>
            <panel.icon size={22} aria-hidden="true" /><span>{id === 'schedule' ? '日历视图' : id === 'settings' ? '设置' : panel.name}</span>
          </a>
        {/each}
      {:else}
        {@render panelLinks()}
      {/if}
    </nav>
    {#if listPage}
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
    {/if}
  </aside>

  <main class="pw-main">
    {#if selected !== 'board' && !listPage}
    <header class="pw-top">
      <div class="pw-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label="搜索工作台" placeholder="搜索任务、项目和资料" bind:value={query} /></div>
      <AppearanceControls />
    </header>
    <div class="pw-heading">
      <div><h1 tabindex="-1" bind:this={heading}>{search ? '搜索结果' : current.name}</h1>{#if selected === 'today' && !search}<p>{data.name} · {date} <span>· 示例数据</span></p>{/if}</div>
      {#if search}<Button variant="outline" onclick={() => query = ''}>返回当前面板</Button>{:else if createKind}<Button onclick={() => { if (createKind) void startCreate(createKind); }}><Plus size={16} aria-hidden="true" />{labels[createKind]}</Button>{/if}
    </div>
    {:else if !listPage}
      <h1 class="sr-only" tabindex="-1" bind:this={heading}>任务看板</h1>
    {/if}
    {#if feedback}<p class:sr-only={listPage} class="pw-feedback" role="status">{feedback}</p>{/if}
    {#if !persistence}<p role="status" class="pw-muted">浏览器存储不可用，刷新后会恢复演示数据。</p>{/if}

    {#if listPage}
      <TaskList bind:this={taskList} bind:heading tasks={data.tasks} projects={data.projects} {today} owner={data.name}
        mine={selected === 'mine'} bind:filter={taskFilter} setStatus={setTaskStatus}
        createTask={(trigger, defaults) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }}
        editTask={(task, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', undefined, task); }} />
    {:else if selected === 'board'}
      <Tasks tasks={data.tasks} projects={data.projects} initialView={initialBoardView} {update}
        toolbar={boardTools} searchResults={search ? searchMatches : undefined}
        createTask={(defaults, trigger) => { trigger.focus({ preventScroll: true }); void startCreate('tasks', defaults); }} />
    {:else if search}
      {@render searchMatches()}
    {:else if selected === 'today'}
      <Overview {data} today={todaysSchedule} {open} />
    {:else if selected === 'projects'}
      <div class="pw-projects">
        {#each data.projects as project (project.id)}
          {@const progress = projectProgress(data.tasks, project.id)}
          <section id={'pw-item-' + project.id} tabindex="-1" class="pw-card"><h2>{project.name}</h2><p class="pw-muted">{project.detail}</p><div class="pw-card-head"><span>{progress.complete} / {progress.total} 项任务</span><strong>{progress.percent}%</strong></div><progress value={progress.percent} max="100" aria-label={project.name}></progress></section>
        {/each}
      </div>
    {:else if selected === 'schedule'}
      <section class="pw-card"><h2>日程时间线</h2><ol class="pw-timeline pw-schedule">
        {#each data.schedule as item (item.id)}
          <li id={'pw-item-' + item.id} tabindex="-1"><time datetime={item.date + 'T' + item.time}>{item.date} {item.time}</time><span>{item.title}</span></li>
        {:else}<li>暂无日程。</li>{/each}
      </ol></section>
    {:else if entryPanel}
      <section class="pw-card"><h2>{entryPanels[entryPanel].heading}</h2><ul class="pw-records">
        {#each data[entryPanel] as item (item.id)}
          <li id={'pw-item-' + item.id} tabindex="-1"><strong>{item.title}</strong>{#if item.detail}<p>{item.detail}</p>{/if}</li>
        {:else}<li class="pw-empty">{entryPanels[entryPanel].empty}</li>{/each}
      </ul></section>
    {:else}
      <form class="pw-card pw-form" onsubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        data.name = String(values.get('displayName')).trim();
        data.compact = values.has('compact');
        feedback = '设置已保存';
      }}>
        <h2>显示偏好</h2>
        <label>显示名称<input name="displayName" value={data.name} required maxlength="24" pattern=".*\S.*" /></label>
        <label class="pw-check"><input type="checkbox" name="compact" checked={data.compact} /> 紧凑布局</label>
        <Button type="submit">保存设置</Button>
      </form>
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

<dialog class="pw-dialog" aria-labelledby="pw-dialog-title" bind:this={dialog}>
  <form class="pw-form" onsubmit={save}>
    <h2 id="pw-dialog-title">{labels[kind]}</h2>
    <label>{kind === 'people' ? '姓名' : '名称'}<input name="title" required maxlength="80" pattern=".*\S.*" /></label>
    {#if kind === 'schedule'}
      <label>日期<input name="date" type="date" required /></label>
      <label>时间<input name="time" type="time" required /></label>
    {:else}
      <label>{kind === 'projects' ? '项目说明' : entryPanels[kind].detail}<textarea name="detail" maxlength="500" rows="3"></textarea></label>
    {/if}
    <div class="pw-actions"><Button variant="outline" onclick={() => dialog.close()}>取消</Button><Button type="submit">保存</Button></div>
  </form>
</dialog>
