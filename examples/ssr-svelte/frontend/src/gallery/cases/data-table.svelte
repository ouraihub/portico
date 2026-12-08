<script lang="ts">
  import {
    columnFilteringFeature, createFilteredRowModel,
    createSortedRowModel, createTable, filterFn_includesString,
    rowSortingFeature, sortFn_basic, tableFeatures,
  } from '@tanstack/svelte-table';
  import { Button } from '$lib/components/ui/button/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import * as Table from '$lib/components/ui/table/index.js';

  const data = [
    { name: '设计评审', hours: 3 },
    { name: '组件测试', hours: 5 },
    { name: '部署检查', hours: 2 },
  ];
  const features = tableFeatures({
    columnFilteringFeature, rowSortingFeature,
    filteredRowModel: createFilteredRowModel(),
    sortedRowModel: createSortedRowModel(),
    filterFns: { includesString: filterFn_includesString },
    sortFns: { basic: sortFn_basic },
  });
  const table = createTable({ features, data, columns: [
    { accessorKey: 'name', header: '任务', filterFn: 'includesString' },
    { accessorKey: 'hours', header: '工时', sortFn: 'basic' },
  ] });
  const name = table.getColumn('name')!;
  const hours = table.getColumn('hours')!;
</script>

<div class="grid gap-3">
  <Input aria-label="筛选任务" placeholder="按任务名称筛选" oninput={(event) => name.setFilterValue(event.currentTarget.value)} />
  <Table.Root>
    <Table.Header>
      <Table.Row>
        <Table.Head>任务</Table.Head>
        <Table.Head aria-sort={hours.getIsSorted() === 'asc' ? 'ascending' : hours.getIsSorted() === 'desc' ? 'descending' : 'none'}>
          <Button variant="ghost" size="sm" onclick={() => hours.toggleSorting(hours.getIsSorted() === 'asc')}>按工时排序</Button>
        </Table.Head>
      </Table.Row>
    </Table.Header>
    <Table.Body>
      {#each table.getRowModel().rows as row (row.id)}
        <Table.Row>
          <Table.Cell>{row.original.name}</Table.Cell>
          <Table.Cell>{row.original.hours}</Table.Cell>
        </Table.Row>
      {:else}
        <Table.Row><Table.Cell colspan={2}>没有匹配任务</Table.Cell></Table.Row>
      {/each}
    </Table.Body>
  </Table.Root>
</div>
