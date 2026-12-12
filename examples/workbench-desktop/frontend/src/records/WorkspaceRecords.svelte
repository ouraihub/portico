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
  import { type Entry } from '../model.js';
  import { api, errorMessage } from '../api.js';
  import { language, t } from '../locale.js';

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
  const tabLabels = $derived({
    '全部': $t('全部', 'All'), '文档': $t('文档', 'Documents'), '图片': $t('图片', 'Images'), '代码': $t('代码', 'Code'), '其他': $t('其他', 'Other'),
    '进行中': $t('进行中', 'In progress'), '已完成': $t('已完成', 'Completed'), '仅自己': $t('仅自己', 'Only me'), '团队共享': $t('团队共享', 'Shared with team'),
  });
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
      { label: $t('本月复盘', 'Reviews this month'), value: entries.filter(inWindow).length, tone: 'blue' },
      { label: tabLabels['已完成'], value: entries.filter(item => inWindow(item) && item.completed).length, tone: 'green' },
      { label: tabLabels['进行中'], value: entries.filter(item => inWindow(item) && !item.completed).length, tone: 'orange' },
    ];
  });
  const dateFormat = $derived(new Intl.DateTimeFormat($language, { month: 'short', day: 'numeric' }));
  const countFormat = $derived(new Intl.NumberFormat($language));
  function dateLabel(value: string) { return value === today ? $t('今天', 'Today') : dateFormat.format(new Date(`${value}T12:00`)); }
  function iconFor(item: Entry) {
    if (kind === 'notes') return StickyNote;
    if (kind === 'files') return Folder;
    return item.completed ? Check : Circle;
  }
  function setTab(value: string) { tab = value; page = 1; }
  function toggleReview(item: Entry) { update({ ...item, completed: !item.completed }); }
  let downloading = $state(false);
  let downloadFailure = $state<{ cause: unknown }>();
  async function download(item: Entry) {
    if (downloading) return;
    downloading = true;
    downloadFailure = undefined;
    try { await api.downloadAttachment(item.id, item.fileName || item.title); }
    catch (cause) { downloadFailure = { cause }; }
    finally { downloading = false; }
  }
</script>

<section class={'workspace-records workspace-records-' + kind} aria-label={kind === 'files' ? $t('资料归档列表', 'Archived files') : kind === 'reviews' ? $t('复盘列表', 'Reviews') : $t('工作纪要列表', 'Work notes')}>
  <header class="records-toolbar">
    <div class="ws-segmented" role="group" aria-label={$t('筛选记录', 'Filter records')}>
      {#each tabs as item (item)}<button type="button" aria-pressed={tab === item} onclick={() => setTab(item)}>{tabLabels[item]}</button>{/each}
    </div>
  </header>

  {#if kind === 'reviews'}
    <div class="review-metrics" aria-label={$t('复盘统计', 'Review statistics')}>
      {#each reviewMetrics as metric (metric.tone)}
        <div class={'review-metric metric-' + metric.tone}>
          {#if metric.tone === 'blue'}<ChartNoAxesColumnIncreasing size={22} aria-hidden="true" />{:else if metric.tone === 'green'}<Check size={22} aria-hidden="true" />{:else}<CalendarDays size={22} aria-hidden="true" />{/if}
          <strong>{countFormat.format(metric.value)}</strong><span>{metric.label}</span>
        </div>
      {/each}
    </div>
  {/if}
  {#if kind === 'reviews'}<h2 class="records-subtitle">{$t('复盘列表', 'Reviews')}</h2>{/if}
  {#if downloadFailure}<p class="ws-form-error" role="alert">{errorMessage(downloadFailure.cause, $t)}</p>{/if}

  <div class="records-list">
    {#each paged as item (item.id)}
      {@const Icon = iconFor(item)}
      <article class="record-row" id={'pw-item-' + item.id} tabindex="-1">
        <span class="record-icon"><Icon size={21} aria-hidden="true" /></span>
        <div class="record-main"><h2>{item.title}</h2>{#if item.detail || (item.fileName && item.fileName !== item.title)}<p>{[item.detail, item.fileName !== item.title ? item.fileName : undefined].filter(Boolean).join(' · ')}</p>{/if}</div>
        <div class="record-meta">
          <span>{tabLabels[kind === 'files' ? fileCategory(item) : kind === 'reviews' ? (item.completed ? '已完成' : '进行中') : (item.shared ? '团队共享' : '仅自己')]}</span>
          {#if kind === 'files' && !item.hasAttachment}<span>{$t('无附件', 'No attachment')}</span>{/if}
          {#if item.date}<time datetime={item.date}>{dateLabel(item.date)}</time>{/if}
        </div>
        <div class="record-actions">
          {#if kind === 'reviews'}<button type="button" aria-label={item.completed ? $t(`标记进行中 ${item.title}`, `Mark ${item.title} as in progress`) : $t(`完成 ${item.title}`, `Complete ${item.title}`)} title={item.completed ? $t('标记进行中', 'Mark as in progress') : $t('标记已完成', 'Mark as completed')} onclick={() => toggleReview(item)}>{#if item.completed}<Check size={17} aria-hidden="true" />{:else}<Circle size={17} aria-hidden="true" />{/if}</button>{/if}
          {#if kind === 'files' && item.hasAttachment}<button type="button" disabled={downloading} onclick={() => download(item)} aria-label={$t(`下载 ${item.title}`, `Download ${item.title}`)} title={$t('下载', 'Download')}><Download size={17} aria-hidden="true" /></button>{/if}
          <button type="button" aria-label={$t(`编辑 ${item.title}`, `Edit ${item.title}`)} title={$t('编辑', 'Edit')} onclick={() => edit(item)}><Pencil size={17} aria-hidden="true" /></button>
          <button type="button" aria-label={$t(`删除 ${item.title}`, `Delete ${item.title}`)} title={$t('删除', 'Delete')} onclick={() => remove(item)}><Trash2 size={17} aria-hidden="true" /></button>
        </div>
      </article>
    {:else}
      <div class="records-empty">
        <p>{entries.length ? $t('没有匹配的记录', 'No matching records') : $t('暂无记录', 'No records yet')}</p>
        {#if !entries.length && !search}<button type="button" class="ws-add" onclick={create}><Plus size={17} aria-hidden="true" />{kind === 'files' ? $t('上传', 'Upload') : kind === 'reviews' ? $t('发起复盘', 'Start a review') : $t('新建纪要', 'New note')}</button>{/if}
      </div>
    {/each}
  </div>
  {#if kind === 'files'}
    <nav class="records-pagination" aria-label={$t('记录分页', 'Records pagination')}><span>{$t(`共 ${countFormat.format(visible.length)} 项`, `${countFormat.format(visible.length)} ${visible.length === 1 ? 'record' : 'records'}`)}</span><button type="button" disabled={currentPage === 1} onclick={() => page = currentPage - 1}>{$t('上一页', 'Previous')}</button><span role="status">{countFormat.format(currentPage)} / {countFormat.format(pages)}</span><button type="button" disabled={currentPage === pages} onclick={() => page = currentPage + 1}>{$t('下一页', 'Next')}</button></nav>
  {/if}
</section>
