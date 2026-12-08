<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';
  import * as ButtonGroup from '$lib/components/ui/button-group/index.js';

  let view = $state('day');
</script>

<div class="flex flex-col gap-3">
  <ButtonGroup.Root aria-label="日历视图">
    <Button variant={view === 'day' ? 'default' : 'outline'} onclick={() => (view = 'day')}>日</Button>
    <Button variant={view === 'week' ? 'default' : 'outline'} onclick={() => (view = 'week')}>周</Button>
    <Button variant={view === 'month' ? 'default' : 'outline'} onclick={() => (view = 'month')}>月</Button>
  </ButtonGroup.Root>
  <p class="text-muted-foreground text-sm">当前视图：{view === 'day' ? '日' : view === 'week' ? '周' : '月'}</p>
</div>
