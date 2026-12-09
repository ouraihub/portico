<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import AlertCircle from '@lucide/svelte/icons/alert-circle';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CheckCircle2 from '@lucide/svelte/icons/circle-check';
  const CircleCheck = CheckCircle2;
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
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
  import { statuses, offsetDate, type Status, type Task, type Project } from './model.js';
  import { language, statusLabel, tagLabel, t, type LocalizedMessage } from './locale.js';

  type TaskChange = Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'dueTime' | 'subtasks'>>;
  const views = $derived([
    { id: 'status', label: $t('任务看板', 'Task board'), icon: ClipboardCheck },
    { id: 'matrix', label: $t('重要·紧急矩阵', 'Urgent/important matrix'), icon: LayoutGrid },
  ] as const);
  const quadrants = $derived([
    { id: 'plan', title: $t('② 计划做', '② Plan'), label: $t('重要 · 不紧急', 'Important · Not urgent'), detail: $t('提前规划，持续推进', 'Plan ahead and keep moving'), icon: CalendarDays, priority: '高', urgent: false },
    { id: 'first', title: $t('① 立即做', '① Do now'), label: $t('重要 · 紧急', 'Important · Urgent'), detail: $t('优先处理，尽快完成', 'Prioritize and finish quickly'), icon: Zap, priority: '高', urgent: true },
    { id: 'later', title: $t('④ 减少做', '④ Do less'), label: $t('不重要 · 不紧急', 'Not important · Not urgent'), detail: $t('适当精简，减少投入', 'Simplify and reduce effort'), icon: Trash2, priority: '普通', urgent: false },
    { id: 'urgent', title: $t('③ 授权做', '③ Delegate'), label: $t('不重要 · 紧急', 'Not important · Urgent'), detail: $t('考虑委派，减少亲自处理', 'Consider delegating'), icon: Users, priority: '普通', urgent: true },
  ] as const);

  let { tasks, projects, today, update, createTask, toolbar, searchResults, initialView }: {
    tasks: Task[]; projects: Project[]; today: string;
    initialView: 'status' | 'matrix';
    update: (id: string, change: TaskChange) => void;
    createTask: (defaults: Pick<Task, 'priority' | 'urgent'>, trigger: HTMLButtonElement, status?: '待办' | '进行中') => void;
    toolbar?: Snippet<[boolean]>;
    searchResults?: Snippet;
  } = $props();

  let view = $state<'status' | 'matrix'>('matrix');
  $effect.pre(() => { view = initialView; });
  const dueDateFormat = $derived(new Intl.DateTimeFormat($language, { month: 'long', day: 'numeric' }));
  let expandedFrom = $state<typeof quadrants[number]['id']>();
  let matrixDialog = $state<HTMLDialogElement>();
  let selectedTask = $state<Task>();
  let selectedQuadrant = $state<typeof quadrants[number]>();
  let announcement = $state<LocalizedMessage>();

  /* ── Status board (kanban) state ── */
  const recentStart = $derived(offsetDate(today, -6));
  const columns = $derived([
    { id: 'todo', label: $t('待办', 'To do'), icon: Play, tone: 'var(--matrix-accent)', filter: (t: Task) => t.status === '待办' && !(t.dueDate && t.dueDate < today), createStatus: '待办' },
    { id: 'doing', label: $t('进行中', 'In progress'), icon: Hourglass, tone: 'var(--quadrant-urgent)', filter: (t: Task) => (t.status === '进行中' || t.status === '待验收') && !(t.dueDate && t.dueDate < today), createStatus: '进行中' },
    { id: 'done', label: $t('已完成', 'Completed'), icon: CheckCircle2, tone: 'var(--dash-green)', filter: (t: Task) => t.status === '已完成', createStatus: null },
    { id: 'overdue', label: $t('已延期', 'Overdue'), icon: AlertCircle, tone: 'var(--danger)', filter: (t: Task) => t.status !== '已完成' && !!t.dueDate && t.dueDate < today, createStatus: null }
  ] as const);
  const columnTasks = $derived(columns.map(col => ({ ...col, items: tasks.filter(col.filter) })));

  const completedRecently = $derived(tasks.filter(t => t.status === '已完成' && t.completedOn && t.completedOn >= recentStart && t.completedOn <= today).length);
  let expandedColumns = $state<Partial<Record<typeof columns[number]['id'], boolean>>>({});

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
  function priorityLabel(task: Task) { return task.priority === '高' ? (task.urgent ? $t('紧急', 'Urgent') : $t('高', 'High')) : $t('中', 'Medium'); }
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

  async function changeTask(control: HTMLButtonElement, task: Task, change: TaskChange, destination: typeof quadrants[number]['id']) {
    const restoreFocus = document.activeElement === control;
    update(task.id, change);
    announcement = choose => {
      const label = quadrants.find(quadrant => quadrant.id === destination)?.label;
      return choose(`${task.title}已移至「${label}」`, `Moved ${task.title} to ${label}`);
    };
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
    void changeTask(trigger, selectedTask, { priority: to.priority, urgent: to.urgent }, to.id);
  }

  function toggleComplete(task: Task) {
    const previous = task.status;
    if (previous === '已完成') {
      const status = task.statusBeforeCompletion ?? '待办';
      update(task.id, { status, statusBeforeCompletion: undefined });
      announcement = choose => choose(`${task.title}已恢复为「${status}」`, `Restored ${task.title} to ${statusLabel(choose, status)}`);
    } else {
      update(task.id, { status: '已完成', statusBeforeCompletion: previous });
      announcement = choose => choose(`${task.title}已完成`, `Completed ${task.title}`);
    }
  }
</script>

<p class="sr-only" role="status">{announcement?.($t) ?? ''}</p>

  <div class="pw-board-panel">
  <div class="pw-board-toolbar">
  <div class="pw-board-tabs" role="tablist" aria-label={$t('任务看板视图', 'Task board views')}>
    {#each views as tab (tab.id)}
      <button type="button" role="tab" id={'pw-view-' + tab.id} aria-controls={'pw-panel-' + tab.id}
        aria-selected={view === tab.id} tabindex={view === tab.id ? 0 : -1}
        onclick={() => view = tab.id} onkeydown={switchView}><tab.icon size={19} aria-hidden="true" />{tab.label}</button>
    {/each}
  </div>
    <a href="#tasks"><ClipboardCheck size={18} aria-hidden="true" />{$t('任务清单', 'Task list')}</a>
    <a href="#calendar"><CalendarDays size={18} aria-hidden="true" />{$t('日历视图', 'Calendar')}</a>
    <div class="pw-board-actions">{@render toolbar?.(view === 'matrix')}</div>
  </div>
  {#if searchResults}{@render searchResults()}{/if}
  <div role="tabpanel" id="pw-panel-status" aria-labelledby="pw-view-status" hidden={view !== 'status' || !!searchResults}>
    {#if view === 'status' && !searchResults}
      <div class="kb-wrap">
        <header class="kb-heading">
          <div><h2>{$t('任务看板', 'Task board')}</h2><p>{$t('可视化管理任务，快速跟踪任务进度', 'Track task progress at a glance')}</p></div>
          <div class="kb-heading-actions">
            <div class="kb-view-toggle" role="group" aria-label={$t('视图切换', 'View options')}>
              <button type="button" aria-pressed="true"><LayoutGrid size={16} aria-hidden="true" />{$t('看板视图', 'Board view')}</button>
              <a href="#tasks"><List size={16} aria-hidden="true" />{$t('列表视图', 'List view')}</a>
            </div>
            <button type="button" class="kb-create" onclick={(e) => createTask({ priority: '普通', urgent: false }, e.currentTarget as HTMLButtonElement)}>
              <Plus size={16} aria-hidden="true" />{$t('新建任务', 'New task')}
            </button>
          </div>
        </header>
        <div class="kb-metrics" aria-label={$t('任务统计', 'Task statistics')}>
          {#each columnTasks as m (m.id)}
            <div class="kb-metric" style:--kb-tone={m.tone}>
              <span class="kb-metric-icon"><m.icon size={24} aria-hidden="true" /></span>
              <div class="kb-metric-body">
                <span class="kb-metric-label">{m.label}</span>
                <strong class="kb-metric-count">{m.items.length}</strong>
                {#if m.id === 'done'}<span class="kb-metric-note">{$t(`近 7 天完成 ${completedRecently} 项`, `${completedRecently} completed in the past 7 days`)}</span>{/if}
              </div>
            </div>
          {/each}
        </div>
        <div class="kb-filters">
          <div class="kb-filter-group">
            <label class="kb-select"><select aria-label={$t('任务状态', 'Task status')} bind:value={filterStatus}><option value="">{$t('全部状态', 'All statuses')}</option>{#each statuses as s (s)}<option value={s}>{statusLabel($t, s)}</option>{/each}</select></label>
            <label class="kb-select"><select aria-label={$t('优先级', 'Priority')} bind:value={filterPriority}><option value="">{$t('全部优先级', 'All priorities')}</option><option value="高">{$t('高优先级', 'High priority')}</option><option value="普通">{$t('普通优先级', 'Normal priority')}</option></select></label>
            <label class="kb-date-range"><CalendarDays size={15} aria-hidden="true" />{$t('截止日期：', 'Due date:')}<input type="date" bind:value={filterDueStart} aria-label={$t('起始日期', 'Start date')} /><span>—</span><input type="date" bind:value={filterDueEnd} aria-label={$t('结束日期', 'End date')} /></label>
          </div>
          <div class="kb-filter-actions">
            <label class="kb-select kb-sort"><SortAsc size={15} aria-hidden="true" /><select aria-label={$t('排序', 'Sort')} bind:value={sortBy}><option value="due">{$t('按截止日期', 'By due date')}</option><option value="priority">{$t('按优先级', 'By priority')}</option><option value="created">{$t('按创建时间', 'By creation date')}</option></select></label>
            <button type="button" class="kb-refresh" aria-label={$t('重置筛选', 'Reset filters')} onclick={() => { filterStatus = ''; filterPriority = ''; filterDueStart = ''; filterDueEnd = ''; sortBy = 'due'; }}><RefreshCw size={16} aria-hidden="true" /></button>
          </div>
        </div>
        <div class="kb-columns">
          {#each filteredColumns as col (col.id)}
            {@const limit = col.id === 'done' ? 3 : previewLimit}
            {@const preview = expandedColumns[col.id] ? col.filtered : col.filtered.slice(0, limit)}
            <section class="kb-column" style:--kb-tone={col.tone} aria-labelledby={'kb-title-' + col.id}>
              <header class="kb-column-head"><span class="kb-column-icon"><col.icon size={20} aria-hidden="true" /></span><h3 id={'kb-title-' + col.id}>{col.label}</h3><span class="kb-column-count">{col.filtered.length}</span></header>
              <ul class="kb-cards" id={'kb-cards-' + col.id}>
                {#each preview as task (task.id)}
                  <li class="kb-card" id={'pw-item-' + task.id}>
                    {#if col.id === 'done'}<span class="kb-card-check"><CheckCircle2 size={18} aria-hidden="true" /></span>{/if}
                    <div class="kb-card-body">
                      <strong class:kb-done={col.id === 'done'}>{task.title}</strong>
                      <div class="kb-card-meta"><span class="kb-card-date" class:kb-overdue={col.id === 'overdue'}><CalendarDays size={13} aria-hidden="true" />{task.dueDate ? dueDateFormat.format(new Date(task.dueDate + 'T12:00')) : $t('无截止', 'No due date')}</span><span class="kb-card-avatar"><TaskAvatar /></span></div>
                    </div>
                    {#if col.id !== 'done'}<span class="kb-priority-pill" style:--pill-tone={priorityTone(task)}>{priorityLabel(task)}</span>{/if}
                  </li>
                {:else}<li class="kb-empty">{$t('暂无任务', 'No tasks')}</li>{/each}
              </ul>
              {#if col.filtered.length > limit}
                <button type="button" class="kb-view-all" aria-controls={'kb-cards-' + col.id} aria-expanded={!!expandedColumns[col.id]} onclick={() => expandedColumns[col.id] = !expandedColumns[col.id]}>
                  {expandedColumns[col.id] ? $t('收起', 'Show less') : $t(`查看全部 ${col.filtered.length} 项`, `View all ${col.filtered.length}`)} <ChevronRight size={14} aria-hidden="true" />
                </button>
              {/if}
              {#if col.createStatus}
                {@const status = col.createStatus}
                <button type="button" class="kb-add" aria-label={$t(`添加${status}任务`, `Add task to ${col.label}`)} onclick={({ currentTarget }) => createTask({ priority: '普通', urgent: false }, currentTarget, status)}><Plus size={14} aria-hidden="true" />{$t('添加任务', 'Add task')}</button>
              {/if}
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
          <strong>{$t('紧急程度', 'Urgency')}</strong><span class="pw-axis-tag">{$t('不紧急', 'Not urgent')}</span><i></i><span class="pw-axis-tag pw-axis-urgent">{$t('紧急', 'Urgent')}</span>
        </div>
        <div class="pw-matrix-axis pw-matrix-y" aria-hidden="true">
          <span class="pw-axis-tag">{$t('高', 'High')}</span><i></i><strong>{$t('重要程度', 'Importance')}</strong><i></i><span class="pw-axis-tag">{$t('低', 'Low')}</span>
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
                {#if expandedFrom}<span class="pw-quadrant-count">{$t(`${group.length} 项`, `${group.length}`)}</span>{/if}
              </header>
              {#if expandedFrom}
                <ul class="pw-quadrant-tasks" id={'pw-quadrant-tasks-' + quadrant.id}>
                  {#each group as task (task.id)}
                    {@const project = projects.find(project => project.id === task.project)}
                    <li id={'pw-item-' + task.id} class:completed={task.status === '已完成'}>
                      <label class="pw-matrix-complete">
                        <input type="checkbox" checked={task.status === '已完成'}
                          aria-label={(task.status === '已完成' ? $t('取消完成 ', 'Reopen ') : $t('完成 ', 'Complete ')) + task.title}
                          onchange={() => toggleComplete(task)} />
                      </label>
                      <button type="button" class="pw-matrix-row" aria-haspopup="dialog" aria-label={$t('查看任务 ', 'View task ') + task.title}
                        aria-describedby={'pw-due-' + task.id}
                        onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>
                        <span class="pw-matrix-row-title">{task.title}</span>
                        {#if task.tags?.length || project}
                          <small>{task.tags?.[0] ? tagLabel($t, task.tags[0]) : project?.name}</small>
                        {/if}
                        <span class="pw-matrix-date" id={'pw-due-' + task.id}>
                          <CalendarDays size={16} aria-hidden="true" />
                          {#if task.dueDate}
                            <span class="sr-only">{$t('截止日期：', 'Due date:')}</span>
                            <time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate} title={task.dueDate}>{dueDateFormat.format(new Date(task.dueDate + 'T12:00'))}{task.dueTime ? ` ${task.dueTime}` : ''}</time>
                          {:else}
                            <span>{$t('未设日期', 'No date')}</span>
                          {/if}
                        </span>
                        <Ellipsis size={16} aria-hidden="true" />
                      </button>
                    </li>
                  {:else}
                    <li class="pw-quadrant-empty">
                      {#if quadrant.id === 'urgent'}<QuadrantArt quadrant={quadrant.id} />{:else}<CircleCheck size={34} aria-hidden="true" />{/if}
                      <strong>{$t('暂无任务', 'No tasks')}</strong>
                      {#if quadrant.id === 'first'}<span>{$t('当前没有紧急的重要任务', 'No urgent and important tasks')}</span>{/if}
                      {#if quadrant.id === 'urgent'}<span>{$t('可考虑分配给团队成员', 'Consider delegating to a teammate')}</span>{/if}
                    </li>
                  {/each}
                </ul>
                <footer><button type="button" class="pw-quadrant-add" aria-label={$t(`添加任务到${quadrant.title}`, `Add task to ${quadrant.title}`)}
                  onclick={({ currentTarget }) => createTask(quadrant, currentTarget)}><Plus size={16} aria-hidden="true" />{$t('添加任务', 'Add task')}</button></footer>
              {:else}
                <footer>
                  <span class="pw-quadrant-total">{$t(`${group.length} 项任务`, `${group.length} ${group.length === 1 ? 'task' : 'tasks'}`)}</span>
                  <button type="button" class="pw-view-all" id={'pw-view-all-' + quadrant.id} aria-label={$t(`查看全部${quadrant.title}的任务`, `View all tasks in ${quadrant.title}`)}
                    onclick={() => showMatrixList(quadrant.id)}>{$t('查看全部', 'View all')} <ChevronRight size={14} aria-hidden="true" /></button>
                </footer>
              {/if}
            </section>
          {/each}
        </div>
      </div>
      {#if expandedFrom}
        <div class="pw-matrix-tools">
          <p><Lightbulb size={17} aria-hidden="true" />{$t('重要且紧急的任务优先处理，重要但不紧急的任务制定计划。', 'Do urgent and important work first. Schedule important work that can wait.')}</p>
          <button type="button" onclick={resetMatrixView}><RotateCcw size={15} aria-hidden="true" />{$t('重置视图', 'Reset view')}</button>
        </div>
      {/if}
      <dialog class="pw-dialog" aria-labelledby="pw-matrix-task-title" bind:this={matrixDialog}>
        {#if selectedTask && selectedQuadrant}
          <div class="pw-form">
            <h2 id="pw-matrix-task-title">{selectedTask.title}</h2>
            <p class="pw-muted">{projects.find(project => project.id === selectedTask?.project)?.name ?? $t('无关联项目', 'No project')} · {statusLabel($t, selectedTask.status)}</p>
            {#if selectedTask.description}<p class="pw-task-detail-description">{selectedTask.description}</p>{/if}
            {#if selectedTask.tags?.length}
              <ul class="pw-task-tags" aria-label={$t('任务标签', 'Task tags')}>
                {#each selectedTask.tags as tag (tag)}<li>{tagLabel($t, tag)}</li>{/each}
              </ul>
            {/if}
            {#if selectedTask.subtasks?.length}
              <fieldset class="pw-task-checklist">
                <legend>{$t('任务清单（子任务）', 'Subtasks')}</legend>
                {#each selectedTask.subtasks as subtask, index}
                  <label class="pw-check"><input type="checkbox" checked={subtask.completed} onchange={({ currentTarget }) => {
                    if (!selectedTask?.subtasks) return;
                    const completed = currentTarget.checked;
                    update(selectedTask.id, { subtasks: selectedTask.subtasks.map((item, i) => i === index ? { ...item, completed } : item) });
                  }} />{subtask.title}</label>
                {/each}
              </fieldset>
            {/if}
            <label>{$t('截止日期（可选）', 'Due date (optional)')}
              <input type="date" value={selectedTask.dueDate ?? ''} onchange={({ currentTarget }) => {
                if (!selectedTask) return;
                update(selectedTask.id, { dueDate: currentTarget.value || null, ...(!currentTarget.value && { dueTime: undefined }) });
                const title = selectedTask.title;
                announcement = choose => choose(`${title}的截止日期已更新`, `Updated the due date for ${title}`);
              }} />
            </label>
            <fieldset class="pw-matrix-move">
              <legend>{$t('移至象限', 'Move to quadrant')}</legend>
              {#each quadrants as option (option.id)}
                {#if option.id !== selectedQuadrant.id}
                  <button type="button" onclick={() => moveTask(option)}>{option.label}</button>
                {/if}
              {/each}
            </fieldset>
            <button class="pw-matrix-close" type="button" onclick={() => matrixDialog?.close()}>{$t('关闭', 'Close')}</button>
          </div>
        {/if}
      </dialog>
    {/if}
  </div>
  </div>
