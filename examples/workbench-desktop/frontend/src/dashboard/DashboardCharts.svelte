<script lang="ts">
  import ArrowRight from '@lucide/svelte/icons/arrow-right';
  import ChartNoAxesCombined from '@lucide/svelte/icons/chart-no-axes-combined';
  import ChartPie from '@lucide/svelte/icons/chart-pie';
  import { offsetDate, type Task } from '../model.js';
  import { t } from '../locale.js';
  let { tasks, today, details }: { tasks: Task[]; today: string; details: () => void } = $props();
  const distribution = $derived([
    { label: $t('待办', 'To do'), count: tasks.filter(task => task.status === 'todo').length, color: 'var(--dash-blue-fill)' },
    { label: $t('进行中', 'In progress'), count: tasks.filter(task => task.status === 'in_progress' || task.status === 'in_review').length, color: 'var(--dash-green-fill)' },
    { label: $t('已完成', 'Completed'), count: tasks.filter(task => task.status === 'completed').length, color: 'var(--dash-orange-fill)' },
  ]);
  const percent = (count: number) => tasks.length ? count / tasks.length * 100 : 0;
  const first = $derived(percent(distribution[0].count));
  const second = $derived(first + percent(distribution[1].count));
  const dates = $derived(Array.from({ length: 7 }, (_, index) => offsetDate(today, index - 6)));
  const values = $derived(dates.map(day => tasks.filter(task => task.createdOn && task.createdOn <= day).length));
  const peak = $derived(Math.max(1, ...values));
  const points = $derived(values.map((value, index) => ({ x: 10 + index * 68, y: 116 - value * 86 / peak })));
  const curve = $derived(points.map(({ x, y }, index) => {
    if (!index) return `M${x},${y}`;
    const last = points[index - 1];
    const middle = (last.x + x) / 2;
    return `C${middle},${last.y} ${middle},${y} ${x},${y}`;
  }).join(' '));
</script>

<section class="dash-card dash-distribution" aria-labelledby="dash-distribution-title">
  <header><h2 id="dash-distribution-title"><ChartPie size={23} aria-hidden="true" />{$t('任务分布', 'Task distribution')}</h2><button type="button" onclick={details}>{$t('查看详情', 'View details')} <ArrowRight size={15} aria-hidden="true" /></button></header>
  <div class="dash-distribution-body">
    <div class="dash-donut" style:--dash-ring={tasks.length ? `conic-gradient(var(--dash-blue-fill) 0 ${first}%, var(--dash-green-fill) ${first}% ${second}%, var(--dash-orange-fill) ${second}% 100%)` : 'var(--dash-track)'}><div><strong>{tasks.length}</strong><span>{$t('总任务', 'Total tasks')}</span></div></div>
    <ul>
      {#each distribution as item (item.label)}
        <li><i style:--dash-dot={item.color} aria-hidden="true"></i><span>{item.label}</span><span>{item.count} ({Math.round(percent(item.count))}%)</span></li>
      {/each}
    </ul>
  </div>
</section>

<section class="dash-card dash-trend" aria-labelledby="dash-trend-title">
  <header><h2 id="dash-trend-title"><ChartNoAxesCombined size={23} aria-hidden="true" />{$t('近7天工作趋势', '7-day work trend')}</h2><span>{$t('累计新建', 'Created total')}</span></header>
  <figure>
    <svg viewBox="0 0 428 122" preserveAspectRatio="none" aria-hidden="true">
      <defs><linearGradient id="dash-trend-fill" x2="0" y2="1"><stop offset="0" stop-color="currentColor" stop-opacity=".23" /><stop offset="1" stop-color="currentColor" stop-opacity=".025" /></linearGradient></defs>
      <path class="dash-trend-grid" d="M10 21H418M10 53H418M10 84H418M10 116H418M10 21V116M78 21V116M146 21V116M214 21V116M282 21V116M350 21V116M418 21V116" />
      <path d={`${curve} L418,116 L10,116 Z`} fill="url(#dash-trend-fill)" />
      <path class="dash-trend-line" d={curve} />
      {#each points as point, index (index)}
        <circle cx={point.x} cy={point.y} r="4.3"><title>{dates[index]}：{values[index]} {$t('项', 'tasks')}</title></circle>
      {/each}
      <g class="dash-trend-value" transform={`translate(418 ${points[6].y})`}><rect x="-19" y="-27" width="34" height="19" rx="4" /><path d="m-7-8 5 5 5-5Z" /><text x="-2" y="-14" text-anchor="middle">{values[6]}</text></g>
    </svg>
    <figcaption>
      {#each dates as day, index (day)}<span>{day.slice(5).replace('-', '/')}<span class="sr-only">：{values[index]} {$t('项', 'tasks')}</span></span>{/each}
    </figcaption>
  </figure>
  {#if tasks.length && !values[6]}<p class="dash-trend-empty">{$t('暂无带创建日期的任务', 'No tasks with creation dates')}</p>{/if}
</section>
