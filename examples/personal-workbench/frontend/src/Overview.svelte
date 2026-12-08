<script lang="ts">
  import { tick } from 'svelte';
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

  let { data, today, open, heading = $bindable(), refresh, createTask, editTask, setStatus }: {
    data: WorkspaceData;
    today: string;
    open: (panel: 'tasks' | 'projects' | 'schedule' | 'settings', options?: { pending?: boolean; itemId?: string; scope?: TaskScope }) => void;
    heading?: HTMLHeadingElement;
    refresh: () => void;
    createTask: (trigger: HTMLButtonElement, defaults?: Pick<Task, 'priority' | 'urgent'>) => void;
    editTask: (task: Task, trigger: HTMLButtonElement) => void;
    setStatus: (id: string, status: Status) => void;
  } = $props();

  const formatDate = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' });
  const filters = [{ id: 'all', label: '全部' }, { id: 'urgent', label: '紧急' }, { id: 'normal', label: '普通' }] as const;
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
    { tone: 'blue', label: '待处理任务', count: pending.length, icon: Check, art: ClipboardList, target: { pending: true } },
    { tone: 'purple', label: '今日到期', count: dueToday.length, icon: Clock, art: CalendarClock, target: { scope: 'due' } },
    { tone: 'red', label: '紧急任务', count: urgent.length, icon: Zap, art: Zap, target: { scope: 'urgent' } },
    { tone: 'green', label: '已完成（今日）', count: doneToday.length, icon: Check, art: Flag, target: { scope: 'done' } },
  ] as const);
  const matches = $derived(query.trim() ? data.tasks.filter(task =>
    [task.title, task.description, ...(task.tags ?? [])].some(value => value?.toLowerCase().includes(query.trim().toLowerCase()))) : []);
  const visible = $derived(pending.filter(task => filter === 'all' || (filter === 'urgent') === !!task.urgent)
    .sort((left, right) => Number(!!(right.urgent && right.priority === '高')) - Number(!!(left.urgent && left.priority === '高'))).slice(0, 5));

  async function complete(task: Task) {
    setStatus(task.id, '已完成');
    await tick();
    if (document.activeElement === document.body) (document.querySelector<HTMLElement>('.dash-tasks li input') ?? document.getElementById('dash-filter-' + filter))?.focus({ preventScroll: true });
  }
</script>

<section class="dash-panel" aria-labelledby="dash-heading">
  <TaskToolbar dashboard tasks={data.tasks} {today} bind:query remindersEnabled={data.notifications?.tasks} reveal={(id) => open('tasks', { itemId: id })} />
  <div class="dash-content">
    <header class="dash-heading">
      <div><h1 id="dash-heading" tabindex="-1" bind:this={heading}>今日工作台</h1><p>高效管理任务，聚焦关键工作</p></div>
      <div class="dash-heading-actions">
        <time datetime={today}><CalendarDays size={18} aria-hidden="true" />{formatDate.format(new Date(today + 'T12:00'))}</time>
        <div class="tl-add-actions">
          <button type="button" class="tl-add" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={18} aria-hidden="true" />新建任务</button>
          <button type="button" class="tl-add-more" bind:this={addTrigger} aria-label="按优先级新建任务" popovertarget="tl-add-menu"><ChevronDown size={16} aria-hidden="true" /></button>
          <div id="tl-add-menu" class="tl-popover" popover bind:this={addMenu}>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '高', urgent: true }); }}>重要 · 紧急</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '高', urgent: false }); }}>重要 · 不紧急</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '普通', urgent: true }); }}>不重要 · 紧急</button>
            <button type="button" onclick={() => { addMenu.hidePopover(); createTask(addTrigger, { priority: '普通', urgent: false }); }}>不重要 · 不紧急</button>
          </div>
        </div>
      </div>
    </header>

    {#if query.trim()}
      <section class="dash-card dash-search-results" aria-labelledby="dash-results"><header><h2 id="dash-results">任务搜索</h2></header>
        <ul class="pw-records">
          {#each matches as task (task.id)}
            <li><button type="button" onclick={() => open('tasks', { itemId: task.id })}><strong>{task.title}</strong><small>{task.status}</small></button></li>
          {:else}<li class="dash-empty">没有匹配的任务</li>{/each}
        </ul>
      </section>
    {:else}
      <div class="dash-metrics" aria-label="今日任务摘要">
        {#each metrics as metric (metric.tone)}
          <button type="button" data-dash-tone={metric.tone} onclick={() => open('tasks', metric.target)}>
            <span class="dash-metric-icon"><metric.icon size={22} aria-hidden="true" /></span>
            <span class="dash-metric-copy"><strong>{metric.count}</strong><span>{metric.label}</span></span>
            <span class="dash-metric-art"><metric.art size={68} strokeWidth={1.5} aria-hidden="true" /></span>
          </button>
        {/each}
      </div>

      <div class="dash-main-grid">
        <section class="dash-card dash-tasks" aria-labelledby="dash-tasks-title">
          <header><h2 id="dash-tasks-title"><List size={25} aria-hidden="true" />今日待办</h2><button type="button" onclick={() => open('tasks', { pending: true })}>查看全部 <ArrowRight size={15} aria-hidden="true" /></button></header>
          <div class="dash-filters" role="group" aria-label="今日待办筛选">
            {#each filters as item (item.id)}
              <button id={'dash-filter-' + item.id} type="button" aria-pressed={filter === item.id} onclick={() => filter = item.id}>
                {item.label} ({item.id === 'all' ? pending.length : item.id === 'urgent' ? urgent.length : pending.length - urgent.length})
              </button>
            {/each}
          </div>
          <ul class="dash-rows">
            {#each visible as task (task.id)}
              {@const priority = taskPriority(task)}
              <li data-dash-tone={priority === 'first' ? 'red' : priority === 'urgent' ? 'orange' : 'blue'}>
                <label class="dash-check"><input type="checkbox" aria-label={'完成 ' + task.title} onchange={() => complete(task)} /></label>
                <span class="dash-rank">{priority === 'first' ? '紧急' : priority === 'urgent' ? '中' : '普通'}</span>
                <button class="dash-task-title" type="button" onclick={({ currentTarget }) => editTask(task, currentTarget)}>{task.title}</button>
                <span class="dash-deadline" class:due-today={task.dueDate === today}><CalendarDays size={17} aria-hidden="true" />
                  {#if task.dueDate}<time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate}>{deadlineLabel(task.dueDate, task.dueTime, today)}</time>
                  {:else}<span>未设日期</span>{/if}
                </span>
                <span class="dash-task-status" class:in-progress={task.status === '进行中'}>{task.status === '待办' ? '待处理' : task.status}</span>
                <button class="dash-task-more" type="button" aria-label={'编辑 ' + task.title} onclick={({ currentTarget }) => editTask(task, currentTarget)}><Ellipsis size={19} aria-hidden="true" /></button>
              </li>
            {:else}<li class="dash-empty">暂无符合条件的待办</li>{/each}
          </ul>
        </section>

        <section class="dash-card dash-projects" aria-labelledby="dash-projects-title">
          <header><h2 id="dash-projects-title"><BarChart3 size={25} aria-hidden="true" />项目进度</h2><button type="button" onclick={() => open('projects')}>查看详情 <ArrowRight size={15} aria-hidden="true" /></button></header>
          <ul>
            {#each data.projects.slice(0, 3) as project, index (project.id)}
              {@const progress = projectProgress(data.tasks, project.id)}
              {@const style = projectStyles[index]}
              <li data-dash-tone={style.tone}>
                <span class="dash-project-icon"><style.icon size={29} aria-hidden="true" /></span>
                <div><strong>{project.name}</strong><progress value={progress.percent} max="100" aria-label={project.name}></progress></div>
                <strong class="dash-project-percent">{progress.percent}%</strong>
              </li>
            {:else}<li class="dash-empty">暂无项目</li>{/each}
          </ul>
        </section>
      </div>

      <div class="dash-bottom-grid">
        <DashboardCharts tasks={data.tasks} {today} details={() => open('tasks')} />
        <section class="dash-card dash-quick" aria-labelledby="dash-quick-title">
          <header><h2 id="dash-quick-title"><LayoutGrid size={23} aria-hidden="true" />快捷入口</h2></header>
          <div>
            <button type="button" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={26} aria-hidden="true" />新建任务</button>
            <button type="button" onclick={() => open('schedule')}><CalendarDays size={25} aria-hidden="true" />日程安排</button>
            <button type="button" onclick={() => open('projects')}><BarChart3 size={25} aria-hidden="true" />项目看板</button>
            <button type="button" onclick={() => open('settings')}><Settings size={25} aria-hidden="true" />系统设置</button>
          </div>
        </section>
      </div>
    {/if}
  </div>
  <footer class="dash-footer"><p><Lightbulb size={23} aria-hidden="true" />小贴士：合理规划任务优先级，及时跟进重要事项，让工作更高效。</p><button type="button" onclick={refresh}><RefreshCw size={17} aria-hidden="true" />刷新数据</button></footer>
</section>
