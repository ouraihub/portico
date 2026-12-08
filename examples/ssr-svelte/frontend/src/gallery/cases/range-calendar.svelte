<script lang="ts">
  import { getLocalTimeZone, today } from '@internationalized/date';
  import { RangeCalendar } from '$lib/components/ui/range-calendar/index.js';
  const start = today(getLocalTimeZone());
  let value = $state({ start, end: start.add({ days: 7 }) });
</script>

<RangeCalendar bind:value locale="zh-CN" class="max-w-full rounded-md border" />
<output class="text-sm text-muted-foreground">
  {value.start?.toString() ?? '选择开始日期'} ～ {value.end?.toString() ?? '选择结束日期'}
</output>
