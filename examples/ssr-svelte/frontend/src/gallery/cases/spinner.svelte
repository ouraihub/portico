<script lang="ts">
  import { Spinner } from '$lib/components/ui/spinner/index.js';

  let loading = $state(false);
</script>

<div class="flex items-center gap-4">
  {#if loading}<Spinner class="size-5" aria-label="正在同步" />{:else}<span class="text-sm text-muted-foreground">已就绪</span>{/if}
  <button class="rounded-md border border-border px-3 py-1.5 text-sm" onclick={() => { loading = true; setTimeout(() => (loading = false), 1200); }} disabled={loading}>
    {loading ? '同步中…' : '开始同步'}
  </button>
</div>
