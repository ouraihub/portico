<script lang="ts">
  import { tick } from 'svelte';
  import House from '@lucide/svelte/icons/house';
  import ListChecks from '@lucide/svelte/icons/list-checks';
  import Columns3 from '@lucide/svelte/icons/columns-3';
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left';
  import FolderOpen from '@lucide/svelte/icons/folder-open';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import RotateCcw from '@lucide/svelte/icons/rotate-ccw';
  import NotebookPen from '@lucide/svelte/icons/notebook-pen';
  import Users from '@lucide/svelte/icons/users';
  import Settings from '@lucide/svelte/icons/settings';
  import Search from '@lucide/svelte/icons/search';
  import Menu from '@lucide/svelte/icons/menu';
  import Plus from '@lucide/svelte/icons/plus';
  import { Button } from '$lib/components/ui/button/index.js';
  import AppearanceControls from './AppearanceControls.svelte';
  import Overview from './Overview.svelte';
  import Tasks from './Tasks.svelte';
  import { projectProgress, restoreData, storageKey, type Status } from './model.js';

  const panels = [
    { id: 'today', name: '今日工作台', icon: House },
    { id: 'tasks', name: '任务清单', icon: ListChecks },
    { id: 'board', name: '任务看板', icon: Columns3 },
    { id: 'projects', name: '项目看板', icon: PanelsTopLeft },
    { id: 'files', name: '资料档案', icon: FolderOpen },
    { id: 'schedule', name: '日程安排', icon: CalendarDays },
    { id: 'reviews', name: '复盘中心', icon: RotateCcw },
    { id: 'notes', name: '工作纪要', icon: NotebookPen },
    { id: 'people', name: '团队协同', icon: Users },
    { id: 'settings', name: '系统设置', icon: Settings },
  ] as const;
  type Panel = typeof panels[number]['id'];
  const labels = {
    tasks: '新建任务', projects: '新建项目', files: '登记资料', schedule: '添加日程',
    reviews: '发起复盘', notes: '新增纪要', people: '添加成员',
  } as const;
  type CreateKind = keyof typeof labels;
  type EntryPanel = Extract<CreateKind, 'files' | 'reviews' | 'notes' | 'people'>;
  const entryPanels = {
    files: { heading: '已登记资料', detail: '分类或来源', empty: '暂无资料。' },
    reviews: { heading: '复盘记录', detail: '结论与后续行动', empty: '暂无复盘记录。' },
    notes: { heading: '纪要记录', detail: '要点与待跟进事项', empty: '暂无纪要。' },
    people: { heading: '成员与分工', detail: '角色和职责', empty: '暂无成员。' },
  } satisfies Record<EntryPanel, { heading: string; detail: string; empty: string }>;
  function fromHash() {
    return panels.find(item => '#' + item.id === location.hash)?.id ?? 'today';
  }
  const date = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'full' }).format(new Date());
  let data = $state(restoreData());
  let selected = $state<Panel>(fromHash());
  let current = $derived(panels.find(panel => panel.id === selected)!);
  let createKind = $derived(selected === 'board' ? 'tasks' : selected in labels ? selected as CreateKind : null);
  let entryPanel = $derived(selected in entryPanels ? selected as EntryPanel : null);
  let heading: HTMLHeadingElement;
  let mobile = $state(false);
  let query = $state('');
  let search = $derived(query.trim().toLowerCase());
  let results = $derived(search ? [
    ...data.tasks.map(item => ({ panel: 'tasks' as const, id: item.id, label: item.title, detail: item.status })),
    ...data.projects.map(item => ({ panel: 'projects' as const, id: item.id, label: item.name, detail: item.detail })),
    ...data.schedule.map(item => ({ panel: 'schedule' as const, id: item.id, label: item.title, detail: item.time })),
    ...(['files', 'reviews', 'notes', 'people'] as const).flatMap(panel => data[panel].map(item => ({ panel, id: item.id, label: item.title, detail: item.detail }))),
  ].filter(item => (item.label + ' ' + item.detail).toLowerCase().includes(search)) : []);
  let dialog: HTMLDialogElement;
  let kind = $state<CreateKind>('tasks');
  let feedback = $state('');
  let persistence = $state(true);

  $effect(() => {
    try { localStorage.setItem(storageKey, JSON.stringify(data)); }
    catch { persistence = false; }
  });

  function syncPanel() {
    selected = fromHash();
    mobile = false;
    query = '';
    feedback = '';
  }

  async function open(panel: Panel, create = false, itemId?: string) {
    if (panel !== fromHash()) history.pushState(null, '', '#' + panel);
    syncPanel();
    await tick();
    const target = itemId ? document.getElementById(`pw-item-${itemId}`) : null;
    (target ?? heading).focus();
    if (create && createKind) await startCreate(createKind);
  }

  function follow(event: MouseEvent, panel: Panel) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    void open(panel);
  }

  async function startCreate(action: CreateKind) {
    kind = action;
    await tick();
    dialog.querySelector('form')?.reset();
    dialog.showModal();
  }

  function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const title = String(form.get('title') ?? '').trim();
    const detail = String(form.get('detail') ?? '').trim();
    if (!title) return;
    const id = crypto.randomUUID();
    if (kind === 'tasks') data.tasks.push({ id, title, project: String(form.get('project') ?? ''), status: '待办', priority: form.get('priority') === '高' ? '高' : '普通' });
    else if (kind === 'projects') data.projects.push({ id, name: title, detail });
    else if (kind === 'schedule') {
      data.schedule.push({ id, time: String(form.get('time')), title });
      data.schedule.sort((a, b) => a.time.localeCompare(b.time));
    } else data[kind].push({ id, title, detail });
    dialog.close();
    feedback = '已保存：' + title;
  }

  function update(id: string, status: Status) {
    const task = data.tasks.find(item => item.id === id);
    if (task) task.status = status;
  }
</script>

<svelte:window onpopstate={syncPanel} onhashchange={syncPanel} />

<div class="pw-shell" class:compact={data.compact}>
  <aside class="pw-sidebar">
    <a class="pw-brand" href="#today" onclick={(event) => follow(event, 'today')}><span><House size={19} aria-hidden="true" /></span>个人工作台</a>
    <button class="pw-menu" aria-label="工作台菜单" aria-expanded={mobile} aria-controls="pw-nav" onclick={() => mobile = !mobile}><Menu size={20} aria-hidden="true" /> 菜单</button>
    <nav id="pw-nav" class:expanded={mobile} aria-label="工作台菜单">
      {#each panels as panel (panel.id)}
        <a href={'#' + panel.id} aria-current={selected === panel.id ? 'location' : undefined} onclick={(event) => follow(event, panel.id)}>
          <panel.icon size={18} aria-hidden="true" /><span>{panel.name}</span>
        </a>
      {/each}
    </nav>
  </aside>

  <main class="pw-main">
    <header class="pw-top">
      <div class="pw-search"><Search size={17} aria-hidden="true" /><input type="search" aria-label="搜索工作台" placeholder="搜索任务、项目和资料" bind:value={query} /></div>
      <AppearanceControls />
    </header>
    <div class="pw-heading">
      <div><h1 tabindex="-1" bind:this={heading}>{search ? '搜索结果' : current.name}</h1>{#if selected === 'today' && !search}<p>{data.name} · {date} <span>· 示例数据</span></p>{/if}</div>
      {#if search}<Button variant="outline" onclick={() => query = ''}>返回当前面板</Button>{:else if createKind}<Button onclick={() => { if (createKind) void startCreate(createKind); }}><Plus size={16} aria-hidden="true" />{labels[createKind]}</Button>{/if}
    </div>
    {#if feedback}<p class="pw-feedback" role="status">{feedback}</p>{/if}
    {#if !persistence}<p role="status" class="pw-muted">浏览器存储不可用，刷新后会恢复演示数据。</p>{/if}

    {#if search}
      <section class="pw-card"><ul class="pw-records">
        {#each results as result (result.panel + result.id)}
          <li><button onclick={() => open(result.panel, false, result.id)}><strong>{result.label}</strong><small>{panels.find(panel => panel.id === result.panel)?.name} · {result.detail}</small></button></li>
        {:else}<li class="pw-empty">没有找到匹配项目。</li>{/each}
      </ul></section>
    {:else if selected === 'today'}
      <Overview {data} {open} />
    {:else if selected === 'tasks' || selected === 'board'}
      <Tasks tasks={data.tasks} projects={data.projects} board={selected === 'board'} {update} />
    {:else if selected === 'projects'}
      <div class="pw-projects">
        {#each data.projects as project (project.id)}
          {@const progress = projectProgress(data.tasks, project.id)}
          <section id={'pw-item-' + project.id} tabindex="-1" class="pw-card"><h2>{project.name}</h2><p class="pw-muted">{project.detail}</p><div class="pw-card-head"><span>{progress.complete} / {progress.total} 项任务</span><strong>{progress.percent}%</strong></div><progress value={progress.percent} max="100" aria-label={project.name}></progress></section>
        {/each}
      </div>
    {:else if selected === 'schedule'}
      <section class="pw-card"><h2>今日时间线</h2><ol class="pw-timeline">
        {#each data.schedule as item (item.id)}
          <li id={'pw-item-' + item.id} tabindex="-1"><time>{item.time}</time><span>{item.title}</span></li>
        {:else}<li>今天暂无安排。</li>{/each}
      </ol></section>
    {:else if entryPanel}
      <section class="pw-card"><h2>{entryPanels[entryPanel].heading}</h2><ul class="pw-records">
        {#each data[entryPanel] as item (item.id)}
          <li id={'pw-item-' + item.id} tabindex="-1"><strong>{item.title}</strong>{#if item.detail}<p>{item.detail}</p>{/if}</li>
        {:else}<li class="pw-empty">{entryPanels[entryPanel].empty}</li>{/each}
      </ul></section>
    {:else}
      <form class="pw-card pw-form" onsubmit={(event) => {
        event.preventDefault();
        const values = new FormData(event.currentTarget);
        data.name = String(values.get('displayName')).trim();
        data.compact = values.has('compact');
        feedback = '设置已保存';
      }}>
        <h2>显示偏好</h2>
        <label>显示名称<input name="displayName" value={data.name} required maxlength="24" pattern=".*\S.*" /></label>
        <label class="pw-check"><input type="checkbox" name="compact" checked={data.compact} /> 紧凑布局</label>
        <Button type="submit">保存设置</Button>
      </form>
    {/if}
  </main>
</div>

<dialog class="pw-dialog" aria-labelledby="pw-dialog-title" bind:this={dialog}>
  <form class="pw-form" onsubmit={save}>
    <h2 id="pw-dialog-title">{labels[kind]}</h2>
    <label>{kind === 'people' ? '姓名' : '名称'}<input name="title" required maxlength="80" pattern=".*\S.*" /></label>
    {#if kind === 'tasks'}
      <label>关联项目<select name="project"><option value="">无关联项目</option>{#each data.projects as project (project.id)}<option value={project.id}>{project.name}</option>{/each}</select></label>
      <label>优先级<select name="priority"><option>普通</option><option>高</option></select></label>
    {:else if kind === 'schedule'}
      <label>时间<input name="time" type="time" required /></label>
    {:else}
      <label>{kind === 'projects' ? '项目说明' : entryPanels[kind].detail}<textarea name="detail" maxlength="500" rows="3"></textarea></label>
    {/if}
    <div class="pw-actions"><Button variant="outline" onclick={() => dialog.close()}>取消</Button><Button type="submit">保存</Button></div>
  </form>
</dialog>
