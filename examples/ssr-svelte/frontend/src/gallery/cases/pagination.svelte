<script lang="ts">
  import * as Pagination from '$lib/components/ui/pagination/index.js';

  let page = $state(1);
</script>

<div class="flex flex-col gap-3">
  <Pagination.Root count={50} perPage={10} siblingCount={1} bind:page>
    {#snippet children({ pages })}
      <Pagination.Content>
        <Pagination.Previous class="w-9 px-0 sm:w-auto sm:px-3 [&>span]:sr-only sm:[&>span]:not-sr-only" />
        {#each pages as item (item.key)}
          {#if item.type === 'page'}
            <Pagination.Item><Pagination.Link page={item} isActive={item.value === page} size="icon-sm" /></Pagination.Item>
          {:else}
            <Pagination.Ellipsis />
          {/if}
        {/each}
        <Pagination.Next class="w-9 px-0 sm:w-auto sm:px-3 [&>span]:sr-only sm:[&>span]:not-sr-only" />
      </Pagination.Content>
    {/snippet}
  </Pagination.Root>
  <p class="text-muted-foreground text-center text-sm">Page {page} of 5</p>
</div>
