<script lang="ts">
  import { statuses, type Status, type Task, type Project } from './model.js';

  let { tasks, projects, board, update }: {
    tasks: Task[]; projects: Project[]; board: boolean;
    update: (id: string, status: Status) => void;
  } = $props();

  let filter = $state<Status | ''>('');
  let visible = $derived(board || !filter ? tasks : tasks.filter(task => task.status === filter));
</script>

{#snippet item(task: Task)}
  <li class="pw-task" id={'pw-item-' + task.id} tabindex="-1">
    <span><strong>{task.title}</strong><small>{projects.find(project => project.id === task.project)?.name ?? '无关联项目'}{task.priority === '高' ? ' · 高优先级' : ''}</small></span>
    <select aria-label={task.title + '的状态'} value={task.status} onchange={(event) => update(task.id, event.currentTarget.value as Status)}>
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
    <div class="pw-card-head"><h2>全部任务</h2><label class="pw-filter">按状态筛选 <select bind:value={filter}><option value="">全部</option>{#each statuses as status (status)}<option value={status}>{status}</option>{/each}</select></label></div>
    <ul>{#each visible as task (task.id)}{@render item(task)}{:else}<li class="pw-empty">没有匹配的任务。</li>{/each}</ul>
  </section>
{/if}
