<script lang="ts">
  import { onMount } from 'svelte';
  import { Badge } from '$lib/components/ui/badge/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  import * as Card from '$lib/components/ui/card/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import ThemeToggle from '../ThemeToggle.svelte';
  import ActivityCharts from './ActivityCharts.svelte';

  let { navigation }: { navigation: HTMLElement } = $props();
  let links = $derived(Array.from(navigation.querySelectorAll<HTMLAnchorElement>('a')));
  let selected = $state(window.location.hash);
  let current = $derived(links.find(link => link.hash === selected) ?? links[0]);
  let view = $derived(current.hash.slice(1) || 'overview');
  let overview = $derived(view === 'overview');

  onMount(() => {
    const menu = navigation;
    function selectView(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      const target = event.target instanceof Element ? event.target.closest('a') : null;
      const link = links.find(item => item === target);
      if (!link) return;
      event.preventDefault();
      selected = link.hash;
    }

    menu.addEventListener('click', selectView);
    return () => menu.removeEventListener('click', selectView);
  });

  $effect(() => {
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', overview ? 'page' : 'true');
      else link.removeAttribute('aria-current');
    }
  });

  const ranges = [
    { name: '今天', metrics: [5, 3, 7], opened: [2, 4, 3, 5, 6, 4, 7], completed: [1, 2, 2, 4, 3, 4, 5] },
    { name: '近 7 天', metrics: [12, 6, 28], opened: [8, 10, 12, 16, 14, 18, 24], completed: [5, 6, 8, 10, 9, 12, 15] },
    { name: '近 30 天', metrics: [42, 16, 109], opened: [19, 27, 23, 32, 29, 35, 38], completed: [12, 19, 17, 20, 25, 24, 29] },
    { name: '本月', metrics: [35, 11, 84], opened: [12, 20, 18, 24, 23, 27, 30], completed: [7, 16, 12, 18, 16, 22, 23] },
  ];
  let rangeIndex = $state(1);
  let range = $derived(ranges[rangeIndex]);
  let taskId = 6;
  let taskName = $state('');
  let tasks = $state([
    { id: 1, title: '整理本周进度', label: '工作', time: '10:00', done: true },
    { id: 2, title: '回复待处理邮件', label: '沟通', time: '11:00', done: true },
    { id: 3, title: '完善下周计划', label: '计划', time: '14:00', done: false },
    { id: 4, title: '准备会议材料', label: '会议', time: '15:30', done: false },
    { id: 5, title: '归档文档与笔记', label: '资料', time: '17:00', done: false },
  ]);
  let remaining = $derived(tasks.filter(task => !task.done).length);
  const schedule = [
    ['09:00 – 10:00', '团队晨会'], ['10:00 – 11:00', '进度汇报'],
    ['14:00 – 15:30', '需求讨论'], ['16:00 – 17:00', '文档归档'],
  ];
  const goals = [
    { label: '完成阶段性文档', value: 100 }, { label: '优化工作流程', value: 80 },
    { label: '学习一个新工具', value: 60 }, { label: '输出本周复盘', value: 40 },
  ];
  const memos = ['整理会议纪要', '更新项目记录', '准备演示材料'];
  const review = ['回顾目标完成情况', '记录本周成果', '整理问题与改进', '列出下周计划'];
  let metrics = $derived([
    { label: '待办任务', value: range.metrics[0], icon: '☷', note: range.name },
    { label: '进行中', value: range.metrics[1], icon: '◷', note: range.name },
    { label: '已完成', value: range.metrics[2], icon: '✓', note: range.name },
    { label: '今日安排', value: schedule.length, icon: '▦', note: '日程示例' },
    { label: '本周目标', value: goals.length, icon: '☆', note: '目标示例' },
  ]);

  function addTask(event: SubmitEvent) {
    event.preventDefault();
    const title = taskName.trim();
    if (!title) return;
    tasks.push({ id: taskId++, title, label: '新建', time: '—', done: false });
    taskName = '';
  }
</script>

<div class="dashboard-toolbar">
  <div class="dashboard-ranges" role="group" aria-label="统计范围" hidden={!overview && view !== 'activity'}>
    {#each ranges as item, i (item.name)}
      <Button variant={rangeIndex === i ? 'default' : 'outline'} aria-pressed={rangeIndex === i} onclick={() => rangeIndex = i}>{item.name}</Button>
    {/each}
  </div>
  <ThemeToggle label="深色主题" />
</div>
{#if !overview}
  <h2 class="dashboard-view-title">{current.textContent}</h2>
{/if}
<div class="dashboard-metrics" aria-label="工作指标" hidden={!overview}>
  {#each metrics as metric (metric.label)}
    <Card.Root size="sm">
      <Card.Content>
        <span class="metric-icon" aria-hidden="true">{metric.icon}</span>
        <span class="metric-label">{metric.label}</span>
        <strong class="metric-value">{metric.value}</strong>
        <small class="metric-label">{metric.note}</small>
      </Card.Content>
    </Card.Root>
  {/each}
</div>

<div hidden={!overview && view !== 'activity'}>
  <ActivityCharts period={range.name} opened={range.opened} completed={range.completed} />
</div>

<div class="dashboard-split" class:focused={!overview} hidden={!overview && view !== 'tasks' && view !== 'schedule'}>
  <section id="tasks" hidden={!overview && view !== 'tasks'}>
    <Card.Root>
      <Card.Header>
        <Card.Title>今日待办清单</Card.Title>
        <Card.Description><span role="status">剩余 {remaining} 项 / 共 {tasks.length} 项</span> · 刷新后恢复演示数据</Card.Description>
      </Card.Header>
      <Card.Content>
        <ul class="task-list">
          {#each tasks as task (task.id)}
            <li>
              <label><input type="checkbox" bind:checked={task.done} /><span>{task.title}</span></label>
              <Badge variant="secondary">{task.label}</Badge>
              <small>{task.time}</small>
            </li>
          {/each}
        </ul>
        <form class="task-add" onsubmit={addTask}>
          <label for="new-task" class="sr-only">任务名称</label>
          <Input id="new-task" bind:value={taskName} maxlength={80} required placeholder="输入任务名称" />
          <Button type="submit">添加任务</Button>
        </form>
      </Card.Content>
    </Card.Root>
  </section>
  <section id="schedule" hidden={!overview && view !== 'schedule'}>
    <Card.Root>
      <Card.Header><Card.Title>今日日程安排</Card.Title><Card.Description>按开始时间排序</Card.Description></Card.Header>
      <Card.Content>
        <ul class="schedule-list">
          {#each schedule as [time, label] (time)}
            <li><span>{time}</span><strong>{label}</strong></li>
          {/each}
        </ul>
      </Card.Content>
    </Card.Root>
  </section>
</div>

<div class="dashboard-bottom" class:focused={!overview} hidden={!overview && view !== 'goals'}>
  <section id="goals">
    <Card.Root>
      <Card.Header><Card.Title>本周目标</Card.Title><Card.Description>用进度条呈现阶段性目标</Card.Description></Card.Header>
      <Card.Content>
        <ul class="goal-list">
          {#each goals as goal, i (goal.label)}
            <li>
              <div><label for={`goal-${i}`}>{goal.label}</label><strong>{goal.value}%</strong></div>
              <progress id={`goal-${i}`} value={goal.value} max="100">{goal.value}%</progress>
            </li>
          {/each}
        </ul>
      </Card.Content>
    </Card.Root>
  </section>
  <Card.Root hidden={!overview}>
    <Card.Header><Card.Title>工作备忘</Card.Title><Card.Description>随手记录与核对</Card.Description></Card.Header>
    <Card.Content>
      <ul class="task-list">
        {#each memos as memo (memo)}
          <li><label><input type="checkbox" /><span>{memo}</span></label></li>
        {/each}
      </ul>
    </Card.Content>
  </Card.Root>
  <Card.Root hidden={!overview}>
    <Card.Header><Card.Title>效率工具</Card.Title><Card.Description>快速访问模板资源</Card.Description></Card.Header>
    <Card.Content>
      <div class="dashboard-tools">
        <Button href="/components" variant="outline">组件案例</Button>
        <Button href="/preview" variant="outline">SSR 预览</Button>
        <Button href="/preview.json" variant="outline">JSON 示例</Button>
        <Button href="https://www.shadcn-svelte.com/docs/components" variant="outline">组件文档</Button>
      </div>
    </Card.Content>
  </Card.Root>
  <Card.Root hidden={!overview}>
    <Card.Header><Card.Title>本周复盘</Card.Title><Card.Description>按步骤检查这一周</Card.Description></Card.Header>
    <Card.Content>
      <details class="dashboard-review">
        <summary>展开复盘清单</summary>
        <ul class="task-list">
          {#each review as item (item)}
            <li><label><input type="checkbox" /><span>{item}</span></label></li>
          {/each}
        </ul>
      </details>
    </Card.Content>
  </Card.Root>
</div>
