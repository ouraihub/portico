<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import Zap from '@lucide/svelte/icons/zap';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import Users from '@lucide/svelte/icons/users';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
  import Lightbulb from '@lucide/svelte/icons/lightbulb';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Plus from '@lucide/svelte/icons/plus';
  import QuadrantArt from './QuadrantArt.svelte';
  import { statuses, type Status, type Task, type Project } from './model.js';

  type TaskChange = Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate' | 'subtasks'>>;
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

  let { tasks, projects, board, filter = $bindable(), update, createTask, toolbar, searchResults }: {
    tasks: Task[]; projects: Project[]; board: boolean;
    filter: Status | 'pending' | '';
    update: (id: string, change: TaskChange) => void;
    createTask: (defaults: Pick<Task, 'priority' | 'urgent'>, trigger: HTMLButtonElement) => void;
    toolbar?: Snippet;
    searchResults?: Snippet;
  } = $props();

  let filterControl = $state<HTMLSelectElement>();
  let view = $state<typeof views[number]['id']>('matrix');
  const dueDateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric' });
  const previewCount = 3;
  let expandedFrom = $state<typeof quadrants[number]['id']>();
  let matrixDialog = $state<HTMLDialogElement>();
  let selectedTask = $state<Task>();
  let selectedQuadrant = $state<typeof quadrants[number]>();
  let announcement = $state('');
  let visible = $derived(board || !filter ? tasks : tasks.filter(task =>
    filter === 'pending' ? task.status !== '已完成' : task.status === filter));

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
      (moved ?? filterControl)?.focus();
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
    if (!expandedFrom && tasks.filter(task => inQuadrant(task, to)).length >= previewCount) expandedFrom = to.id;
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

{#if board}
  <div class="pw-board-panel">
  <div class="pw-board-toolbar">
  <div class="pw-board-tabs" role="tablist" aria-label="任务看板视图">
    {#each views as tab (tab.id)}
      <button type="button" role="tab" id={'pw-view-' + tab.id} aria-controls={'pw-panel-' + tab.id}
        aria-selected={view === tab.id} tabindex={view === tab.id ? 0 : -1}
        onclick={() => view = tab.id} onkeydown={switchView}><tab.icon size={19} aria-hidden="true" />{tab.label}</button>
    {/each}
  </div>
    <a href="#tasks"><ClipboardCheck size={18} aria-hidden="true" />我的任务</a>
    <a href="#schedule"><CalendarDays size={18} aria-hidden="true" />日历视图</a>
    <div class="pw-board-actions">{@render toolbar?.()}</div>
  </div>
  {#if searchResults}{@render searchResults()}{/if}
  <div role="tabpanel" id="pw-panel-status" aria-labelledby="pw-view-status" hidden={view !== 'status' || !!searchResults}>
    {#if view === 'status' && !searchResults}
      <div class="pw-board">
        {#each statuses as status (status)}
          {@const column = visible.filter(task => task.status === status)}
          <section class="pw-card"><div class="pw-card-head"><h2>{status}</h2><span class="pw-muted">{column.length} 项</span></div>
            <ul>{#each column as task (task.id)}{@render item(task)}{:else}<li class="pw-muted">暂无任务</li>{/each}</ul>
          </section>
        {/each}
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
                        onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>
                        <span class="pw-matrix-row-title">{task.title}</span>
                        {#if task.tags?.length || project}
                          <small>{task.tags?.[0] ?? project?.name}</small>
                        {/if}
                        {#if task.dueDate}
                          <time datetime={task.dueDate} title={task.dueDate}>
                            <CalendarDays size={14} aria-hidden="true" />{dueDateFormat.format(new Date(task.dueDate + 'T12:00'))}
                          </time>
                        {/if}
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
                <ul class="pw-quadrant-preview" aria-label={quadrant.title + '近期任务'}>
                  {#each group.slice(-previewCount) as task (task.id)}
                    <li id={'pw-item-' + task.id}>
                      <button type="button" aria-haspopup="dialog" onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>{task.title}</button>
                    </li>
                  {/each}
                </ul>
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
                update(selectedTask.id, { dueDate: currentTarget.value || undefined });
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
{:else}
  <section class="pw-card">
    <div class="pw-card-head">
      <h2>{filter === 'pending' ? '待处理任务' : '全部任务'}</h2>
      <label class="pw-filter">按状态筛选
        <select bind:this={filterControl} bind:value={filter}>
          <option value="">全部</option>
          <option value="pending">待处理</option>
          {#each statuses as status (status)}<option value={status}>{status}</option>{/each}
        </select>
      </label>
    </div>
    <ul>{#each visible as task (task.id)}{@render item(task)}{:else}<li class="pw-empty">没有匹配的任务。</li>{/each}</ul>
  </section>
{/if}
