<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import ArrowDown from '@lucide/svelte/icons/arrow-down';
  import ArrowUp from '@lucide/svelte/icons/arrow-up';
  import AlertCircle from '@lucide/svelte/icons/alert-circle';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CheckCircle2 from '@lucide/svelte/icons/circle-check';
  const CircleCheck = CheckCircle2;
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import Clock from '@lucide/svelte/icons/clock';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Filter from '@lucide/svelte/icons/filter';
  import Hourglass from '@lucide/svelte/icons/hourglass';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import Lightbulb from '@lucide/svelte/icons/lightbulb';
  import List from '@lucide/svelte/icons/list';
  import Play from '@lucide/svelte/icons/play';
  import Plus from '@lucide/svelte/icons/plus';
  import RefreshCw from '@lucide/svelte/icons/refresh-cw';
  import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
  import SortAsc from '@lucide/svelte/icons/arrow-up-down';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import Users from '@lucide/svelte/icons/users';
  import Zap from '@lucide/svelte/icons/zap';
  import TaskAvatar from './TaskAvatar.svelte';
  import QuadrantArt from './QuadrantArt.svelte';
  import { statuses, localDate, type Status, type Task, type Project } from './model.js';

  type TaskChange = Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>;
  const views = [
    { id: 'status', label: '任务看板', icon: ClipboardCheck },
    { id: 'matrix', label: '重要·紧急矩阵', icon: LayoutGrid },
  ] as const;
  const quadrants = [
    { id: 'plan', title: '② 计划做', label: '重要 · 不紧急', detail: '提前规划，持续推进', icon: CalendarDays, priority: '高', urgent: false },
    { id: 'first', title: '① 立即做', label: '重要 · 紧急', detail: '优先处理，尽快完成', icon: Zap, priority: '高', urgent: true },
    { id: 'later', title: '④ 减少做', label: '不重要 · 不紧急', detail: '适当精简，减少投入', icon: Trash2, priority: '普通', urgent: false },
    { id: 'urgent', title: '③ 授权做', label: '不重要 · 紧急', detail: '考虑委派，减少亲自处理', icon: Users, priority: '普通', urgent: true },
  ] as const;

  let { tasks, projects, update, createTask, toolbar, searchResults, initialView }: {
    tasks: Task[]; projects: Project[];
    initialView: 'status' | 'matrix';
    update: (id: string, change: TaskChange) => void;
    createTask: (defaults: Pick<Task, 'priority' | 'urgent'>, trigger: HTMLButtonElement) => void;
    toolbar?: Snippet;
    searchResults?: Snippet;
  } = $props();

  let view = $state<'status' | 'matrix'>('matrix');
  $effect.pre(() => { view = initialView; });
  const dueDateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric' });
  let expandedFrom = $state<typeof quadrants[number]['id']>();
  let matrixDialog = $state<HTMLDialogElement>();
  let selectedTask = $state<Task>();
  let selectedQuadrant = $state<typeof quadrants[number]>();
  let announcement = $state('');

  /* ── Status board (kanban) state ── */
  const today = localDate();
  const weekAgo = (() => { const d = new Date(); d.setDate(d.getDate() - 7); return localDate(d); })();
  type ColumnDef = { id: string; label: string; icon: typeof Play; tone: string; filter: (t: Task) => boolean; addable: boolean };
  const columns: ColumnDef[] = [
    { id: 'todo', label: '待办', icon: Play, tone: 'var(--matrix-accent)', filter: t => t.status === '待办' && !(t.dueDate && t.dueDate < today), addable: true },
    { id: 'doing', label: '进行中', icon: Hourglass, tone: 'var(--quadrant-urgent)', filter: t => (t.status === '进行中' || t.status === '待验收') && !(t.dueDate && t.dueDate < today), addable: true },
    { id: 'done', label: '已完成', icon: CheckCircle2, tone: 'var(--dash-green)', filter: t => t.status === '已完成', addable: false },
    { id: 'overdue', label: '已延期', icon: AlertCircle, tone: 'var(--danger, #c62828)', filter: t => t.status !== '已完成' && !!t.dueDate && t.dueDate < today, addable: true },
  ];
  const columnTasks = $derived(columns.map(col => ({ ...col, items: tasks.filter(col.filter) })));

  // Metric cards
  const metrics = $derived(columnTasks.map(col => {
    const count = col.items.length;
    let delta = 0;
    if (col.id === 'done') {
      delta = tasks.filter(t => t.completedOn && t.completedOn > weekAgo && t.status === '已完成').length;
    } else if (col.id === 'overdue') {
      const prev = tasks.filter(t => t.status !== '已完成' && t.dueDate && t.dueDate < weekAgo).length;
      delta = count - prev;
    } else {
      const prev = tasks.filter(t => t.createdOn && t.createdOn <= weekAgo && col.filter(t)).length;
      delta = count - prev;
    }
    return { ...col, count, delta };
  }));

  // Filters
  let filterStatus = $state('');
  let filterPriority = $state('');
  let filterDueStart = $state('');
  let filterDueEnd = $state('');
  let sortBy = $state<'due' | 'priority' | 'created'>('due');

  function matchesFilters(task: Task) {
    if (filterStatus && task.status !== filterStatus) return false;
    if (filterPriority === '高' && task.priority !== '高') return false;
    if (filterPriority === '普通' && task.priority !== '普通') return false;
    if (filterDueStart && (!task.dueDate || task.dueDate < filterDueStart)) return false;
    if (filterDueEnd && (!task.dueDate || task.dueDate > filterDueEnd)) return false;
    return true;
  }

  function sortTasks(list: Task[]): Task[] {
    return [...list].sort((a, b) => {
      if (sortBy === 'due') return (a.dueDate ?? '9999').localeCompare(b.dueDate ?? '9999');
      if (sortBy === 'priority') return (a.priority === '高' ? 0 : 1) - (b.priority === '高' ? 0 : 1);
      return (b.createdOn ?? '').localeCompare(a.createdOn ?? '');
    });
  }

  const filteredColumns = $derived(columnTasks.map(col => ({
    ...col,
    filtered: sortTasks(col.items.filter(matchesFilters)),
  })));

  const previewLimit = 5;
  function priorityLabel(task: Task) { return task.priority === '高' ? (task.urgent ? '紧急' : '高') : '中'; }
  function priorityTone(task: Task) { return task.priority === '高' ? (task.urgent ? 'var(--quadrant-first)' : 'var(--quadrant-plan)') : 'var(--quadrant-urgent)'; }

  function switchView(event: KeyboardEvent) {
    const target = views.find(item => item.id !== view)!;
    switch (event.key) {
      case 'Home': view = views[0].id; break;
      case 'End': view = views[1].id; break;
      case 'ArrowLeft':
      case 'ArrowRight': view = target.id; break;
      default: return;
    }
    event.preventDefault();
    document.getElementById('pw-view-' + view)?.focus();
  }

  async function changeTask(control: HTMLSelectElement | HTMLButtonElement, task: Task, change: TaskChange, destination: string) {
    const restoreFocus = document.activeElement === control;
    update(task.id, change);
    announcement = `${task.title}已移至「${destination}」`;
    await tick();
    if (restoreFocus && !control.isConnected && document.activeElement === document.body) {
      const moved = document.getElementById('pw-item-' + task.id)?.querySelector<HTMLElement>('select, button');
      moved?.focus();
    }
  }

  function inQuadrant(task: Task, quadrant: typeof quadrants[number]) {
    return task.priority === quadrant.priority && Boolean(task.urgent) === quadrant.urgent;
  }

  async function showMatrixList(id: typeof quadrants[number]['id']) {
    expandedFrom = id;
    await tick();
    document.getElementById('pw-quadrant-' + id)?.focus({ preventScroll: true });
  }

  async function resetMatrixView() {
    const id = expandedFrom;
    expandedFrom = undefined;
    await tick();
    document.getElementById('pw-view-all-' + id)?.focus();
  }

  async function openTask(task: Task, quadrant: typeof quadrants[number], trigger: HTMLButtonElement) {
    trigger.focus({ preventScroll: true });
    selectedTask = task;
    selectedQuadrant = quadrant;
    await tick();
    matrixDialog?.showModal();
  }

  function moveTask(to: typeof quadrants[number]) {
    if (!selectedTask || !matrixDialog) return;
    const trigger = document.getElementById('pw-item-' + selectedTask.id)?.querySelector('button');
    if (!trigger) return;
    matrixDialog.close();
    void changeTask(trigger, selectedTask, { priority: to.priority, urgent: to.urgent }, to.label);
  }

  function toggleComplete(task: Task) {
    const previous = task.status;
    if (previous === '已完成') {
      const status = task.statusBeforeCompletion ?? '待办';
      update(task.id, { status, statusBeforeCompletion: undefined });
      announcement = `${task.title}已恢复为「${status}」`;
    } else {
      update(task.id, { status: '已完成', statusBeforeCompletion: previous });
      announcement = `${task.title}已完成`;
    }
  }
</script>

<p class="sr-only" role="status">{announcement}</p>

{#snippet item(task: Task)}
  <li class="pw-task" id={'pw-item-' + task.id} tabindex="-1">
    <span><strong>{task.title}</strong><small>{projects.find(project => project.id === task.project)?.name ?? '无关联项目'}{task.priority === '高' ? ' · 重要' : ''}{task.urgent ? ' · 紧急' : ''}</small></span>
    <select aria-label={task.title + '的状态'} value={task.status} onchange={({ currentTarget }) => {
      const status = currentTarget.value as Status;
      void changeTask(currentTarget, task, { status, statusBeforeCompletion: undefined }, status);
    }}>
      {#each statuses as status (status)}<option value={status}>{status}</option>{/each}
    </select>
  </li>
{/snippet}

  <div class="pw-board-panel">
  <div class="pw-board-toolbar">
  <div class="pw-board-tabs" role="tablist" aria-label="任务看板视图">
    {#each views as tab (tab.id)}
      <button type="button" role="tab" id={'pw-view-' + tab.id} aria-controls={'pw-panel-' + tab.id}
        aria-selected={view === tab.id} tabindex={view === tab.id ? 0 : -1}
        onclick={() => view = tab.id} onkeydown={switchView}><tab.icon size={19} aria-hidden="true" />{tab.label}</button>
    {/each}
  </div>
    <a href="#tasks"><ClipboardCheck size={18} aria-hidden="true" />任务清单</a>
    <a href="#calendar"><CalendarDays size={18} aria-hidden="true" />日历视图</a>
    <div class="pw-board-actions">{#if view !== 'status'}{@render toolbar?.()}{/if}</div>
  </div>
  {#if searchResults}{@render searchResults()}{/if}
  <div role="tabpanel" id="pw-panel-status" aria-labelledby="pw-view-status" hidden={view !== 'status' || !!searchResults}>
    {#if view === 'status' && !searchResults}
      <div class="kb-wrap">
        <header class="kb-heading">
          <div><h2>任务看板</h2><p>可视化管理任务，快速跟踪任务进度</p></div>
          <div class="kb-heading-actions">
            <div class="kb-view-toggle" role="group" aria-label="视图切换">
              <button type="button" aria-pressed="true"><LayoutGrid size={16} aria-hidden="true" />看板视图</button>
              <a href="#tasks"><List size={16} aria-hidden="true" />列表视图</a>
            </div>
            <button type="button" class="kb-create" onclick={(e) => createTask({ priority: '普通', urgent: false }, e.currentTarget as HTMLButtonElement)}>
              <Plus size={16} aria-hidden="true" />新建任务
            </button>
          </div>
        </header>
        <div class="kb-metrics" aria-label="任务统计">
          {#each metrics as m (m.id)}
            <div class="kb-metric" style:--kb-tone={m.tone}>
              <span class="kb-metric-icon"><m.icon size={24} aria-hidden="true" /></span>
              <div class="kb-metric-body">
                <span class="kb-metric-label">{m.label}</span>
                <strong class="kb-metric-count">{m.count}</strong>
                <span class="kb-metric-delta" class:positive={m.delta > 0} class:negative={m.delta < 0}>
                  较上周{' '}
                  {#if m.delta > 0}<ArrowUp size={13} aria-hidden="true" />{m.delta}{:else if m.delta < 0}<ArrowDown size={13} aria-hidden="true" />{Math.abs(m.delta)}{:else}持平{/if}
                </span>
              </div>
            </div>
          {/each}
        </div>
        <div class="kb-filters">
          <div class="kb-filter-group">
            <label class="kb-select"><select bind:value={filterStatus}><option value="">全部状态</option>{#each statuses as s (s)}<option value={s}>{s}</option>{/each}</select></label>
            <label class="kb-select"><select bind:value={filterPriority}><option value="">全部优先级</option><option value="高">高优先级</option><option value="普通">普通优先级</option></select></label>
            <label class="kb-date-range"><CalendarDays size={15} aria-hidden="true" />截止日期：<input type="date" bind:value={filterDueStart} aria-label="起始日期" /><span>—</span><input type="date" bind:value={filterDueEnd} aria-label="结束日期" /></label>
          </div>
          <div class="kb-filter-actions">
            <label class="kb-select kb-sort"><SortAsc size={15} aria-hidden="true" /><select bind:value={sortBy}><option value="due">按截止日期</option><option value="priority">按优先级</option><option value="created">按创建时间</option></select></label>
            <button type="button" class="kb-refresh" aria-label="重置筛选" onclick={() => { filterStatus = ''; filterPriority = ''; filterDueStart = ''; filterDueEnd = ''; sortBy = 'due'; }}><RefreshCw size={16} aria-hidden="true" /></button>
          </div>
        </div>
        <div class="kb-columns">
          {#each filteredColumns as col (col.id)}
            {@const preview = col.filtered.slice(0, col.id === 'done' ? 3 : previewLimit)}
            <section class="kb-column" style:--kb-tone={col.tone}>
              <header class="kb-column-head"><span class="kb-column-icon"><col.icon size={20} aria-hidden="true" /></span><h3>{col.label}</h3><span class="kb-column-count">{col.filtered.length}</span></header>
              <ul class="kb-cards">
                {#each preview as task (task.id)}
                  <li class="kb-card" id={'pw-item-' + task.id}>
                    {#if col.id === 'done'}<span class="kb-card-check"><CheckCircle2 size={18} aria-hidden="true" /></span>{/if}
                    <div class="kb-card-body">
                      <strong class:kb-done={col.id === 'done'}>{task.title}</strong>
                      <div class="kb-card-meta"><span class="kb-card-date" class:kb-overdue={col.id === 'overdue'}><CalendarDays size={13} aria-hidden="true" />{task.dueDate ? dueDateFormat.format(new Date(task.dueDate + 'T12:00')) : '无截止'}</span><span class="kb-card-avatar"><TaskAvatar /></span></div>
                    </div>
                    {#if col.id !== 'done'}<span class="kb-priority-pill" style:--pill-tone={priorityTone(task)}>{priorityLabel(task)}</span>{/if}
                  </li>
                {:else}<li class="kb-empty">暂无任务</li>{/each}
              </ul>
              {#if col.id === 'done' && col.filtered.length > 3}<a href="#tasks" class="kb-view-all">查看全部 {col.filtered.length} 项 <ChevronRight size={14} aria-hidden="true" /></a>{/if}
              {#if col.addable}<button type="button" class="kb-add" onclick={(e) => createTask({ priority: col.id === 'overdue' ? '高' : '普通', urgent: col.id === 'overdue' }, e.currentTarget as HTMLButtonElement)}><Plus size={14} aria-hidden="true" /> 添加任务</button>{/if}
            </section>
          {/each}
        </div>
      </div>
    {/if}
  </div>
  <div role="tabpanel" id="pw-panel-matrix" aria-labelledby="pw-view-matrix" hidden={view !== 'matrix' || !!searchResults} class:expanded={expandedFrom !== undefined}>
    {#if view === 'matrix' && !searchResults}
      <div class="pw-matrix">
        <div class="pw-matrix-axis pw-matrix-x" aria-hidden="true">
          <strong>紧急程度</strong><span class="pw-axis-tag">不紧急</span><i></i><span class="pw-axis-tag pw-axis-urgent">紧急</span>
        </div>
        <div class="pw-matrix-axis pw-matrix-y" aria-hidden="true">
          <span class="pw-axis-tag">高</span><i></i><strong>重要程度</strong><i></i><span class="pw-axis-tag">低</span>
        </div>
        <div class="pw-matrix-grid">
          {#each quadrants as quadrant (quadrant.id)}
            {@const group = tasks.filter(task => inQuadrant(task, quadrant))}
            <section class="pw-quadrant" data-quadrant={quadrant.id} aria-labelledby={'pw-quadrant-' + quadrant.id}>
              <header>
                <div class="pw-quadrant-heading">
                  <quadrant.icon class="pw-quadrant-icon" aria-hidden="true" />
                  <h2 id={'pw-quadrant-' + quadrant.id} tabindex="-1">{quadrant.title}</h2>
                  <p>{quadrant.label}</p>
                </div>
                <p class="pw-quadrant-detail">{quadrant.detail}</p>
                <div class="pw-quadrant-art" aria-hidden="true">
                  <QuadrantArt quadrant={quadrant.id} />
                </div>
                {#if expandedFrom}<span class="pw-quadrant-count">{group.length} 项</span>{/if}
              </header>
              {#if expandedFrom}
                <ul class="pw-quadrant-tasks" id={'pw-quadrant-tasks-' + quadrant.id}>
                  {#each group as task (task.id)}
                    {@const project = projects.find(project => project.id === task.project)}
                    <li id={'pw-item-' + task.id} class:completed={task.status === '已完成'}>
                      <label class="pw-matrix-complete">
                        <input type="checkbox" checked={task.status === '已完成'}
                          aria-label={(task.status === '已完成' ? '取消完成 ' : '完成 ') + task.title}
                          onchange={() => toggleComplete(task)} />
                      </label>
                      <button type="button" class="pw-matrix-row" aria-haspopup="dialog" aria-label={'查看任务 ' + task.title}
                        aria-describedby={'pw-due-' + task.id}
                        onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>
                        <span class="pw-matrix-row-title">{task.title}</span>
                        {#if task.tags?.length || project}
                          <small>{task.tags?.[0] ?? project?.name}</small>
                        {/if}
                        <span class="pw-matrix-date" id={'pw-due-' + task.id}>
                          <CalendarDays size={16} aria-hidden="true" />
                          {#if task.dueDate}
                            <span class="sr-only">截止日期：</span>
                            <time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate} title={task.dueDate}>{dueDateFormat.format(new Date(task.dueDate + 'T12:00'))}{task.dueTime ? ` ${task.dueTime}` : ''}</time>
                          {:else}
                            <span>未设日期</span>
                          {/if}
                        </span>
                        <Ellipsis size={16} aria-hidden="true" />
                      </button>
                    </li>
                  {:else}
                    <li class="pw-quadrant-empty">
                      {#if quadrant.id === 'urgent'}<QuadrantArt quadrant={quadrant.id} />{:else}<CircleCheck size={34} aria-hidden="true" />{/if}
                      <strong>暂无任务</strong>
                      {#if quadrant.id === 'first'}<span>当前没有紧急的重要任务</span>{/if}
                      {#if quadrant.id === 'urgent'}<span>可考虑分配给团队成员</span>{/if}
                    </li>
                  {/each}
                </ul>
                <footer><button type="button" class="pw-quadrant-add" aria-label={'添加任务到' + quadrant.title}
                  onclick={({ currentTarget }) => createTask(quadrant, currentTarget)}><Plus size={16} aria-hidden="true" />添加任务</button></footer>
              {:else}
                <footer>
                  <span class="pw-quadrant-total">{group.length} 项任务</span>
                  <button type="button" class="pw-view-all" id={'pw-view-all-' + quadrant.id} aria-label={'查看全部' + quadrant.title + '的任务'}
                    onclick={() => showMatrixList(quadrant.id)}>查看全部 <ChevronRight size={14} aria-hidden="true" /></button>
                </footer>
              {/if}
            </section>
          {/each}
        </div>
      </div>
      {#if expandedFrom}
        <div class="pw-matrix-tools">
          <p><Lightbulb size={17} aria-hidden="true" />重要且紧急的任务优先处理，重要但不紧急的任务制定计划。</p>
          <button type="button" onclick={resetMatrixView}><RotateCcw size={15} aria-hidden="true" />重置视图</button>
        </div>
      {/if}
      <dialog class="pw-dialog" aria-labelledby="pw-matrix-task-title" bind:this={matrixDialog}>
        {#if selectedTask && selectedQuadrant}
          <div class="pw-form">
            <h2 id="pw-matrix-task-title">{selectedTask.title}</h2>
            <p class="pw-muted">{projects.find(project => project.id === selectedTask?.project)?.name ?? '无关联项目'} · {selectedTask.status}</p>
            {#if selectedTask.description}<p class="pw-task-detail-description">{selectedTask.description}</p>{/if}
            {#if selectedTask.tags?.length}
              <ul class="pw-task-tags" aria-label="任务标签">
                {#each selectedTask.tags as tag (tag)}<li>{tag}</li>{/each}
              </ul>
            {/if}
            {#if selectedTask.subtasks?.length}
              <fieldset class="pw-task-checklist">
                <legend>任务清单（子任务）</legend>
                {#each selectedTask.subtasks as subtask, index}
                  <label class="pw-check"><input type="checkbox" checked={subtask.completed} onchange={({ currentTarget }) => {
                    if (!selectedTask?.subtasks) return;
                    const completed = currentTarget.checked;
                    update(selectedTask.id, { subtasks: selectedTask.subtasks.map((item, i) => i === index ? { ...item, completed } : item) });
                  }} />{subtask.title}</label>
                {/each}
              </fieldset>
            {/if}
            <label>截止日期（可选）
              <input type="date" value={selectedTask.dueDate ?? ''} onchange={({ currentTarget }) => {
                if (!selectedTask) return;
                update(selectedTask.id, { dueDate: currentTarget.value || null, ...(!currentTarget.value && { dueTime: undefined }) });
                announcement = `${selectedTask.title}的截止日期已更新`;
              }} />
            </label>
            <fieldset class="pw-matrix-move">
              <legend>移至象限</legend>
              {#each quadrants as option (option.id)}
                {#if option.id !== selectedQuadrant.id}
                  <button type="button" onclick={() => moveTask(option)}>{option.label}</button>
                {/if}
              {/each}
            </fieldset>
            <button class="pw-matrix-close" type="button" onclick={() => matrixDialog?.close()}>关闭</button>
          </div>
        {/if}
      </dialog>
    {/if}
  </div>
  </div>
