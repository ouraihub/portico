<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import BarChart3 from '@lucide/svelte/icons/chart-no-axes-column-increasing';
  import Box from '@lucide/svelte/icons/box';
  import CalendarClock from '@lucide/svelte/icons/calendar-clock';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import Check from '@lucide/svelte/icons/check';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import ClipboardList from '@lucide/svelte/icons/clipboard-list';
  import Clock from '@lucide/svelte/icons/clock';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import Flag from '@lucide/svelte/icons/flag';
  import Folder from '@lucide/svelte/icons/folder';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import Lightbulb from '@lucide/svelte/icons/lightbulb';
  import List from '@lucide/svelte/icons/list';
  import Plus from '@lucide/svelte/icons/plus';
  import RefreshCw from '@lucide/svelte/icons/refresh-cw';
  import Settings from '@lucide/svelte/icons/settings';
  import Zap from '@lucide/svelte/icons/zap';
  import DashboardCharts from './DashboardCharts.svelte';
  import TaskToolbar from './TaskToolbar.svelte';
  import { projectProgress, type Status, type Task, type WorkspaceData } from './model.js';
  import { deadlineLabel, matchesTaskScope, taskPriority, type TaskScope } from './task-list.js';
  import { isDue } from './task-reminders.js';
  import { language, statusLabel, tagLabel, t } from './locale.js';

  let { data, today, now, reminderBell, open, heading = $bindable(), refresh, createTask, editTask, setStatus }: {
    data: WorkspaceData; today: string; now: number; reminderBell: Snippet;
    open: (panel: 'tasks' | 'projects' | 'schedule' | 'settings', options?: { pending?: boolean; itemId?: string; scope?: TaskScope }) => void;
    heading?: HTMLHeadingElement; refresh: () => void;
    createTask: (trigger: HTMLButtonElement, defaults?: Pick<Task, 'priority' | 'urgent'>) => void;
    editTask: (task: Task, trigger: HTMLButtonElement) => void;
    setStatus: (id: string, status: Status) => void;
  } = $props();

  const formatDate = $derived(new Intl.DateTimeFormat($language, { dateStyle: 'full' }));
  const filters = $derived([{ id: 'all', label: $t('全部', 'All') }, { id: 'urgent', label: $t('紧急', 'Urgent') }, { id: 'normal', label: $t('普通', 'Normal') }] as const);
  const projectStyles = [{ icon: Box, tone: 'purple' }, { icon: CalendarDays, tone: 'green' }, { icon: Folder, tone: 'orange' }] as const;
  let filter = $state<typeof filters[number]['id']>('all');
  let query = $state('');
  let addMenu: HTMLElement;
  let addTrigger: HTMLButtonElement;
  const pending = $derived(data.tasks.filter(task => task.status !== '已完成'));
  const urgent = $derived(data.tasks.filter(task => matchesTaskScope(task, 'urgent', today)));
  const dueToday = $derived(data.tasks.filter(task => matchesTaskScope(task, 'due', today)));
  const doneToday = $derived(data.tasks.filter(task => matchesTaskScope(task, 'done', today)));
  const metrics = $derived([
    { tone: 'blue', label: $t('待处理任务', 'Pending tasks'), count: pending.length, icon: Check, art: ClipboardList, target: { pending: true } },
    { tone: 'purple', label: $t('今日到期', 'Due today'), count: dueToday.length, icon: Clock, art: CalendarClock, target: { scope: 'due' } },
    { tone: 'red', label: $t('紧急任务', 'Urgent tasks'), count: urgent.length, icon: Zap, art: Zap, target: { scope: 'urgent' } },
    { tone: 'green', label: $t('今日完成', 'Completed today'), count: doneToday.length, icon: Check, art: Flag, target: { scope: 'done' } },
  ] as const);
  const search = $derived(query.trim().toLowerCase());
  const matches = $derived(search ? data.tasks.filter(task => [task.title, task.description, ...(task.tags ?? []).flatMap(tag => [tag, tagLabel($t, tag)])].some(value => value?.toLowerCase().includes(search))) : []);
  const visible = $derived(pending.filter(task => filter === 'all' || (filter === 'urgent') === !!task.urgent).sort((left, right) => Number(!!(right.urgent && right.priority === '高')) - Number(!!(left.urgent && left.priority === '高'))).slice(0, 5));

  async function complete(task: Task) {
    setStatus(task.id, '已完成');
    await tick();
    if (document.activeElement === document.body) (document.querySelector<HTMLElement>('.dash-tasks li input') ?? document.getElementById('dash-filter-' + filter))?.focus({ preventScroll: true });
  }
</script>

<section class="dash-panel" aria-labelledby="dash-heading">
  <TaskToolbar dashboard bind:query {reminderBell} />
  <div class="dash-content">
    <header class="dash-heading">
      <div><h1 id="dash-heading" tabindex="-1" bind:this={heading}>{$t('今日工作台', "Today's workspace")}</h1><p>{$t('高效管理任务，聚焦关键工作', 'Manage tasks efficiently and focus on what matters')}</p></div>
      <div class="dash-heading-actions">
        <time datetime={today}><CalendarDays size={18} aria-hidden="true" />{formatDate.format(new Date(today + 'T12:00'))}</time>
        <div class="tl-add-actions">
          <button type="button" class="tl-add" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={18} aria-hidden="true" />{$t('新建任务', 'New task')}</button>
          <button type="button" class="tl-add-more" bind:this={addTrigger} aria-label={$t('按优先级新建任务', 'New task by priority')} popovertarget="tl-add-menu"><ChevronDown size={16} aria-hidden="true" /></button>
          <div id="tl-add-menu" class="tl-popover" popover bind:this={addMenu}>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '高', urgent: true }); }}>{$t('重要 · 紧急', 'Important · Urgent')}</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '高', urgent: false }); }}>{$t('重要 · 不紧急', 'Important · Not urgent')}</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '普通', urgent: true }); }}>{$t('不重要 · 紧急', 'Not important · Urgent')}</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '普通', urgent: false }); }}>{$t('不重要 · 不紧急', 'Not important · Not urgent')}</button>
          </div>
        </div>
      </div>
    </header>
    {#if query.trim()}
      <section class="dash-card dash-search-results" aria-labelledby="dash-results"><header><h2 id="dash-results">{$t('任务搜索', 'Task search')}</h2></header><ul class="pw-records">
        {#each matches as task (task.id)}<li><button type="button" onclick={() => open('tasks', { itemId: task.id })}><strong>{task.title}</strong><small>{statusLabel($t, task.status)}</small></button></li>
        {:else}<li class="dash-empty">{$t('没有匹配的任务', 'No matching tasks')}</li>{/each}
      </ul></section>
    {:else}
      <div class="dash-metrics" aria-label={$t('今日任务摘要', "Today's task summary")}>
        {#each metrics as metric (metric.tone)}<button type="button" data-dash-tone={metric.tone} onclick={() => open('tasks', metric.target)}><span class="dash-metric-icon"><metric.icon size={22} aria-hidden="true" /></span><span class="dash-metric-copy"><strong>{metric.count}</strong><span>{metric.label}</span></span><span class="dash-metric-art"><metric.art size={68} strokeWidth={1.5} aria-hidden="true" /></span></button>{/each}
      </div>
      <div class="dash-main-grid">
        <section class="dash-card dash-tasks" aria-labelledby="dash-tasks-title">
          <header><h2 id="dash-tasks-title"><List size={25} aria-hidden="true" />{$t('优先待办', 'Priority tasks')}</h2><button type="button" onclick={() => open('tasks', { pending: true })}>{$t('查看全部', 'View all')} <ArrowRight size={15} aria-hidden="true" /></button></header>
          <div class="dash-filters" role="group" aria-label={$t('优先待办筛选', 'Priority task filters')}>
            {#each filters as item (item.id)}<button id={'dash-filter-' + item.id} type="button" aria-pressed={filter === item.id} onclick={() => filter = item.id}>{item.label} ({item.id === 'all' ? pending.length : item.id === 'urgent' ? urgent.length : pending.length - urgent.length})</button>{/each}
          </div>
          <ul class="dash-rows">
            {#each visible as task (task.id)}
              {@const priority = taskPriority(task)}
              <li data-dash-tone={priority === 'first' ? 'red' : priority === 'urgent' ? 'orange' : 'blue'}>
                <label class="dash-check"><input type="checkbox" aria-label={$t('完成 ', 'Complete ') + task.title} onchange={() => complete(task)} /></label>
                <span class="dash-rank">{priority === 'first' ? $t('紧急', 'Urgent') : priority === 'urgent' ? $t('中', 'Medium') : $t('普通', 'Normal')}</span>
                <button class="dash-task-title" type="button" onclick={({ currentTarget }) => editTask(task, currentTarget)}>{task.title}</button>
                <span class="dash-deadline" class:due-today={task.dueDate === today}><CalendarDays size={17} aria-hidden="true" />{#if task.dueDate}<time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate}>{deadlineLabel(task.dueDate, task.dueTime, today, $language)}</time>{#if isDue(task, now)}<small class="pw-due-label">{$t('已到时间', 'Due now')}</small>{/if}{:else}<span>{$t('未设日期', 'No date')}</span>{/if}</span>
                <span class="dash-task-status" class:in-progress={task.status === '进行中'}>{statusLabel($t, task.status)}</span>
                <button class="dash-task-more" type="button" aria-label={$t('编辑 ', 'Edit ') + task.title} onclick={({ currentTarget }) => editTask(task, currentTarget)}><Ellipsis size={19} aria-hidden="true" /></button>
              </li>
            {:else}<li class="dash-empty">{$t('暂无符合条件的待办', 'No matching pending tasks')}</li>{/each}
          </ul>
        </section>
        <section class="dash-card dash-projects" aria-labelledby="dash-projects-title">
          <header><h2 id="dash-projects-title"><BarChart3 size={25} aria-hidden="true" />{$t('项目进度', 'Project progress')}</h2><button type="button" onclick={() => open('projects')}>{$t('查看详情', 'View details')} <ArrowRight size={15} aria-hidden="true" /></button></header>
          <ul>{#each data.projects.slice(0, 3) as project, index (project.id)}{@const progress = projectProgress(data.tasks, project.id)}{@const style = projectStyles[index]}<li data-dash-tone={style.tone}><span class="dash-project-icon"><style.icon size={29} aria-hidden="true" /></span><div><strong>{project.name}</strong><progress value={progress.percent} max="100" aria-label={project.name}></progress></div><strong class="dash-project-percent">{progress.percent}%</strong></li>{:else}<li class="dash-empty">{$t('暂无项目', 'No projects')}</li>{/each}</ul>
        </section>
      </div>
      <div class="dash-bottom-grid">
        <DashboardCharts tasks={data.tasks} {today} details={() => open('tasks')} />
        <section class="dash-card dash-quick" aria-labelledby="dash-quick-title">
          <header><h2 id="dash-quick-title"><LayoutGrid size={23} aria-hidden="true" />{$t('快捷入口', 'Quick links')}</h2></header>
          <div>
            <button type="button" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={26} aria-hidden="true" />{$t('新建任务', 'New task')}</button>
            <button type="button" onclick={() => open('schedule')}><CalendarDays size={25} aria-hidden="true" />{$t('日程安排', 'Schedule')}</button>
            <button type="button" onclick={() => open('projects')}><BarChart3 size={25} aria-hidden="true" />{$t('项目看板', 'Projects')}</button>
            <button type="button" onclick={() => open('settings')}><Settings size={25} aria-hidden="true" />{$t('系统设置', 'Settings')}</button>
          </div>
        </section>
      </div>
    {/if}
  </div>
  <footer class="dash-footer"><p><Lightbulb size={23} aria-hidden="true" />{$t('小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。', 'Tip: prioritize tasks thoughtfully and follow up on important work.')}</p><button type="button" onclick={refresh}><RefreshCw size={17} aria-hidden="true" />{$t('刷新数据', 'Refresh')}</button></footer>
</section>
