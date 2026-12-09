<script lang="ts">
  import Download from '@lucide/svelte/icons/download';
  import Folder from '@lucide/svelte/icons/folder';
  import Pencil from '@lucide/svelte/icons/pencil';
  import Plus from '@lucide/svelte/icons/plus';
  import Trash2 from '@lucide/svelte/icons/trash-2';
  import Check from '@lucide/svelte/icons/check';
  import Circle from '@lucide/svelte/icons/circle';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ChartNoAxesColumnIncreasing from '@lucide/svelte/icons/chart-no-axes-column-increasing';
  import StickyNote from '@lucide/svelte/icons/sticky-note';
  import { type Entry } from './model.js';
  import { api } from './api.js';

  type Kind = 'files' | 'reviews' | 'notes';
  let { kind, entries, query, today, create, edit, remove, update }: {
    kind: Kind;
    entries: Entry[];
    query: string;
    today: string;
    create: () => void;
    edit: (item: Entry) => void;
    remove: (item: Entry) => void;
    update: (item: Entry) => void;
  } = $props();

  const fileTabs = ['全部', '文档', '图片', '代码', '其他'] as const;
  const reviewTabs = ['全部', '进行中', '已完成'] as const;
  const noteTabs = ['全部', '仅自己', '团队共享'] as const;
  let tab = $state<string>('全部');
  let page = $state(1);
  const pageSize = 6;
  const search = $derived(query.trim().toLowerCase());
  const tabs = $derived(kind === 'files' ? fileTabs : kind === 'reviews' ? reviewTabs : noteTabs);
  function fileCategory(item: Entry) {
    return fileTabs.slice(1).find(value => value === item.category) ?? '其他';
  }
  const visible = $derived(entries.filter(item => {
    if (search && ![item.title, item.detail, item.category, item.fileName, item.date].some(value => value?.toLowerCase().includes(search))) return false;
    if (tab === '全部') return true;
    if (kind === 'files') return fileCategory(item) === tab;
    if (kind === 'reviews') return (tab === '已完成') === !!item.completed;
    return (tab === '团队共享') === !!item.shared;
  }));
  const pages = $derived(Math.max(1, Math.ceil(visible.length / pageSize)));
  const currentPage = $derived(Math.min(page, pages));
  const paged = $derived(kind === 'files' ? visible.slice((currentPage - 1) * pageSize, currentPage * pageSize) : visible);
  $effect(() => {
    if (search !== undefined) page = 1;
  });
  const reviewMetrics = $derived.by(() => {
    const month = today.slice(0, 7);
    const inWindow = (item: Entry) => item.date?.slice(0, 7) === month;
    return [
      { label: '本月复盘', value: entries.filter(inWindow).length, tone: 'blue' },
      { label: '已完成', value: entries.filter(item => inWindow(item) && item.completed).length, tone: 'green' },
      { label: '进行中', value: entries.filter(item => inWindow(item) && !item.completed).length, tone: 'orange' },
    ];
  });
  const dateFormat = new Intl.DateTimeFormat('zh-CN', { month: 'short', day: 'numeric' });
  function dateLabel(value: string) { return value === today ? '今天' : dateFormat.format(new Date(`${value}T12:00`)); }
  function iconFor(item: Entry) {
    if (kind === 'notes') return StickyNote;
    if (kind === 'files') return Folder;
    return item.completed ? Check : Circle;
  }
  function setTab(value: string) { tab = value; page = 1; }
  function toggleReview(item: Entry) { update({ ...item, completed: !item.completed }); }
</script>

<section class={'workspace-records workspace-records-' + kind} aria-label={kind === 'files' ? '资料归档列表' : kind === 'reviews' ? '复盘列表' : '工作纪要列表'}>
  <header class="records-toolbar">
    <div class="records-tabs" role="group" aria-label="筛选记录">
      {#each tabs as item (item)}<button type="button" aria-pressed={tab === item} onclick={() => setTab(item)}>{item}</button>{/each}
    </div>
  </header>

  {#if kind === 'reviews'}
    <div class="review-metrics" aria-label="复盘统计">
      {#each reviewMetrics as metric (metric.label)}
        <div class={'review-metric metric-' + metric.tone}>
          {#if metric.tone === 'blue'}<ChartNoAxesColumnIncreasing size={22} aria-hidden="true" />{:else if metric.tone === 'green'}<Check size={22} aria-hidden="true" />{:else}<CalendarDays size={22} aria-hidden="true" />{/if}
          <strong>{metric.value}</strong><span>{metric.label}</span>
        </div>
      {/each}
    </div>
  {/if}
  {#if kind === 'reviews'}<h2 class="records-subtitle">复盘列表</h2>{/if}

  <div class="records-list">
    {#each paged as item (item.id)}
      {@const Icon = iconFor(item)}
      <article class="record-row" id={'pw-item-' + item.id} tabindex="-1">
        <span class="record-icon"><Icon size={21} aria-hidden="true" /></span>
        <div class="record-main"><h2>{item.title}</h2>{#if item.detail || (item.fileName && item.fileName !== item.title)}<p>{[item.detail, item.fileName !== item.title ? item.fileName : undefined].filter(Boolean).join(' · ')}</p>{/if}</div>
        <div class="record-meta">
          <span>{kind === 'files' ? fileCategory(item) : kind === 'reviews' ? (item.completed ? '已完成' : '进行中') : (item.shared ? '团队共享' : '仅自己')}</span>
          {#if kind === 'files' && !item.hasAttachment}<span>无附件</span>{/if}
          {#if item.date}<time datetime={item.date}>{dateLabel(item.date)}</time>{/if}
        </div>
        <div class="record-actions">
          {#if kind === 'reviews'}<button type="button" aria-label={(item.completed ? '标记进行中 ' : '完成 ') + item.title} title={item.completed ? '标记进行中' : '标记已完成'} onclick={() => toggleReview(item)}>{#if item.completed}<Check size={17} aria-hidden="true" />{:else}<Circle size={17} aria-hidden="true" />{/if}</button>{/if}
          {#if kind === 'files' && item.hasAttachment}<a href={api.attachment(item.id)} download={item.fileName || item.title} aria-label={'下载 ' + item.title} title="下载"><Download size={17} aria-hidden="true" /></a>{/if}
          <button type="button" aria-label={'编辑 ' + item.title} title="编辑" onclick={() => edit(item)}><Pencil size={17} aria-hidden="true" /></button>
          <button type="button" aria-label={'删除 ' + item.title} title="删除" onclick={() => remove(item)}><Trash2 size={17} aria-hidden="true" /></button>
        </div>
      </article>
    {:else}
      <div class="records-empty">
        <p>{entries.length ? '没有匹配的记录' : '暂无记录'}</p>
        {#if !entries.length && !search}<button type="button" class="ws-add" onclick={create}><Plus size={17} aria-hidden="true" />{kind === 'files' ? '上传' : kind === 'reviews' ? '发起复盘' : '新建纪要'}</button>{/if}
      </div>
    {/each}
  </div>
  {#if kind === 'files'}
    <nav class="records-pagination" aria-label="记录分页"><span>共 {visible.length} 项</span><button type="button" disabled={currentPage === 1} onclick={() => page = currentPage - 1}>上一页</button><span role="status">{currentPage} / {pages}</span><button type="button" disabled={currentPage === pages} onclick={() => page = currentPage + 1}>下一页</button></nav>
  {/if}
</section>
