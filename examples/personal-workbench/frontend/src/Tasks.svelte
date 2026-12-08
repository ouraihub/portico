<script lang="ts">
  import { tick } from 'svelte';
  import { statuses, type Status, type Task, type Project } from './model.js';

  type TaskChange = Partial<Pick<Task, 'status' | 'priority' | 'urgent'>>;
  const views = [
    { id: 'status', label: '状态看板' },
    { id: 'matrix', label: '重要·紧急矩阵' },
  ] as const;
  const quadrants = [
    { id: 'plan', label: '重要、不紧急', priority: '高', urgent: false },
    { id: 'first', label: '重要、紧急', priority: '高', urgent: true },
    { id: 'later', label: '不重要、不紧急', priority: '普通', urgent: false },
    { id: 'urgent', label: '不重要、紧急', priority: '普通', urgent: true },
  ] as const;

  let { tasks, projects, board, filter = $bindable(), update }: {
    tasks: Task[]; projects: Project[]; board: boolean;
    filter: Status | 'pending' | '';
    update: (id: string, change: TaskChange) => void;
  } = $props();

  let filterControl = $state<HTMLSelectElement>();
  let view = $state<typeof views[number]['id']>('status');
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

  async function changeTask(control: HTMLSelectElement, task: Task, change: TaskChange, destination: string) {
    const restoreFocus = document.activeElement === control;
    update(task.id, change);
    announcement = `${task.title}已移至「${destination}」`;
    await tick();
    if (restoreFocus && !control.isConnected && document.activeElement === document.body) {
      const moved = document.getElementById('pw-item-' + task.id)?.querySelector('select');
      (moved ?? filterControl)?.focus();
    }
  }
</script>

<p class="sr-only" role="status">{announcement}</p>

{#snippet item(task: Task, quadrant?: typeof quadrants[number])}
  <li class="pw-task" id={'pw-item-' + task.id} tabindex="-1">
    <span><strong>{task.title}</strong><small>{projects.find(project => project.id === task.project)?.name ?? '无关联项目'}{quadrant ? ' · ' + task.status : task.priority === '高' ? ' · 重要' : ''}{!quadrant && task.urgent ? ' · 紧急' : ''}</small></span>
    {#if quadrant}
      <select aria-label={'调整' + task.title + '的象限'} value={quadrant.id} onchange={({ currentTarget }) => {
        const next = quadrants.find(item => item.id === currentTarget.value);
        if (next) void changeTask(currentTarget, task, { priority: next.priority, urgent: next.urgent }, next.label);
      }}>
        {#each quadrants as option (option.id)}<option value={option.id}>{option.label}</option>{/each}
      </select>
    {:else}
      <select aria-label={task.title + '的状态'} value={task.status} onchange={({ currentTarget }) => {
        const status = currentTarget.value as Status;
        void changeTask(currentTarget, task, { status }, status);
      }}>
        {#each statuses as status (status)}<option value={status}>{status}</option>{/each}
      </select>
    {/if}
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
        <span class="pw-matrix-y" aria-hidden="true">↑<span>重要</span></span>
        <div class="pw-matrix-grid">
          {#each quadrants as quadrant (quadrant.id)}
            {@const group = tasks.filter(task => task.priority === quadrant.priority && Boolean(task.urgent) === quadrant.urgent)}
            <section class="pw-quadrant" class:first={quadrant.id === 'first'} aria-labelledby={'pw-quadrant-' + quadrant.id}>
              <div class="pw-card-head">
                <h2 id={'pw-quadrant-' + quadrant.id}>{quadrant.label}</h2><span class="pw-muted">{group.length} 项</span>
              </div>
              <ul>{#each group as task (task.id)}{@render item(task, quadrant)}{:else}<li class="pw-muted">暂无任务</li>{/each}</ul>
            </section>
          {/each}
        </div>
        <span class="pw-matrix-x" aria-hidden="true">紧急 →</span>
      </div>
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
