<script lang="ts">
  import * as InputGroup from '$lib/components/ui/input-group/index.js';

  let query = $state('');
</script>

<div class="max-w-sm">
  <InputGroup.Root>
    <InputGroup.Input bind:value={query} aria-label="项目名称" placeholder="搜索项目" />
    <InputGroup.Button aria-label="搜索" onclick={() => (query = query.trim())}>⌕</InputGroup.Button>
  </InputGroup.Root>
  <p class="text-muted-foreground mt-2 text-sm">{query ? `搜索词：${query}` : '输入项目名称。'}</p>
</div>
