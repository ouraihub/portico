<script lang="ts">
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CheckCircle2 from '@lucide/svelte/icons/circle-check';
  import Clock3 from '@lucide/svelte/icons/clock-3';
  import FolderKanban from '@lucide/svelte/icons/folder-kanban';
  import List from '@lucide/svelte/icons/list';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import { projectProgress, type Project, type Task } from './model.js';
  import { language, t } from './locale.js';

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
  const columns = $derived([
    { id: 'active', label: $t('进行中', 'In progress'), tone: 'active', icon: Clock3 },
    { id: 'done', label: $t('已完成', 'Completed'), tone: 'done', icon: CheckCircle2 },
    { id: 'overdue', label: $t('延期', 'Overdue'), tone: 'overdue', icon: CalendarDays },
  ] as const);
  const dateFormat = $derived(new Intl.DateTimeFormat($language, { month: 'short', day: 'numeric' }));
  const countFormat = $derived(new Intl.NumberFormat($language));
  const percentFormat = $derived(new Intl.NumberFormat($language, { style: 'percent' }));
  function dateLabel(value?: string) {
    if (!value) return $t('未设置截止日期', 'No due date');
    return dateFormat.format(new Date(value + 'T12:00'));
  }
  function progressFor(project: Project) { return projectProgress(tasks, project.id); }
</script>

<section class="project-board" aria-label={$t('项目看板', 'Project board')}>
  <div class="project-toolbar">
    <div class="project-switcher" role="group" aria-label={$t('项目视图', 'Project view')}>
      <button type="button" aria-pressed={view === 'board'} onclick={() => view = 'board'}><LayoutGrid size={17} aria-hidden="true" />{$t('看板', 'Board')}</button>
      <button type="button" aria-pressed={view === 'list'} onclick={() => view = 'list'}><List size={17} aria-hidden="true" />{$t('列表', 'List')}</button>
    </div>
    <button type="button" class="project-create" onclick={create}><FolderKanban size={17} aria-hidden="true" />{$t('新建项目', 'New project')}</button>
  </div>

  {#if view === 'board'}
    <div class="project-columns">
      {#each columns as column (column.id)}
        <section class={'project-column project-column-' + column.tone} aria-labelledby={'project-' + column.id}>
          <header><h2 id={'project-' + column.id}><column.icon size={19} aria-hidden="true" />{column.label}</h2><span>{countFormat.format(grouped[column.id].length)}</span></header>
          <div class="project-cards">
            {#each grouped[column.id] as project (project.id)}
              {@const progress = progressFor(project)}
              <article class="project-card" id={'pw-item-' + project.id} tabindex="-1">
                <div class="project-card-title"><h3>{project.name}</h3><span>{percentFormat.format(progress.percent / 100)}</span></div>
                <progress max="100" value={progress.percent} aria-label={$t(`${project.name}完成度`, `Progress for ${project.name}`)}></progress>
                <p>{project.detail || $t('暂无项目描述', 'No project description')}</p>
                <footer><span>{countFormat.format(progress.complete)}/{countFormat.format(progress.total)} {$t('项任务完成', progress.total === 1 ? 'task complete' : 'tasks complete')}</span>{#if project.dueDate}<time datetime={project.dueDate}>{dateLabel(project.dueDate)}</time>{:else}<span>{dateLabel()}</span>{/if}</footer>
                <a class="project-task-link" href={'#tasks?project=' + encodeURIComponent(project.id)} aria-label={$t(`查看${project.name}的任务`, `View tasks for ${project.name}`)}>{$t('查看任务', 'View tasks')}</a>
              </article>
            {:else}<p class="project-empty">{$t('暂无项目', 'No projects')}</p>{/each}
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
          <div><h2>{project.name}</h2><p>{project.detail || $t('暂无项目描述', 'No project description')}</p></div>
          <progress max="100" value={progress.percent} aria-label={$t(`${project.name}完成度`, `Progress for ${project.name}`)}></progress>
          <strong>{percentFormat.format(progress.percent / 100)}</strong>
          {#if project.dueDate}<time datetime={project.dueDate}>{dateLabel(project.dueDate)}</time>{:else}<span class="project-no-date">{dateLabel()}</span>{/if}
          <a class="project-task-link" href={'#tasks?project=' + encodeURIComponent(project.id)} aria-label={$t(`查看${project.name}的任务`, `View tasks for ${project.name}`)}>{$t('查看任务', 'View tasks')}</a>
        </article>
      {:else}<p class="project-empty">{$t('暂无匹配项目', 'No matching projects')}</p>{/each}
    </div>
  {/if}
</section>
