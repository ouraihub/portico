<script lang="ts">
  import { Skeleton } from '$lib/components/ui/skeleton/index.js';

  let loaded = $state(false);
</script>

<div class="max-w-sm">
  {#if loaded}
    <article class="rounded-lg border border-border p-4">
      <h3 class="font-semibold">项目概览</h3>
      <p class="mt-2 text-sm text-muted-foreground">数据已经加载完成，可以继续编辑。</p>
    </article>
  {:else}
    <div class="grid gap-3 rounded-lg border border-border p-4" aria-label="正在加载">
      <Skeleton class="h-5 w-2/3" />
      <Skeleton class="h-4 w-full" />
      <Skeleton class="h-4 w-4/5" />
    </div>
  {/if}
  <button class="mt-3 rounded-md border border-border px-3 py-1.5 text-sm" onclick={() => (loaded = !loaded)}>{loaded ? '重新加载' : '显示内容'}</button>
</div>
