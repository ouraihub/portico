<script lang="ts">
  import { Badge } from '$lib/components/ui/badge/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  import * as Card from '$lib/components/ui/card/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import ActivityCharts from './ActivityCharts.svelte';

  let view = $state('');
  let overview = $derived(view === '');

  export function showSection(section: string) {
    view = section;
  }

  const ranges = [
    { name: '今天', opened: [2, 4, 3, 5, 6, 4, 7], completed: [1, 2, 2, 4, 3, 4, 5] },
    { name: '近 7 天', opened: [8, 10, 12, 16, 14, 18, 24], completed: [5, 6, 8, 10, 9, 12, 15] },
    { name: '近 30 天', opened: [19, 27, 23, 32, 29, 35, 38], completed: [12, 19, 17, 20, 25, 28, 34] },
    { name: '本月', opened: [12, 20, 18, 24, 23, 27, 30], completed: [7, 16, 12, 18, 16, 22, 23] },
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

  function addTask(event: SubmitEvent) {
    event.preventDefault();
    const title = taskName.trim();
    if (!title) return;
    tasks.push({ id: taskId++, title, label: '新建', time: '—', done: false });
    taskName = '';
  }
</script>

<div class="dashboard-split" class:focused={!overview} hidden={!overview && view !== 'tasks' && view !== 'schedule'}>
  <section id="tasks" hidden={!overview && view !== 'tasks'}>
    <Card.Root>
      <Card.Header>
        {#if overview}<Card.Title>今日待办</Card.Title>{/if}
        <Card.Description><span role="status">剩余 {remaining} 项 / 共 {tasks.length} 项</span></Card.Description>
      </Card.Header>
      <Card.Content>
        <form class="task-add" onsubmit={addTask}>
          <label for="new-task" class="sr-only">任务名称</label>
          <Input id="new-task" bind:value={taskName} maxlength={80} required placeholder="输入任务名称" />
          <Button type="submit">添加任务</Button>
        </form>
        <ul class="task-list">
          {#each tasks as task (task.id)}
            <li>
              <label><input type="checkbox" bind:checked={task.done} /><span>{task.title}</span></label>
              <Badge variant="secondary">{task.label}</Badge>
              <small>{task.time}</small>
            </li>
          {/each}
        </ul>
      </Card.Content>
    </Card.Root>
  </section>
  <section id="schedule" hidden={!overview && view !== 'schedule'}>
    <Card.Root>
      {#if overview}<Card.Header><Card.Title>今日安排</Card.Title></Card.Header>{/if}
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

<section class="dashboard-activity" hidden={!overview && view !== 'activity'} aria-label="周期统计">
  {#if overview}<h2>工作趋势</h2>{/if}
  <div class="dashboard-ranges" role="group" aria-label="统计范围">
    {#each ranges as item, i (item.name)}
      <Button variant={rangeIndex === i ? 'default' : 'outline'} aria-pressed={rangeIndex === i} onclick={() => rangeIndex = i}>{item.name}</Button>
    {/each}
  </div>
  <ActivityCharts period={range.name} opened={range.opened} completed={range.completed} />
</section>

<div class="dashboard-bottom" class:focused={!overview} hidden={!overview && view !== 'goals'}>
  <section id="goals">
    <Card.Root>
      {#if overview}<Card.Header><Card.Title>本周目标</Card.Title></Card.Header>{/if}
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
