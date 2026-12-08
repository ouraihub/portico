<script lang="ts">
  import { tick } from 'svelte';
  import { SvelteSet } from 'svelte/reactivity';
  import Bell from '@lucide/svelte/icons/bell';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import CircleCheck from '@lucide/svelte/icons/circle-check';
  import CirclePlay from '@lucide/svelte/icons/circle-play';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import Coffee from '@lucide/svelte/icons/coffee';
  import Ellipsis from '@lucide/svelte/icons/ellipsis';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import List from '@lucide/svelte/icons/list';
  import Pencil from '@lucide/svelte/icons/pencil';
  import Plus from '@lucide/svelte/icons/plus';
  import Search from '@lucide/svelte/icons/search';
  import Users from '@lucide/svelte/icons/users';
  import Zap from '@lucide/svelte/icons/zap';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import ChevronLeft from '@lucide/svelte/icons/chevron-left';
  import ChevronRight from '@lucide/svelte/icons/chevron-right';
  import AppearanceControls from './AppearanceControls.svelte';
  import TaskAvatar from './TaskAvatar.svelte';
  import { statuses, type Project, type Status, type Task } from './model.js';
  import { deadlineLabel, taskDates, taskPriority } from './task-list.js';

  type Filter = Status | 'pending' | '';
  type DueFilter = '' | 'today' | 'week' | 'month';
  const priorities = [
    { id: 'first', title: '重要 · 紧急', rank: '高', icon: Zap },
    { id: 'plan', title: '重要 · 不紧急', rank: '高', icon: CalendarDays },
    { id: 'urgent', title: '不重要 · 紧急', rank: '中', icon: Users },
    { id: 'later', title: '不重要 · 不紧急', rank: '低', icon: Coffee },
  ] as const;
  type Priority = typeof priorities[number]['id'];
  const statusFilters = [
    { value: '', title: '全部', icon: CircleCheck },
    { value: '待办', title: '未开始', icon: CircleCheck },
    { value: '进行中', title: '进行中', icon: CirclePlay },
    { value: '已完成', title: '已完成', icon: CircleCheck },
  ] as const;
  const periods = [
    { value: '', title: '全部' }, { value: 'today', title: '今天' },
    { value: 'week', title: '本周' }, { value: 'month', title: '本月' },
  ] as const;

  let { tasks, projects, today, owner, filter = $bindable(), mine, heading = $bindable(), createTask, editTask, setStatus }: {
    tasks: Task[];
    projects: Project[];
    today: string;
    owner: string;
    filter: Filter;
    mine: boolean;
    heading?: HTMLHeadingElement;
    createTask: (trigger: HTMLButtonElement, defaults?: Pick<Task, 'priority' | 'urgent'>) => void;
    editTask: (task: Task, trigger: HTMLButtonElement) => void;
    setStatus: (id: string, status: Status) => void;
  } = $props();

  let query = $state('');
  let priority = $state<Priority | ''>('');
  let due = $state<DueFilter>('');
  let project = $state('');
  let tag = $state('');
  let sort = $state('default');
  let groupBy = $state('priority');
  let layout = $state<'rows' | 'cards'>('rows');
  let pageSize = $state(20);
  let page = $state(1);
  let notice = $state('');
  let reminderPanel: HTMLElement;
  let addPanel: HTMLElement;
  let addTrigger: HTMLButtonElement;
  let groupsPanel: HTMLElement;
  const filtersOpen = matchMedia('(min-width: 40rem)').matches;
  const checked = new SvelteSet<string>();
  const names = $derived(Object.fromEntries(projects.map(item => [item.id, item.name])));
  const tags = $derived([...new Set(tasks.flatMap(task => task.tags ?? []))]);
  const dates = $derived(taskDates(today));
  const reminders = $derived(tasks.filter(task => task.status !== '已完成' && task.dueDate && task.dueDate <= today));
  const matching = $derived.by(() => {
    const text = query.trim().toLowerCase();
    const found = tasks.filter(task =>
      (!priority || taskPriority(task) === priority) && matchesStatus(task, filter) && matchesDate(task, due) &&
      (!project || task.project === project) && (!tag || task.tags?.includes(tag)) &&
      (!text || [task.title, task.description, names[task.project], ...(task.tags ?? [])].some(value => value?.toLowerCase().includes(text))));
    if (sort === 'deadline') found.sort((a, b) => (a.dueDate || '\uffff').localeCompare(b.dueDate || '\uffff') || (a.dueTime ?? '').localeCompare(b.dueTime ?? ''));
    if (sort === 'name') found.sort((a, b) => a.title.localeCompare(b.title, 'zh-CN'));
    if (sort === 'newest') found.reverse();
    if (groupBy === 'priority') found.sort((a, b) => priorityIndex(a) - priorityIndex(b));
    if (groupBy === 'status') found.sort((a, b) => statuses.indexOf(a.status) - statuses.indexOf(b.status));
    return found;
  });
  const lastPage = $derived(Math.max(1, Math.ceil(matching.length / pageSize)));
  const currentPage = $derived(Math.min(page, lastPage));
  const pageTasks = $derived(matching.slice((currentPage - 1) * pageSize, currentPage * pageSize));
  const groups = $derived.by(() => {
    if (groupBy === 'none') return [{ id: 'all', title: '全部任务', icon: List, tasks: pageTasks }];
    if (groupBy === 'status') return statuses.map(status => ({ id: status, title: status, icon: CircleCheck, tasks: pageTasks.filter(task => task.status === status) }));
    return priorities.map(group => ({ ...group, tasks: pageTasks.filter(task => taskPriority(task) === group.id) }));
  });
  const pageChecked = $derived(pageTasks.filter(task => checked.has(task.id)).length);

  function priorityIndex(task: Task) { return priorities.findIndex(group => group.id === taskPriority(task)); }

  function matchesStatus(task: Task, value: Filter) {
    return value === 'pending' ? task.status !== '已完成' : !value || task.status === value;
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
    notice = '';
  }

  function resetFilters() {
    filter = priority = due = project = tag = query = '';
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

  function bulkStatus(event: Event & { currentTarget: HTMLSelectElement }) {
    const status = statuses.find(item => item === event.currentTarget.value);
    if (!status) return;
    const ids = [...checked];
    checked.clear();
    for (const id of ids) setStatus(id, status);
    notice = `已将 ${ids.length} 项任务设为${status}`;
    event.currentTarget.value = '';
    document.getElementById('pw-task-select-page')?.focus();
  }

  async function startTask(task: Task) {
    setStatus(task.id, '进行中');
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
    <input type="checkbox" checked={checked.has(task.id)} aria-label={'选择 ' + task.title} onchange={({ currentTarget }) => {
      if (currentTarget.checked) checked.add(task.id); else checked.delete(task.id);
    }} />
    <span class="tl-rank" title={rank.title}>{rank.rank}</span>
    <button type="button" class="tl-title" onclick={({ currentTarget }) => editTask(task, currentTarget)}>{task.title}</button>
    <span class="tl-date" class:today={task.dueDate === today}>
      <CalendarDays size={19} aria-hidden="true" />
      {#if task.dueDate}<time datetime={task.dueTime ? `${task.dueDate}T${task.dueTime}` : task.dueDate}>{deadlineLabel(task.dueDate, task.dueTime, today)}</time>
      {:else}<span>未设日期</span>{/if}
    </span>
    <span class="tl-owner" title={owner} aria-label={owner} role="img"><TaskAvatar /></span>
    <span class="tl-tag" class:empty={!task.tags?.length && !names[task.project]}>{task.tags?.[0] ?? names[task.project]}</span>
    <div class="tl-row-actions">
      {#if rank.id === 'first'}
        {#if task.status === '待办'}<button type="button" aria-label={'开始 ' + task.title} onclick={() => startTask(task)}><CirclePlay size={19} aria-hidden="true" /></button>{/if}
        <button type="button" aria-label={'编辑 ' + task.title} onclick={({ currentTarget }) => editTask(task, currentTarget)}><Pencil size={19} aria-hidden="true" /></button>
      {/if}
      <button type="button" aria-label={'更多操作 ' + task.title} popovertarget={'tl-actions-' + task.id}><Ellipsis size={20} aria-hidden="true" /></button>
      <div id={'tl-actions-' + task.id} class="tl-popover tl-row-menu" popover>
        <button type="button" onclick={({ currentTarget }) => {
          currentTarget.parentElement?.hidePopover();
          const trigger = document.querySelector<HTMLButtonElement>(`[popovertarget="tl-actions-${CSS.escape(task.id)}"]`);
          if (trigger) editTask(task, trigger);
        }}>编辑任务</button>
        {#each statuses.filter(status => status !== task.status) as status (status)}
          <button type="button" onclick={({ currentTarget }) => { if (currentTarget.parentElement) void setRowStatus(task, status, currentTarget.parentElement); }}>设为{status}</button>
        {/each}
      </div>
    </div>
  </li>
{/snippet}

<section class="tl-panel" aria-labelledby="tl-heading">
  <header class="tl-top">
    <nav aria-label="任务视图">
      <a href="#board?view=status"><ClipboardCheck size={23} aria-hidden="true" />任务看板</a>
      <a href="#board"><LayoutGrid size={23} aria-hidden="true" />重要·紧急矩阵</a>
      <a href="#tasks" aria-current="page"><List size={23} aria-hidden="true" />任务清单</a>
      <a href="#schedule"><CalendarDays size={23} aria-hidden="true" />日历视图</a>
    </nav>
    <div class="tl-top-actions">
      <label class="tl-search"><Search size={21} aria-hidden="true" /><input type="search" aria-label="搜索任务" placeholder="搜索任务…" bind:value={query} oninput={filtersChanged} /></label>
      <button type="button" class="tl-bell" aria-label={`截止提醒 ${reminders.length} 项`} popovertarget="tl-reminders"><Bell size={24} aria-hidden="true" />{#if reminders.length}<sup>{reminders.length}</sup>{/if}</button>
      <div id="tl-reminders" popover class="tl-popover" bind:this={reminderPanel}>
        <h2>截止提醒</h2>
        {#each reminders as task (task.id)}
          <button type="button" onclick={() => { reminderPanel?.hidePopover(); void reveal(task.id); }}>{task.title}</button>
        {:else}<p>暂无到期任务</p>{/each}
      </div>
      <button type="button" class="tl-profile" aria-label="外观设置" popovertarget="tl-appearance"><TaskAvatar /></button>
      <div id="tl-appearance" popover class="tl-popover"><AppearanceControls /></div>
    </div>
  </header>

  <div class="tl-heading">
    <div><h1 id="tl-heading" bind:this={heading} tabindex="-1">{mine ? '我的任务' : '任务清单'}</h1><p>管理所有任务，按优先级高效处理</p></div>
    <div class="tl-add-actions">
      <button type="button" class="tl-add" onclick={({ currentTarget }) => createTask(currentTarget)}><Plus size={20} aria-hidden="true" />添加任务</button>
      <button type="button" class="tl-add-more" bind:this={addTrigger} aria-label="按优先级添加任务" popovertarget="tl-add-menu"><ChevronDown size={18} aria-hidden="true" /></button>
      <div id="tl-add-menu" class="tl-popover" popover bind:this={addPanel}>
        {#each priorities as item (item.id)}
          <button type="button" onclick={() => { addPanel.hidePopover(); createTask(addTrigger, { priority: item.rank === '高' ? '高' : '普通', urgent: item.id === 'first' || item.id === 'urgent' }); }}>{item.title}</button>
        {/each}
      </div>
    </div>
  </div>

  <div class="tl-body">
    <details class="tl-filters" open={filtersOpen}>
      <summary>筛选与分类 <ChevronDown size={16} aria-hidden="true" /></summary>
      <div class="tl-filter-content">
        <fieldset><legend>优先级</legend>
          {#each priorities as item (item.id)}
            <button type="button" data-tone={item.id} aria-pressed={priority === item.id} onclick={() => { priority = priority === item.id ? '' : item.id; filtersChanged(); }}>
              <i class="tl-dot" aria-hidden="true"></i><span>{item.title}</span><span>{tasks.filter(task => taskPriority(task) === item.id).length}</span>
            </button>
          {/each}
        </fieldset>
        <fieldset><legend>状态</legend>
          {#each statusFilters as item (item.value)}
            <button type="button" aria-pressed={filter === item.value} onclick={() => { filter = item.value; filtersChanged(); }}>
              <item.icon size={17} aria-hidden="true" /><span>{item.title}</span><span>{tasks.filter(task => matchesStatus(task, item.value)).length}</span>
            </button>
          {/each}
          {#if filter === 'pending' || filter === '待验收'}
            <button type="button" aria-pressed="true" onclick={() => { filter = ''; filtersChanged(); }}><CircleCheck size={17} aria-hidden="true" /><span>{filter === 'pending' ? '待处理' : filter}</span><span>{tasks.filter(task => matchesStatus(task, filter)).length}</span></button>
          {/if}
        </fieldset>
        <fieldset><legend>截止时间</legend>
          {#each periods as item (item.value)}
            <button type="button" aria-pressed={due === item.value} onclick={() => { due = item.value; filtersChanged(); }}>
              <CalendarDays size={17} aria-hidden="true" /><span>{item.title}</span><span>{item.value ? tasks.filter(task => matchesDate(task, item.value)).length : ''}</span>
            </button>
          {/each}
        </fieldset>
        <details class="tl-more"><summary>更多筛选 <ChevronDown size={15} aria-hidden="true" /></summary>
          <label>任务状态<select bind:value={filter} onchange={filtersChanged}><option value="">全部状态</option><option value="pending">待处理</option>{#each statuses as item (item)}<option>{item}</option>{/each}</select></label>
          <label>关联项目<select bind:value={project} onchange={filtersChanged}><option value="">全部项目</option>{#each projects as item (item.id)}<option value={item.id}>{item.name}</option>{/each}</select></label>
          <label>标签<select bind:value={tag} onchange={filtersChanged}><option value="">全部标签</option>{#each tags as item (item)}<option>{item}</option>{/each}</select></label>
          <button type="button" onclick={resetFilters}>清除筛选</button>
        </details>
      </div>
    </details>

    <section class="tl-workspace" aria-label="任务列表">
      <div class="tl-tools">
        <label><input id="pw-task-select-page" type="checkbox" checked={pageTasks.length > 0 && pageChecked === pageTasks.length} indeterminate={pageChecked > 0 && pageChecked < pageTasks.length} disabled={!pageTasks.length} onchange={({ currentTarget }) => selectPage(currentTarget.checked)} />全选</label>
        <select aria-label="批量操作" disabled={!checked.size} onchange={bulkStatus}><option value="">批量操作</option>{#each statuses as item (item)}<option value={item}>设为{item}</option>{/each}</select>
        <select aria-label="排序" bind:value={sort} onchange={() => page = 1}><option value="default">排序</option><option value="deadline">截止时间</option><option value="name">任务名称</option><option value="newest">最近添加</option></select>
        <select aria-label="分组" bind:value={groupBy} onchange={() => page = 1}><option value="priority">分组</option><option value="status">按状态</option><option value="none">不分组</option></select>
        <div class="tl-layout" role="group" aria-label="显示方式">
          <button type="button" aria-pressed={layout === 'rows'} onclick={() => layout = 'rows'}><List size={19} aria-hidden="true" />列表</button>
          <button type="button" aria-pressed={layout === 'cards'} onclick={() => layout = 'cards'}><LayoutGrid size={17} aria-hidden="true" />卡片</button>
        </div>
      </div>
      <div class="tl-groups" class:cards={layout === 'cards'} bind:this={groupsPanel}>
        {#each groups.filter(group => group.tasks.length) as group (group.id)}
          <section class="tl-group" data-tone={group.id} aria-labelledby={'tl-group-' + group.id}>
            <header><group.icon size={25} aria-hidden="true" /><h2 id={'tl-group-' + group.id}>{group.title}</h2><span>（{group.tasks.length} 项）</span></header>
            <ul>{#each group.tasks as task (task.id)}{@render row(task)}{/each}</ul>
          </section>
        {:else}
          <div class="tl-empty"><List size={28} aria-hidden="true" /><p>没有符合条件的任务</p><button type="button" onclick={resetFilters}>清除筛选</button></div>
        {/each}
      </div>
      <footer class="tl-pagination">
        <span aria-live="polite">{notice || `已选择 ${checked.size} 项任务`}</span>
        <div><span>共 {matching.length} 项</span>
          <button type="button" aria-label="上一页" disabled={currentPage <= 1} onclick={() => goToPage(currentPage - 1)}><ChevronLeft size={17} aria-hidden="true" /></button>
          <span class="tl-page" aria-current="page">{currentPage}</span>
          <button type="button" aria-label="下一页" disabled={currentPage >= lastPage} onclick={() => goToPage(currentPage + 1)}><ChevronRight size={17} aria-hidden="true" /></button>
          <select aria-label="每页任务数" bind:value={pageSize} onchange={() => goToPage(1)}>{#each [20, 50, 100] as size (size)}<option value={size}>{size} / 页</option>{/each}</select>
        </div>
      </footer>
    </section>
  </div>
</section>
