<script lang="ts">
  import { tick } from 'svelte';
  import { statuses, type Status, type Task, type Project } from './model.js';

  let { tasks, projects, board, filter = $bindable(), update }: {
    tasks: Task[]; projects: Project[]; board: boolean;
    filter: Status | 'pending' | '';
    update: (id: string, status: Status) => void;
  } = $props();

  let filterControl = $state<HTMLSelectElement>();
  let announcement = $state('');
  let visible = $derived(board || !filter ? tasks : tasks.filter(task =>
    filter === 'pending' ? task.status !== '已完成' : task.status === filter));

  async function changeStatus(event: Event & { currentTarget: HTMLSelectElement }, task: Task) {
    const control = event.currentTarget;
    const status = control.value as Status;
    const restoreFocus = document.activeElement === control;
    update(task.id, status);
    announcement = `${task.title}已移至「${status}」`;
    await tick();
    if (restoreFocus && !control.isConnected && document.activeElement === document.body) {
      const moved = document.getElementById('pw-item-' + task.id)?.querySelector('select');
      (moved ?? filterControl)?.focus();
    }
  }
</script>

<p class="sr-only" role="status">{announcement}</p>

{#snippet item(task: Task)}
  <li class="pw-task" id={'pw-item-' + task.id} tabindex="-1">
    <span><strong>{task.title}</strong><small>{projects.find(project => project.id === task.project)?.name ?? '无关联项目'}{task.priority === '高' ? ' · 高优先级' : ''}</small></span>
    <select aria-label={task.title + '的状态'} value={task.status} onchange={(event) => changeStatus(event, task)}>
      {#each statuses as status (status)}<option value={status}>{status}</option>{/each}
    </select>
  </li>
{/snippet}

{#if board}
  <div class="pw-board">
    {#each statuses as status (status)}
      {@const column = visible.filter(task => task.status === status)}
      <section class="pw-card"><div class="pw-card-head"><h2>{status}</h2><span class="pw-muted">{column.length} 项</span></div>
        <ul>{#each column as task (task.id)}{@render item(task)}{:else}<li class="pw-muted">暂无任务</li>{/each}</ul>
      </section>
    {/each}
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
