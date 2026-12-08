<script lang="ts">
  import { tick } from 'svelte';
  import CalendarClock from '@lucide/svelte/icons/calendar-clock';
  import Zap from '@lucide/svelte/icons/zap';
  import Coffee from '@lucide/svelte/icons/coffee';
  import Users from '@lucide/svelte/icons/users';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Plus from '@lucide/svelte/icons/plus';
  import { statuses, type Status, type Task, type Project } from './model.js';

  type TaskChange = Partial<Pick<Task, 'status' | 'priority' | 'urgent' | 'statusBeforeCompletion' | 'dueDate'>>;
  const views = [
    { id: 'status', label: '状态看板' },
    { id: 'matrix', label: '重要·紧急矩阵' },
  ] as const;
  const quadrants = [
    { id: 'plan', title: '计划做', label: '重要、不紧急', detail: '制定计划，持续推进', icon: CalendarClock, priority: '高', urgent: false },
    { id: 'first', title: '立即做', label: '重要、紧急', detail: '优先处理，尽快完成', icon: Zap, priority: '高', urgent: true },
    { id: 'later', title: '减少做', label: '不重要、不紧急', detail: '适当精简，减少投入', icon: Coffee, priority: '普通', urgent: false },
    { id: 'urgent', title: '授权做', label: '不重要、紧急', detail: '可以委派或限时处理', icon: Users, priority: '普通', urgent: true },
  ] as const;

  let { tasks, projects, board, filter = $bindable(), update, createTask }: {
    tasks: Task[]; projects: Project[]; board: boolean;
    filter: Status | 'pending' | '';
    update: (id: string, change: TaskChange) => void;
    createTask: (defaults: Pick<Task, 'priority' | 'urgent'>, trigger: HTMLButtonElement) => void;
  } = $props();

  let filterControl = $state<HTMLSelectElement>();
  let view = $state<typeof views[number]['id']>('status');
  const previewCount = 3;
  const dueDateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric' });
  let expanded = $state<Partial<Record<typeof quadrants[number]['id'], boolean>>>({});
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
    if (tasks.filter(task => inQuadrant(task, to)).length >= previewCount) expanded[to.id] = true;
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
  <div class="pw-board-tabs" role="tablist" aria-label="任务看板视图">
    {#each views as tab (tab.id)}
      <button type="button" role="tab" id={'pw-view-' + tab.id} aria-controls={'pw-panel-' + tab.id}
        aria-selected={view === tab.id} tabindex={view === tab.id ? 0 : -1}
        onclick={() => view = tab.id} onkeydown={switchView}>{tab.label}</button>
    {/each}
  </div>
  <div role="tabpanel" id="pw-panel-status" aria-labelledby="pw-view-status" hidden={view !== 'status'}>
    {#if view === 'status'}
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
  <div role="tabpanel" id="pw-panel-matrix" aria-labelledby="pw-view-matrix" hidden={view !== 'matrix'}>
    {#if view === 'matrix'}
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
                <div>
                  <h2 id={'pw-quadrant-' + quadrant.id}>{quadrant.title}</h2>
                  <p>{quadrant.label}</p>
                  <p class="pw-quadrant-detail">{quadrant.detail}</p>
                </div>
                <div class="pw-quadrant-visual">
                  {#if expanded[quadrant.id]}<span class="pw-quadrant-count">{group.length} 项</span>{/if}
                  <quadrant.icon class="pw-quadrant-icon" aria-hidden="true" strokeWidth={1.5} />
                </div>
              </header>
              <ul class="pw-quadrant-tasks" class:expanded={expanded[quadrant.id]} id={'pw-quadrant-tasks-' + quadrant.id}>
                {#each (expanded[quadrant.id] ? group : group.slice(-previewCount)) as task (task.id)}
                  <li id={'pw-item-' + task.id} class:completed={task.status === '已完成'}>
                    {#if expanded[quadrant.id]}
                      <label class="pw-matrix-complete">
                        <input type="checkbox" checked={task.status === '已完成'}
                          aria-label={(task.status === '已完成' ? '取消完成 ' : '完成 ') + task.title}
                          onchange={() => toggleComplete(task)} />
                      </label>
                      <button type="button" class="pw-matrix-row" aria-haspopup="dialog" aria-label={'查看任务 ' + task.title}
                        onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>
                        <span class="pw-matrix-row-title">{task.title}</span>
                        {#if task.dueDate}
                          <time datetime={task.dueDate} title={task.dueDate}>
                            <CalendarDays size={14} aria-hidden="true" />{dueDateFormat.format(new Date(task.dueDate + 'T12:00'))}
                          </time>
                        {/if}
                        <Ellipsis size={16} aria-hidden="true" />
                      </button>
                    {:else}
                      <button type="button" class="pw-matrix-task" aria-haspopup="dialog"
                        onclick={({ currentTarget }) => openTask(task, quadrant, currentTarget)}>{task.title}</button>
                    {/if}
                  </li>
                {:else}
                  {#if expanded[quadrant.id]}
                    <li class="pw-quadrant-empty"><CircleCheck size={24} aria-hidden="true" /><span>暂无任务</span></li>
                  {/if}
                {/each}
              </ul>
              <footer>
                {#if expanded[quadrant.id]}
                  <button type="button" class="pw-quadrant-add" aria-label={'添加任务到' + quadrant.title}
                    onclick={({ currentTarget }) => createTask(quadrant, currentTarget)}><Plus size={16} aria-hidden="true" />添加任务</button>
                {:else}
                  <span>{group.length} 项任务</span>
                {/if}
                <button type="button" aria-label={(expanded[quadrant.id] ? '收起' : '查看全部') + quadrant.title + '的任务'}
                  aria-expanded={Boolean(expanded[quadrant.id])} aria-controls={'pw-quadrant-tasks-' + quadrant.id}
                  onclick={() => expanded[quadrant.id] = !expanded[quadrant.id]}>{expanded[quadrant.id] ? '收起' : '查看全部'}</button>
              </footer>
            </section>
          {/each}
        </div>
      </div>
      <dialog class="pw-dialog" aria-labelledby="pw-matrix-task-title" bind:this={matrixDialog}>
        {#if selectedTask && selectedQuadrant}
          <div class="pw-form">
            <h2 id="pw-matrix-task-title">{selectedTask.title}</h2>
            <p class="pw-muted">{projects.find(project => project.id === selectedTask?.project)?.name ?? '无关联项目'} · {selectedTask.status}</p>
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
