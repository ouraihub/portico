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
