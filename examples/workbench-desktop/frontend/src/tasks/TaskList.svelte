<script lang="ts">
  import { tick, type Snippet } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import CirclePlay from '@lucide/svelte/icons/circle-play';
  import Coffee from '@lucide/svelte/icons/coffee';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import List from '@lucide/svelte/icons/list';
  import Pencil from '@lucide/svelte/icons/pencil';
  import Plus from '@lucide/svelte/icons/plus';
  import Users from '@lucide/svelte/icons/users';
  import Zap from '@lucide/svelte/icons/zap';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import { Button } from '$lib/components/ui/button/index.js';
  import NativeSelect from '$lib/components/ui/NativeSelect.svelte';
  import TaskToolbar from './TaskToolbar.svelte';
  import TaskAvatar from '../lib/components/TaskAvatar.svelte';
  import { statuses, type Project, type Status, type Task } from '../model.js';
  import { deadlineLabel, taskDates, taskPriority, matchesTaskScope, type TaskScope } from './task-list.js';
  import { isDue } from './task-reminders.js';
  import { language, statusLabel, tagLabel, t, type LocalizedMessage } from '../locale.js';

  type Filter = Status | 'pending' | '';
  type DueFilter = '' | 'today' | 'week' | 'month';
  const priorities = $derived([
    { id: 'first', title: $t('重要 · 紧急', 'Important · Urgent'), rank: $t('高', 'High'), icon: Zap },
    { id: 'plan', title: $t('重要 · 不紧急', 'Important · Not urgent'), rank: $t('高', 'High'), icon: CalendarDays },
    { id: 'urgent', title: $t('不重要 · 紧急', 'Not important · Urgent'), rank: $t('中', 'Medium'), icon: Users },
    { id: 'later', title: $t('不重要 · 不紧急', 'Not important · Not urgent'), rank: $t('低', 'Low'), icon: Coffee },
  ] as const);
  type Priority = typeof priorities[number]['id'];
  const statusFilters = $derived([
    { value: '', title: $t('全部', 'All'), icon: CircleCheck },
    { value: 'todo', title: $t('未开始', 'To do'), icon: CircleCheck },
    { value: 'in_progress', title: $t('进行中', 'In progress'), icon: CirclePlay },
    { value: 'completed', title: $t('已完成', 'Completed'), icon: CircleCheck },
  ] as const);
  const periods = $derived([
    { value: '', title: $t('全部', 'All') }, { value: 'today', title: $t('今天', 'Today') },
    { value: 'week', title: $t('本周', 'This week') }, { value: 'month', title: $t('本月', 'This month') },
  ] as const);

  let { tasks, projects, today, now, reminderBell, owner, filter = $bindable(), scope = $bindable(''), project = $bindable(''), heading = $bindable(), createTask, editTask, setStatus, batchStatus }: {
    tasks: Task[];
    projects: Project[];
    today: string;
    owner: string;
    filter: Filter;
    scope?: TaskScope;
    project?: string;
    heading?: HTMLHeadingElement;
    createTask: (trigger: HTMLButtonElement, defaults?: Pick<Task, 'priority' | 'urgent'>) => void;
    editTask: (task: Task, trigger: HTMLButtonElement) => void;
    setStatus: (id: string, status: Status) => void;
    batchStatus?: (ids: string[], status: Status) => Promise<void>;
    now: number;
    reminderBell: Snippet;
  } = $props();

  let query = $state('');
  let priority = $state<Priority | ''>('');
  let due = $state<DueFilter>('');
  let tag = $state('');
  let sort = $state('default');
  let bulkAction = $state('');
  let groupBy = $state('priority');
  let layout = $state<'rows' | 'cards'>('rows');
  let pageSize = $state(20);
  let page = $state(1);
  let notice = $state<LocalizedMessage>();
  let addPanel: HTMLElement;
  let addTrigger: HTMLButtonElement;
  let groupsPanel: HTMLElement;
  const filtersOpen = matchMedia('(min-width: 40rem)').matches;
  const checked = new SvelteSet<string>();
  const names = $derived(Object.fromEntries(projects.map(item => [item.id, item.name])));
  const tags = $derived([...new Set(tasks.flatMap(task => task.tags ?? []))]);
  const dates = $derived(taskDates(today));
  const matching = $derived.by(() => {
    const text = query.trim().toLowerCase();
    const found = tasks.filter(task =>
      matchesTaskScope(task, scope, today) &&
      (!priority || taskPriority(task) === priority) && matchesStatus(task, filter) && matchesDate(task, due) &&
      (!project || task.project === project) && (!tag || task.tags?.includes(tag)) &&
      (!text || [task.title, task.description, names[task.project], ...(task.tags ?? [])].some(value => value?.toLowerCase().includes(text))));
    if (sort === 'deadline') found.sort((a, b) => (a.dueDate || '\uffff').localeCompare(b.dueDate || '\uffff') || (a.dueTime ?? '').localeCompare(b.dueTime ?? ''));
    if (sort === 'name') found.sort((a, b) => a.title.localeCompare(b.title, $language));
    if (sort === 'newest') found.reverse();
    if (groupBy === 'priority') found.sort((a, b) => priorityIndex(a) - priorityIndex(b));
    if (groupBy === 'status') found.sort((a, b) => statuses.indexOf(a.status) - statuses.indexOf(b.status));
    return found;
  });
  const lastPage = $derived(Math.max(1, Math.ceil(matching.length / pageSize)));
  const currentPage = $derived(Math.min(page, lastPage));
  const pageTasks = $derived(matching.slice((currentPage - 1) * pageSize, currentPage * pageSize));
  const groups = $derived.by(() => {
    if (groupBy === 'none') return [{ id: 'all', title: $t('全部任务', 'All tasks'), icon: List, tasks: pageTasks }];
    if (groupBy === 'status') return statuses.map(status => ({ id: status, title: statusLabel($t, status), icon: CircleCheck, tasks: pageTasks.filter(task => task.status === status) }));
    return priorities.map(group => ({ ...group, tasks: pageTasks.filter(task => taskPriority(task) === group.id) }));
  });
  const pageChecked = $derived(pageTasks.filter(task => checked.has(task.id)).length);

  function priorityIndex(task: Task) { return priorities.findIndex(group => group.id === taskPriority(task)); }

  function matchesStatus(task: Task, value: Filter) {
    return value === 'pending' ? task.status !== 'completed' : !value || task.status === value;
  }

  function matchesDate(task: Task, value: DueFilter) {
    if (!value) return true;
    if (!task.dueDate) return false;
    if (value === 'today') return task.dueDate === today;
    if (value === 'week') return task.dueDate >= dates.monday && task.dueDate <= dates.sunday;
    return task.dueDate.startsWith(dates.month + '-');
  }

  function filtersChanged() {
    page = 1;
    checked.clear();
    notice = undefined;
  }

  function resetFilters() {
    filter = priority = due = project = tag = query = scope = '';
    filtersChanged();
  }

  function goToPage(next: number) {
    page = next;
    groupsPanel.scrollTop = 0;
  }

  export async function reveal(id: string) {
    const target = tasks.find(task => task.id === id);
    if (!target) return;
    if (!matching.includes(target)) resetFilters();
    await tick();
    const index = matching.indexOf(target);
    if (index < 0) return;
    page = Math.floor(index / pageSize) + 1;
    await tick();
    document.getElementById(`pw-item-${id}`)?.focus();
  }

  function selectPage(value: boolean) {
    for (const task of pageTasks) {
      if (value) checked.add(task.id);
      else checked.delete(task.id);
    }
  }

  async function bulkStatus({ currentTarget }: Event & { currentTarget: HTMLSelectElement }) {
    const status = statuses.find(item => item === currentTarget.value);
    if (!status) return;
    const ids = [...checked];
    checked.clear();
    try {
      if (batchStatus) await batchStatus(ids, status); else for (const id of ids) setStatus(id, status);
      notice = choose => choose(`已将 ${ids.length} 项任务设为${statusLabel(choose, status)}`, `Set ${ids.length} ${ids.length === 1 ? 'task' : 'tasks'} to ${statusLabel(choose, status)}`);
    } catch { notice = choose => choose('批量更新失败，任务保持不变。', 'Batch update failed. Tasks were not changed.'); }
    bulkAction = '';
    document.getElementById('pw-task-select-page')?.focus();
  }

  async function startTask(task: Task) {
    setStatus(task.id, 'in_progress');
    await tick();
    if (document.activeElement === document.body) (document.getElementById(`pw-item-${task.id}`) ?? heading)?.focus();
  }

  async function setRowStatus(task: Task, status: Status, menu: HTMLElement) {
    menu.hidePopover();
    setStatus(task.id, status);
    await tick();
    (document.getElementById(`pw-item-${task.id}`) ?? heading)?.focus();
  }
</script>

{#snippet row(task: Task)}
  {@const rank = priorities[priorityIndex(task)]}
  <li id={'pw-item-' + task.id} class="tl-row" data-tone={rank.id} tabindex="-1">
    <label class="tl-row-select">
      <input type="checkbox" checked={checked.has(task.id)} aria-label={$t('选择 ', 'Select ') + task.title} onchange={({ currentTarget }) => {
        if (currentTarget.checked) checked.add(task.id); else checked.delete(task.id);
      }} />
    </label>
    <span class="tl-rank" title={rank.title}>{rank.rank}</span>
    <button type="button" class="tl-title" onclick={({ currentTarget }) => editTask(task, currentTarget)}>{task.title}</button>
    <span class="tl-date" class:today={task.dueDate === today}>
      <CalendarDays size={19} aria-hidden="true" />
      {#if task.dueDate}<time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate}>{deadlineLabel(task.dueDate, task.dueTime, today, $language)}</time>{#if isDue(task, now)}<small class="pw-due-label">{$t('已到时间', 'Due now')}</small>{/if}
      {:else}<span>{$t('未设日期', 'No date')}</span>{/if}
    </span>
    <span class="tl-owner" title={owner} aria-label={owner} role="img"><TaskAvatar /></span>
    <span class="tl-tag" class:empty={!task.tags?.length && !names[task.project]}>{task.tags?.[0] ? tagLabel($t, task.tags[0]) : names[task.project]}</span>
    <div class="tl-row-actions">
      {#if rank.id === 'first'}
        {#if task.status === 'todo'}<button class="tl-row-quick" type="button" aria-label={$t('开始 ', 'Start ') + task.title} onclick={() => startTask(task)}><CirclePlay size={19} aria-hidden="true" /></button>{/if}
        <button class="tl-row-quick" type="button" aria-label={$t('编辑 ', 'Edit ') + task.title} onclick={({ currentTarget }) => editTask(task, currentTarget)}><Pencil size={19} aria-hidden="true" /></button>
      {/if}
      <button type="button" aria-label={$t(`更多操作 ${task.title}`, `More actions for ${task.title}`)} popovertarget={'tl-actions-' + task.id}><Ellipsis size={20} aria-hidden="true" /></button>
      <div id={'tl-actions-' + task.id} class="tl-popover tl-row-menu" popover>
        <button type="button" onclick={({ currentTarget }) => {
          currentTarget.parentElement?.hidePopover();
          const trigger = document.querySelector<HTMLButtonElement>(`[popovertarget="tl-actions-${CSS.escape(task.id)}"]`);
          if (trigger) editTask(task, trigger);
        }}>{$t('编辑任务', 'Edit task')}</button>
        {#each statuses.filter(status => status !== task.status) as status (status)}
          <button type="button" onclick={({ currentTarget }) => { if (currentTarget.parentElement) void setRowStatus(task, status, currentTarget.parentElement); }}>{$t(`设为${statusLabel($t, status)}`, `Set to ${statusLabel($t, status)}`)}</button>
        {/each}
      </div>
    </div>
  </li>
{/snippet}

<section class="ws-panel tl-panel" aria-labelledby="tl-heading">
  <header class="ws-heading">
    <div><h1 id="tl-heading" bind:this={heading} tabindex="-1">{$t('任务清单', 'Task list')}</h1><p>{$t('管理所有任务，按优先级高效处理', 'Manage and prioritize all your tasks')}</p></div>
    <div class="ws-heading-actions">
      <TaskToolbar {reminderBell} bind:query searchChanged={filtersChanged} />
    </div>
  </header>

  <div class="tl-page-actions">
    <div class="tl-add-actions">
      <button type="button" class="tl-add" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={20} aria-hidden="true" />{$t('添加任务', 'Add task')}</button>
      <button type="button" class="tl-add-more" bind:this={addTrigger} aria-label={$t('按优先级添加任务', 'Add task by priority')} popovertarget="tl-add-menu"><ChevronDown size={18} aria-hidden="true" /></button>
      <div id="tl-add-menu" class="tl-popover" popover bind:this={addPanel}>
        {#each priorities as item (item.id)}
          <button type="button" onclick={() => { addPanel.hidePopover(); createTask(addTrigger, { priority: item.id === 'first' || item.id === 'plan' ? 'high' : 'normal', urgent: item.id === 'first' || item.id === 'urgent' }); }}>{item.title}</button>
        {/each}
      </div>
    </div>
  </div>

  <div class="tl-body">
    <details class="tl-filters" open={filtersOpen}>
      <summary>{$t('筛选与分类', 'Filter and group')} <ChevronDown size={16} aria-hidden="true" /></summary>
      <div class="tl-filter-content">
        <fieldset><legend>{$t('优先级', 'Priority')}</legend>
          {#each priorities as item (item.id)}
            <button type="button" data-tone={item.id} aria-pressed={priority === item.id} onclick={() => { priority = priority === item.id ? '' : item.id; filtersChanged(); }}>
              <i class="tl-dot" aria-hidden="true"></i><span>{item.title}</span><span>{tasks.filter(task => taskPriority(task) === item.id).length}</span>
            </button>
          {/each}
        </fieldset>
        <fieldset><legend>{$t('状态', 'Status')}</legend>
          {#each statusFilters as item (item.value)}
            <button type="button" aria-pressed={filter === item.value} onclick={() => { filter = item.value; filtersChanged(); }}>
              <item.icon size={17} aria-hidden="true" /><span>{item.title}</span><span>{tasks.filter(task => matchesStatus(task, item.value)).length}</span>
            </button>
          {/each}
          {#if filter === 'pending' || filter === 'in_review'}
            <button type="button" aria-pressed="true" onclick={() => { filter = ''; filtersChanged(); }}><CircleCheck size={17} aria-hidden="true" /><span>{filter === 'pending' ? $t('待处理', 'Pending') : statusLabel($t, filter)}</span><span>{tasks.filter(task => matchesStatus(task, filter)).length}</span></button>
          {/if}
        </fieldset>
        <fieldset><legend>{$t('截止时间', 'Deadline')}</legend>
          {#each periods as item (item.value)}
            <button type="button" aria-pressed={due === item.value} onclick={() => { due = item.value; filtersChanged(); }}>
              <CalendarDays size={17} aria-hidden="true" /><span>{item.title}</span><span>{item.value ? tasks.filter(task => matchesDate(task, item.value)).length : ''}</span>
            </button>
          {/each}
        </fieldset>
        <details class="tl-more"><summary>{$t('更多筛选', 'More filters')} <ChevronDown size={15} aria-hidden="true" /></summary>
          <label>{$t('任务状态', 'Task status')}<NativeSelect bind:value={filter} onchange={filtersChanged}><option value="">{$t('全部状态', 'All statuses')}</option><option value="pending">{$t('待处理', 'Pending')}</option>{#each statuses as item (item)}<option value={item}>{statusLabel($t, item)}</option>{/each}</NativeSelect></label>
          <label>{$t('关联项目', 'Project')}<NativeSelect bind:value={project} onchange={filtersChanged}><option value="">{$t('全部项目', 'All projects')}</option>{#each projects as item (item.id)}<option value={item.id}>{item.name}</option>{/each}</NativeSelect></label>
          <label>{$t('标签', 'Tag')}<NativeSelect bind:value={tag} onchange={filtersChanged}><option value="">{$t('全部标签', 'All tags')}</option>{#each tags as item (item)}<option value={item}>{tagLabel($t, item)}</option>{/each}</NativeSelect></label>
          <button type="button" onclick={resetFilters}>{$t('清除筛选', 'Clear filters')}</button>
        </details>
      </div>
    </details>

    <section class="tl-workspace" aria-label={$t('任务列表', 'Tasks')}>
      <div class="tl-tools">
        {#if scope}
          <button class="tl-scope" type="button" onclick={() => { scope = ''; filtersChanged(); }} aria-label={$t('清除工作台筛选', 'Clear workbench filter')}>{scope === 'due' ? $t('今日到期', 'Due today') : scope === 'urgent' ? $t('紧急待办', 'Urgent tasks') : $t('今日完成', 'Completed today')} ×</button>
        {/if}
        {#if project}<button class="tl-scope" type="button" onclick={() => { project = ''; filtersChanged(); }} aria-label={$t('清除项目筛选', 'Clear project filter')}>{names[project] ?? $t('未知项目', 'Unknown project')} ×</button>{/if}
        <label><input id="pw-task-select-page" type="checkbox" checked={pageTasks.length > 0 && pageChecked === pageTasks.length} indeterminate={pageChecked > 0 && pageChecked < pageTasks.length} disabled={!pageTasks.length} onchange={({ currentTarget }) => selectPage(currentTarget.checked)} />{$t('全选', 'Select all')}</label>
        <NativeSelect aria-label={$t('批量操作', 'Bulk actions')} bind:value={bulkAction} disabled={!checked.size} onchange={bulkStatus}><option value="">{$t('批量操作', 'Bulk actions')}</option>{#each statuses as item (item)}<option value={item}>{$t(`设为${statusLabel($t, item)}`, `Set to ${statusLabel($t, item)}`)}</option>{/each}</NativeSelect>
        <NativeSelect aria-label={$t('排序', 'Sort')} bind:value={sort} onchange={() => page = 1}><option value="default">{$t('排序', 'Sort')}</option><option value="deadline">{$t('截止时间', 'Deadline')}</option><option value="name">{$t('任务名称', 'Task name')}</option><option value="newest">{$t('最近添加', 'Newest first')}</option></NativeSelect>
        <NativeSelect aria-label={$t('分组', 'Group')} bind:value={groupBy} onchange={() => page = 1}><option value="priority">{$t('按优先级', 'By priority')}</option><option value="status">{$t('按状态', 'By status')}</option><option value="none">{$t('不分组', 'No grouping')}</option></NativeSelect>
        <div class="tl-layout ws-segmented" role="group" aria-label={$t('显示方式', 'Display layout')}>
          <button type="button" aria-pressed={layout === 'rows'} onclick={() => layout = 'rows'}><List size={19} aria-hidden="true" />{$t('列表', 'List')}</button>
          <button type="button" aria-pressed={layout === 'cards'} onclick={() => layout = 'cards'}><LayoutGrid size={17} aria-hidden="true" />{$t('卡片', 'Cards')}</button>
        </div>
      </div>
      <div class="tl-groups" class:cards={layout === 'cards'} bind:this={groupsPanel}>
        {#each groups.filter(group => group.tasks.length) as group (group.id)}
          <section class="tl-group" data-tone={group.id} aria-labelledby={'tl-group-' + group.id}>
            <header><group.icon size={25} aria-hidden="true" /><h2 id={'tl-group-' + group.id}>{group.title}</h2><span>{$t(`（${group.tasks.length} 项）`, `(${group.tasks.length})`)}</span></header>
            <ul>{#each group.tasks as task (task.id)}{@render row(task)}{/each}</ul>
          </section>
        {:else}
          <div class="ws-empty"><List aria-hidden="true" /><p>{$t('没有符合条件的任务', 'No matching tasks')}</p><Button variant="link" onclick={resetFilters}>{$t('清除筛选', 'Clear filters')}</Button></div>
        {/each}
      </div>
      <footer class="tl-pagination">
        <span aria-live="polite">{notice?.($t) ?? $t(`已选择 ${checked.size} 项任务`, `${checked.size} tasks selected`)}</span>
        <div><span>{$t(`共 ${matching.length} 项`, `${matching.length} total`)}</span>
          <button type="button" aria-label={$t('上一页', 'Previous page')} disabled={currentPage <= 1} onclick={() => goToPage(currentPage - 1)}><ChevronLeft size={17} aria-hidden="true" /></button>
          <span class="tl-page" aria-current="page">{currentPage}</span>
          <button type="button" aria-label={$t('下一页', 'Next page')} disabled={currentPage >= lastPage} onclick={() => goToPage(currentPage + 1)}><ChevronRight size={17} aria-hidden="true" /></button>
          <NativeSelect aria-label={$t('每页任务数', 'Tasks per page')} bind:value={pageSize} onchange={() => goToPage(1)}>{#each [20, 50, 100] as size (size)}<option value={size}>{size} / {$t('页', 'page')}</option>{/each}</NativeSelect>
        </div>
      </footer>
    </section>
  </div>
</section>
