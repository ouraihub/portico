<script lang="ts">
  import * as Table from './ui/table/index.js';
  import { Button } from './ui/button/index.js';

  export type Row = { id: string; name: string; email: string; href: string; linkId: string };
  let { rows }: { rows: Row[] } = $props();
</script>

<Table.Root class="records" aria-labelledby="list-heading">
  <Table.Header>
    <Table.Row>
      <Table.Head scope="col">ID</Table.Head>
      <Table.Head scope="col">姓名</Table.Head>
      <Table.Head scope="col">邮箱</Table.Head>
      <Table.Head scope="col">操作</Table.Head>
    </Table.Row>
  </Table.Header>
  <Table.Body>
    {#each rows as user (user.id)}
      <Table.Row>
        <Table.Cell>{user.id}</Table.Cell>
        <Table.Cell class="whitespace-normal">{user.name}</Table.Cell>
        <Table.Cell class="whitespace-normal">{user.email}</Table.Cell>
        <Table.Cell>
          <Button variant="destructive" size="sm" id={user.linkId} href={user.href}
            data-delete-name={user.name} aria-label={'删除 ' + user.name}>删除</Button>
        </Table.Cell>
      </Table.Row>
    {/each}
  </Table.Body>
</Table.Root>
