<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import { Calendar } from '$lib/components/ui/calendar/index.js';
  import * as Popover from '$lib/components/ui/popover/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let open = $state(false);
  let value = $state<CalendarDate | undefined>(new CalendarDate(2024, 6, 15));
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline">{value?.toString() ?? '选择日期'}</Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-auto p-0">
    <Calendar type="single" bind:value locale="zh-CN" aria-label="选择日期" class="w-[280px] max-w-full" />
  </Popover.Content>
</Popover.Root>
