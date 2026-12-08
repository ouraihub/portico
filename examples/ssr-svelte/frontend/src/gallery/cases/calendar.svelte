<script lang="ts">
  import { CalendarDate } from '@internationalized/date';
  import { Calendar } from '$lib/components/ui/calendar/index.js';

  let value = $state(new CalendarDate(2024, 6, 15));
</script>

<div class="w-fit max-w-full overflow-hidden rounded-lg border p-2">
  <Calendar type="single" bind:value class="w-[280px] max-w-full" aria-label="Choose a date" />
  <p class="text-muted-foreground px-2 pb-1 text-sm">Selected: {value?.toString() ?? 'none'}</p>
</div>
