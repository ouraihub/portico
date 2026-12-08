<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import * as ButtonGroup from '$lib/components/ui/button-group/index.js';

  let view = $state('day');
</script>

<div class="flex flex-col gap-3">
  <ButtonGroup.Root aria-label="Calendar view">
    <Button variant={view === 'day' ? 'default' : 'outline'} onclick={() => (view = 'day')}>Day</Button>
    <Button variant={view === 'week' ? 'default' : 'outline'} onclick={() => (view = 'week')}>Week</Button>
    <Button variant={view === 'month' ? 'default' : 'outline'} onclick={() => (view = 'month')}>Month</Button>
  </ButtonGroup.Root>
  <p class="text-muted-foreground text-sm">Showing the {view} view.</p>
</div>
