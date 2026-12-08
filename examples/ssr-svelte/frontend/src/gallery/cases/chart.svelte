<script lang="ts">
  import { BarChart } from 'layerchart';
  import * as Chart from '$lib/components/ui/chart/index.js';
  const data = [
    { day: '周一', requests: 12 },
    { day: '周二', requests: 18 },
    { day: '周三', requests: 14 },
    { day: '周四', requests: 24 },
    { day: '周五', requests: 22 },
  ];
  const config = { requests: { label: '请求数', color: 'var(--chart-1)' } } satisfies Chart.ChartConfig;
</script>

<Chart.Container {config} class="min-h-52 w-full" aria-label="本周请求数">
  <BarChart {data} x="day" y="requests" series={[{ key: 'requests', ...config.requests }]}>
    {#snippet tooltip()}
      <Chart.Tooltip data-slot="gallery-chart-tooltip" />
    {/snippet}
  </BarChart>
</Chart.Container>

<details class="chart-data">
  <summary>查看数据</summary>
  <table>
    <caption class="sr-only">本周请求数</caption>
    <thead><tr><th scope="col">日期</th><th scope="col">请求数</th></tr></thead>
    <tbody>
      {#each data as row (row.day)}
        <tr><th scope="row">{row.day}</th><td>{row.requests}</td></tr>
      {/each}
    </tbody>
  </table>
</details>
