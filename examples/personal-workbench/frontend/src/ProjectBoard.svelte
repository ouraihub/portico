<script lang="ts">
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CheckCircle2 from '@lucide/svelte/icons/circle-check';
  import Clock3 from '@lucide/svelte/icons/clock-3';
  import FolderKanban from '@lucide/svelte/icons/folder-kanban';
  import List from '@lucide/svelte/icons/list';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import { projectProgress, type Project, type Task } from './model.js';

  let { projects, tasks, today, query, create }: {
    projects: Project[];
    tasks: Task[];
    today: string;
    query: string;
    create: () => void;
  } = $props();

  type View = 'board' | 'list';
  type Bucket = 'active' | 'done' | 'overdue';
  let view = $state<View>('board');
  const search = $derived(query.trim().toLowerCase());
  const visible = $derived(search ? projects.filter(project => `${project.name} ${project.detail}`.toLowerCase().includes(search)) : projects);
  const grouped = $derived.by(() => {
    const result: Record<Bucket, Project[]> = { active: [], done: [], overdue: [] };
    for (const project of visible) {
      const progress = projectProgress(tasks, project.id);
      const bucket: Bucket = progress.total > 0 && progress.complete === progress.total ? 'done' : project.dueDate && project.dueDate < today ? 'overdue' : 'active';
      result[bucket].push(project);
    }
    return result;
  });
  const columns = [
    { id: 'active' as const, label: '进行中', tone: 'active', icon: Clock3 },
    { id: 'done' as const, label: '已完成', tone: 'done', icon: CheckCircle2 },
    { id: 'overdue' as const, label: '延期', tone: 'overdue', icon: CalendarDays },
  ];
  const dateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' });
  function dateLabel(value?: string) {
    if (!value) return '未设置截止日期';
    return dateFormat.format(new Date(value + 'T12:00'));
  }
  function progressFor(project: Project) { return projectProgress(tasks, project.id); }
</script>

<section class="project-board" aria-label="项目看板">
  <div class="project-toolbar">
    <div class="project-switcher" role="group" aria-label="项目视图">
      <button type="button" aria-pressed={view === 'board'} onclick={() => view = 'board'}><LayoutGrid size={17} aria-hidden="true" />看板</button>
      <button type="button" aria-pressed={view === 'list'} onclick={() => view = 'list'}><List size={17} aria-hidden="true" />列表</button>
    </div>
    <button type="button" class="project-create" onclick={create}><FolderKanban size={17} aria-hidden="true" />新建项目</button>
  </div>

  {#if view === 'board'}
    <div class="project-columns">
      {#each columns as column (column.id)}
        <section class={'project-column project-column-' + column.tone} aria-labelledby={'project-' + column.id}>
          <header><h2 id={'project-' + column.id}><column.icon size={19} aria-hidden="true" />{column.label}</h2><span>{grouped[column.id].length}</span></header>
          <div class="project-cards">
            {#each grouped[column.id] as project (project.id)}
              {@const progress = progressFor(project)}
              <article class="project-card" id={'pw-item-' + project.id} tabindex="-1">
                <div class="project-card-title"><h3>{project.name}</h3><span>{progress.percent}%</span></div>
                <progress max="100" value={progress.percent} aria-label={project.name + '完成度'}></progress>
                <p>{project.detail || '暂无项目描述'}</p>
                <footer><span>{progress.complete}/{progress.total} 项任务完成</span>{#if project.dueDate}<time datetime={project.dueDate}>{dateLabel(project.dueDate)}</time>{:else}<span>{dateLabel()}</span>{/if}</footer>
                <a class="project-task-link" href={'#tasks?project=' + encodeURIComponent(project.id)} aria-label={'查看' + project.name + '的任务'}>查看任务</a>
              </article>
            {:else}<p class="project-empty">暂无项目</p>{/each}
          </div>
        </section>
      {/each}
    </div>
  {:else}
    <div class="project-list" role="list">
      {#each visible as project (project.id)}
        {@const progress = progressFor(project)}
        <article class="project-list-row" role="listitem" id={'pw-item-' + project.id} tabindex="-1">
          <span class="project-list-icon"><FolderKanban size={19} aria-hidden="true" /></span>
          <div><h2>{project.name}</h2><p>{project.detail || '暂无项目描述'}</p></div>
          <progress max="100" value={progress.percent} aria-label={project.name + '完成度'}></progress>
          <strong>{progress.percent}%</strong>
          {#if project.dueDate}<time datetime={project.dueDate}>{dateLabel(project.dueDate)}</time>{:else}<span class="project-no-date">{dateLabel()}</span>{/if}
          <a class="project-task-link" href={'#tasks?project=' + encodeURIComponent(project.id)} aria-label={'查看' + project.name + '的任务'}>查看任务</a>
        </article>
      {:else}<p class="project-empty">暂无匹配项目</p>{/each}
    </div>
  {/if}
</section>
