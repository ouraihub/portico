<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import ListChecks from '@lucide/svelte/icons/list-checks';
  import PanelsTopLeft from '@lucide/svelte/icons/panels-top-left';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import FolderOpen from '@lucide/svelte/icons/folder-open';
  import { projectProgress, statuses, type WorkspaceData } from './model.js';

  let { data, today, open }: {
    data: WorkspaceData;
    today: WorkspaceData['schedule'];
    open: (panel: 'tasks' | 'projects' | 'schedule' | 'files' | 'reviews', options?: { create?: boolean; pending?: boolean }) => void;
  } = $props();
  let counts = $derived(statuses.map(status => data.tasks.filter(task => task.status === status).length));
  let scale = $derived(Math.max(...counts, 1));
  let upcoming = $derived(today.slice(0, 5));
  let stats = $derived([
    { number: data.tasks.length - counts[3], label: '待处理任务', panel: 'tasks', icon: ListChecks },
    { number: data.projects.length, label: '跟进项目', panel: 'projects', icon: PanelsTopLeft },
    { number: today.length, label: '今日安排', panel: 'schedule', icon: CalendarDays },
    { number: data.files.length, label: '资料归档', panel: 'files', icon: FolderOpen },
  ] as const);
  const time = [
    { title: '专注执行', hours: 3, color: 'var(--chart-1)' },
    { title: '沟通协作', hours: 2, color: 'var(--chart-2)' },
    { title: '资料整理', hours: 1.5, color: 'var(--chart-3)' },
    { title: '复盘与计划', hours: 1.5, color: 'var(--chart-4)' },
  ];
  const totalHours = time.reduce((sum, part) => sum + part.hours, 0);
  let end = 0;
  const sectors = time.map(part => {
    const start = end;
    end += part.hours / totalHours * 100;
    return part.color + ' ' + start + '% ' + end + '%';
  }).join(', ');
</script>

<div class="pw-stats" aria-label="工作概况">
  {#each stats as stat (stat.panel)}
    <button type="button" onclick={() => open(stat.panel, { pending: stat.panel === 'tasks' })}>
      <i><stat.icon size={18} aria-hidden="true" /></i><span>{stat.label}</span><strong>{stat.number}</strong>
    </button>
  {/each}
</div>

<div class="pw-overview">
  <section class="pw-card" aria-labelledby="today-title">
    <div class="pw-card-head"><h2 id="today-title">今日行动</h2><Button variant="ghost" size="sm" onclick={() => open('schedule')}>查看日程</Button></div>
    <ol class="pw-timeline">
      {#each upcoming as item (item.id)}
        <li><time datetime={item.time}>{item.time}</time><span>{item.title}</span></li>
      {:else}<li>今天暂无安排。</li>{/each}
    </ol>
  </section>
  <section class="pw-card" aria-labelledby="projects-title">
    <div class="pw-card-head"><h2 id="projects-title">项目进度</h2><Button variant="ghost" size="sm" onclick={() => open('projects')}>查看项目</Button></div>
    <ul class="pw-progress-list">
      {#each data.projects.slice(0, 5) as project (project.id)}
        {@const progress = projectProgress(data.tasks, project.id)}
        <li><div><span>{project.name}</span><strong>{progress.percent}%</strong></div><progress value={progress.percent} max="100" aria-label={project.name}></progress></li>
      {/each}
    </ul>
  </section>
  <section class="pw-card" aria-labelledby="task-chart-title">
    <div class="pw-card-head"><h2 id="task-chart-title">任务状态分布</h2><Button variant="ghost" size="sm" onclick={() => open('tasks')}>查看清单</Button></div>
    <ul class="pw-bars">
      {#each statuses as status, i (status)}
        <li><div aria-hidden="true"><i style:--bar-height={counts[i] / scale * 100 + '%'} style:--bar-color={'var(--chart-' + (i + 1) + ')'}></i></div><span>{status}</span><strong>{counts[i]} 项</strong></li>
      {/each}
    </ul>
  </section>
  <section class="pw-card" aria-labelledby="time-chart-title">
    <div class="pw-card-head"><h2 id="time-chart-title">时间投入</h2><span class="pw-muted">示例计划</span></div>
    <div class="pw-time">
      <div class="pw-donut" aria-hidden="true" style:background={'conic-gradient(' + sectors + ')'}><span><strong>{totalHours}</strong>小时</span></div>
      <ul class="pw-legend">
        {#each time as part (part.title)}
          <li><i aria-hidden="true" style:background={part.color}></i><span>{part.title}</span><strong>{part.hours} 小时</strong></li>
        {/each}
      </ul>
    </div>
  </section>
</div>
<section class="pw-card pw-quick" aria-labelledby="quick-title">
  <h2 id="quick-title">快捷入口</h2>
  <div class="pw-actions">
    <Button variant="outline" onclick={() => open('projects', { create: true })}>新建项目</Button>
    <Button variant="outline" onclick={() => open('files', { create: true })}>登记资料</Button>
    <Button variant="outline" onclick={() => open('reviews', { create: true })}>发起复盘</Button>
  </div>
</section>
