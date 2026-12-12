<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import Switch from '$lib/components/ui/Switch.svelte';
  import NativeSelect from '$lib/components/ui/NativeSelect.svelte';
  import { ChevronLeft, Copy, FolderOpen, RefreshCw, Search } from '@lucide/svelte';
  import type { AdminActions, LogLevel } from '../desktop.js';
  import { t } from '../locale.js';

  let { admin }: { admin: AdminActions } = $props();
  type Row = { raw: string; level: LogLevel; event: string; trace?: string; unix_ms?: number; route?: string; method?: string; status?: number; elapsed_ms?: number; reason?: string; error_name?: string };
  const labels: Record<LogLevel, readonly [string, string]> = { debug: ['调试', 'Debug'], info: ['信息', 'Info'], warn: ['警告', 'Warning'], err: ['错误', 'Error'] };
  const levels = Object.keys(labels) as LogLevel[];
  const time = new Intl.DateTimeFormat(undefined, { hour: '2-digit', minute: '2-digit', second: '2-digit', hour12: false });
  const pageSize = 10;
  let level = $state<LogLevel>();
  let rows = $state<Row[]>([]);
  let show = $state(true);
  let problems = $state(false);
  let search = $state('');
  let eventFilter = $state('');
  let levelFilter = $state<LogLevel | ''>('');
  let page = $state(1);
  let reading = $state(false);
  let busy = $state(false);
  let feedback = $state<'copied' | 'failed' | 'read_failed'>();
  const events = $derived([...new Set(rows.map(row => row.event))].sort());
  const query = $derived(search.trim().toLowerCase());
  const matches = $derived(rows.filter(row => (!problems || row.level === 'warn' || row.level === 'err') && (!eventFilter || row.event === eventFilter) && (!levelFilter || row.level === levelFilter) && (!query || row.raw.toLowerCase().includes(query))));
  const pages = $derived(Math.max(1, Math.ceil(matches.length / pageSize)));
  const current = $derived(Math.min(page, pages));
  const visible = $derived(matches.slice((current - 1) * pageSize, current * pageSize));

  $effect(() => {
    if (!show) return;
    const timer = setInterval(() => void refresh(), 2000);
    return () => clearInterval(timer);
  });

  function parse(text: string) {
    const parsed: Row[] = [];
    for (const raw of text.split('\n').reverse()) {
      if (!raw) continue;
      try {
        const row = JSON.parse(raw) as Row | null;
        if (row && typeof row.event === 'string' && Object.hasOwn(labels, row.level)) parsed.push({ ...row, raw });
      } catch { /* Skip incomplete or invalid records. */ }
    }
    return parsed;
  }

  async function refresh() {
    if (!show || reading || busy) return;
    reading = true;
    try {
      const data = await admin.logs({ action: 'read' });
      if (!show) return;
      rows = parse(data.text ?? '');
      if (!busy) level = data.level;
      if (feedback === 'read_failed') feedback = undefined;
    } catch {
      rows = [];
      feedback = 'read_failed';
    } finally { reading = false; }
  }
  void refresh();

  async function setLevel(next: LogLevel) {
    if (!level || busy || level === next) return;
    busy = true;
    feedback = undefined;
    try {
      const data = await admin.logs({ action: 'set_level', level: next });
      level = data.level;
    } catch { feedback = 'failed'; }
    finally { busy = false; }
  }

  async function openDirectory() {
    try { await admin.logs({ action: 'open_dir' }); }
    catch { feedback = 'failed'; }
  }

  async function copy(text: string) {
    try { await navigator.clipboard.writeText(text); feedback = 'copied'; }
    catch { feedback = 'failed'; }
  }
</script>

<section class="wp-settings-group wp-log-console" aria-labelledby="wp-logs-title">
  <header><h2 id="wp-logs-title">{$t('日志控制台', 'Log console')}</h2></header>
  <div class="wp-setting-row">
    <span><strong>{$t('显示后台日志', 'Show background logs')}</strong><small>{$t('只在本页显示时每 2 秒读取。', 'Refreshes every 2 seconds while shown here.')}</small></span>
    <Switch aria-label={$t('显示后台日志', 'Show background logs')} checked={show} onchange={({ currentTarget }) => { show = currentTarget.checked; if (show) void refresh(); }} />
  </div>
  <div class="wp-setting-row">
    <span><strong>{$t('日志级别', 'Log level')}</strong><small>{$t('立即生效，下次启动继续使用。', 'Applies immediately and persists across restarts.')}</small></span>
    <NativeSelect value={level ?? ''} aria-label={$t('日志级别', 'Log level')} disabled={busy || !level} onchange={event => { const next = event.currentTarget.value as LogLevel; event.currentTarget.value = level ?? ''; void setLevel(next); }}><option value="" disabled>—</option>{#each levels as item (item)}<option value={item}>{$t(...labels[item])}</option>{/each}</NativeSelect>
  </div>
  {#if show}
    <div class="wp-setting-row wp-log-toolbar">
      <span><strong>{$t('后台日志', 'Background logs')}</strong><small>{$t(`匹配 ${matches.length} / ${rows.length} 条 · 本地时间`, `${matches.length} / ${rows.length} matching · Local time`)}</small></span>
      <div class="user-actions">
        <label class="wp-log-toggle"><Switch aria-label={$t('只看问题', 'Problems only')} checked={problems} onchange={({ currentTarget }) => { problems = currentTarget.checked; page = 1; }} />{$t('只看问题', 'Problems only')}</label>
        <Button variant="outline" disabled={reading} onclick={refresh}><RefreshCw aria-hidden="true" />{$t('刷新', 'Refresh')}</Button>
        <Button variant="outline" disabled={!visible.length} onclick={() => copy(visible.map(row => row.raw).join('\n'))}><Copy aria-hidden="true" />{$t('复制当前页', 'Copy current page')}</Button>
        <Button variant="outline" onclick={openDirectory}><FolderOpen aria-hidden="true" />{$t('打开日志目录', 'Open log folder')}</Button>
      </div>
    </div>
    <div class="wp-setting-row wp-log-controls">
      <div class="user-actions wp-log-filters">
        <NativeSelect aria-label={$t('筛选日志事件', 'Filter events')} bind:value={eventFilter} onchange={() => { page = 1; }}><option value="">{$t('全部事件', 'All events')}</option>{#each events as event (event)}<option value={event}>{event}</option>{/each}</NativeSelect>
        <NativeSelect aria-label={$t('筛选日志级别', 'Filter levels')} bind:value={levelFilter} onchange={() => { page = 1; }}><option value="">{$t('全部级别', 'All levels')}</option>{#each levels as item (item)}<option value={item}>{$t(...labels[item])}</option>{/each}</NativeSelect>
        <label class="wp-log-search"><Search size={16} aria-hidden="true" /><input type="search" aria-label={$t('搜索日志', 'Search logs')} placeholder={$t('搜索 Trace ID、事件、路由', 'Search trace ID, event, or route')} bind:value={search} oninput={() => { page = 1; }} /></label>
      </div>
      <div class="user-actions wp-log-pager"><small>{$t(`第 ${current} / ${pages} 页`, `Page ${current} of ${pages}`)}</small><Button variant="outline" disabled={current <= 1} onclick={() => { page = current - 1; }}><ChevronLeft aria-hidden="true" />{$t('上一页', 'Previous')}</Button><Button variant="outline" disabled={current >= pages} onclick={() => { page = current + 1; }}>{$t('下一页', 'Next')}</Button></div>
    </div>
    <ul class="wp-log-records" aria-label={$t('日志记录', 'Log records')}>
      {#each visible as row}
        <li>
          <time>{row.unix_ms != null && Number.isFinite(row.unix_ms) && Math.abs(row.unix_ms) <= 8.64e15 ? time.format(row.unix_ms) : '—'}</time>
          <strong class="wp-log-level" data-level={row.level}>{row.level.toUpperCase()}</strong>
          {#if row.trace}<button type="button" title={row.trace} aria-label={$t(`复制 Trace ID ${row.trace}`, `Copy trace ID ${row.trace}`)} onclick={() => copy(row.trace!)}>{row.trace.slice(0, 8)}</button>{:else}<span aria-hidden="true">—</span>{/if}
          <span>{row.event}</span>{#if row.method}<span>{row.method} · {row.route}</span>{/if}
          {#if row.status != null}<span class="wp-log-http" class:wp-log-http-error={row.status >= 400}>{row.status}</span>{/if}
          {#if row.elapsed_ms != null}<span>· {row.elapsed_ms} ms</span>{/if}
          {#if row.reason || row.error_name}<span>{row.reason ?? row.error_name}</span>{/if}
        </li>
      {:else}<li>{reading ? $t('正在读取日志…', 'Loading logs…') : $t('没有匹配的日志。', 'No matching logs.')}</li>{/each}
    </ul>
  {/if}
  {#if feedback}<div class="wp-setting-row"><small role="status">{feedback === 'copied' ? $t('已复制。', 'Copied.') : feedback === 'read_failed' ? $t('无法读取日志，请确认管理员仍已登录。', 'Could not read logs. Check that you are still signed in as an administrator.') : $t('操作未完成，请重试。', 'Action failed. Try again.')}</small></div>{/if}
</section>
