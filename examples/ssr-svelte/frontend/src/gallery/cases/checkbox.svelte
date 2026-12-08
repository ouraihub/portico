<script lang="ts">
  import { Checkbox } from '$lib/components/ui/checkbox/index.js';

  let checked = $state(false);
</script>

<div class="flex items-center gap-3">
  <Checkbox id="gallery-checkbox" bind:checked />
  <label for="gallery-checkbox">接收邮件通知</label>
  <span class="text-muted-foreground text-sm">({checked ? '已开启' : '已关闭'})</span>
</div>
