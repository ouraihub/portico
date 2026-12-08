<script lang="ts">
  import * as Pagination from '$lib/components/ui/pagination/index.js';

  let page = $state(1);
</script>

<div class="flex flex-col gap-3">
  <Pagination.Root count={50} perPage={10} siblingCount={1} bind:page>
    {#snippet children({ pages })}
      <Pagination.Content>
        <Pagination.PrevButton aria-label="上一页" class="size-8 px-0 sm:w-auto sm:px-2">
          <span aria-hidden="true" class="sm:hidden">‹</span><span class="hidden sm:inline">上一页</span>
        </Pagination.PrevButton>
        {#each pages as item (item.key)}
          {#if item.type === 'page'}
            <Pagination.Item><Pagination.Link page={item} aria-label={`第 ${item.value} 页`} isActive={item.value === page} size="icon-sm" /></Pagination.Item>
          {:else}
            <Pagination.Ellipsis />
          {/if}
        {/each}
        <Pagination.NextButton aria-label="下一页" class="size-8 px-0 sm:w-auto sm:px-2">
          <span aria-hidden="true" class="sm:hidden">›</span><span class="hidden sm:inline">下一页</span>
        </Pagination.NextButton>
      </Pagination.Content>
    {/snippet}
  </Pagination.Root>
  <p class="text-muted-foreground text-center text-sm">第 {page} 页，共 5 页</p>
</div>
