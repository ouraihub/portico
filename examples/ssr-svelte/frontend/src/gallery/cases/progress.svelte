<script lang="ts">
  import { Progress } from '$lib/components/ui/progress/index.js';

  let value = $state(56);
</script>

<div class="grid max-w-sm gap-3">
  <div class="flex justify-between text-sm"><span>上传进度</span><span>{value}%</span></div>
  <Progress {value} max={100} aria-label="上传进度" />
  <button class="w-fit rounded-md border border-border px-3 py-1.5 text-sm" onclick={() => (value = value >= 100 ? 0 : Math.min(100, value + 10))}>继续上传</button>
</div>
