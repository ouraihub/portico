<script lang="ts">
  import * as Card from '$lib/components/ui/card/index.js';

  let { period, opened, completed }: { period: string; opened: number[]; completed: number[] } = $props();
  const days = ['周一', '周二', '周三', '周四', '周五', '周六', '周日'];
  let max = $derived(Math.max(...opened, ...completed, 1));
  let openedTotal = $derived(opened.reduce((total, count) => total + count, 0));
  let completedTotal = $derived(completed.reduce((total, count) => total + count, 0));
  const allocation = [
    { label: '项目工作', share: 36, color: 'var(--chart-1)' },
    { label: '资料整理', share: 22, color: 'var(--chart-2)' },
    { label: '沟通协作', share: 16, color: 'var(--chart-3)' },
    { label: '学习提升', share: 14, color: 'var(--chart-4)' },
    { label: '日常事务', share: 12, color: 'var(--chart-5)' },
  ];
  let end = 0;
  const segments = allocation.map(({ share, color }) => {
    const start = end;
    end += share;
    return `${color} ${start}% ${end}%`;
  }).join(', ');
</script>

<div class="dashboard-split" id="activity">
  <Card.Root>
    <Card.Header>
      <Card.Title>{period}任务统计</Card.Title>
      <Card.Description>采样合计 · 新增 {openedTotal} 项 · 完成 {completedTotal} 项</Card.Description>
    </Card.Header>
    <Card.Content>
      <div class="chart-key" aria-hidden="true">
        <span><i style:background="var(--chart-1)"></i>新增</span>
        <span><i style:background="var(--chart-3)"></i>完成</span>
      </div>
      <ul class="bar-chart" aria-label={`${period}的七个采样点，新增和完成任务数`}>
        {#each opened as count, i (i)}
          <li>
            <span class="sr-only">采样点 {i + 1}：新增 {count}，完成 {completed[i]}</span>
            <div class="bar-pair" aria-hidden="true">
              <span style:height={`${count / max * 100}%`}></span>
              <span style:height={`${completed[i] / max * 100}%`}></span>
            </div>
            <small aria-hidden="true">{period === '近 7 天' ? days[i] : `#${i + 1}`}</small>
          </li>
        {/each}
      </ul>
      <details class="chart-data">
        <summary>查看数据</summary>
        <table>
          <caption class="sr-only">{period}任务采样数值</caption>
          <thead><tr><th scope="col">采样点</th><th scope="col">新增</th><th scope="col">完成</th></tr></thead>
          <tbody>
            {#each opened as count, i (i)}
              <tr><th scope="row">{period === '近 7 天' ? days[i] : `#${i + 1}`}</th><td>{count}</td><td>{completed[i]}</td></tr>
            {/each}
          </tbody>
        </table>
      </details>
    </Card.Content>
  </Card.Root>
  <Card.Root>
    <Card.Header>
      <Card.Title>时间分配</Card.Title>
      <Card.Description>本周 · 40.5 小时</Card.Description>
    </Card.Header>
    <Card.Content>
      <div class="allocation">
        <div class="donut" style:background={`conic-gradient(${segments})`} aria-hidden="true"><span><small>工作时长</small><strong>40.5h</strong></span></div>
        <ul class="allocation-key">
          {#each allocation as item (item.label)}
            <li><i style:background={item.color}></i><span>{item.label}</span><strong>{item.share}%</strong></li>
          {/each}
        </ul>
      </div>
    </Card.Content>
  </Card.Root>
</div>
