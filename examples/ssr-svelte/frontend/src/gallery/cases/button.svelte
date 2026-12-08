<script lang="ts">
  import { Button } from '$lib/components/ui/button/index.js';

  let count = $state(0);
</script>

<div class="flex flex-wrap items-center gap-2">
  <Button onclick={() => count += 1}>计数</Button>
  <Button variant="outline" onclick={() => count = 0}>重置</Button>
  <output aria-live="polite">点击次数：{count}</output>
</div>
