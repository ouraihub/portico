<script lang="ts">
 import * as Table from "$lib/components/ui/table/index.js";
 const invoices = [
  {
   invoice: "INV001",
   paymentStatus: "已支付",
   totalAmount: "$250.00",
   paymentMethod: "信用卡",
  },
  {
   invoice: "INV002",
   paymentStatus: "待处理",
   totalAmount: "$150.00",
   paymentMethod: "PayPal",
  },
  {
   invoice: "INV003",
   paymentStatus: "未支付",
   totalAmount: "$350.00",
   paymentMethod: "银行转账",
  },
  {
   invoice: "INV004",
   paymentStatus: "已支付",
   totalAmount: "$450.00",
   paymentMethod: "信用卡",
  },
  {
   invoice: "INV005",
   paymentStatus: "已支付",
   totalAmount: "$550.00",
   paymentMethod: "PayPal",
  },
  {
   invoice: "INV006",
   paymentStatus: "待处理",
   totalAmount: "$200.00",
   paymentMethod: "银行转账",
  },
  {
   invoice: "INV007",
   paymentStatus: "未支付",
   totalAmount: "$300.00",
   paymentMethod: "信用卡",
  },
];
</script>
<Table.Root>
 <Table.Caption>近期账单</Table.Caption>
 <Table.Header>
  <Table.Row>
   <Table.Head class="w-[100px]">账单</Table.Head>
   <Table.Head>状态</Table.Head>
   <Table.Head>方式</Table.Head>
   <Table.Head class="text-end">金额</Table.Head>
  </Table.Row>
 </Table.Header>
 <Table.Body>
  {#each invoices as invoice (invoice)}
   <Table.Row>
    <Table.Cell class="font-medium">{invoice.invoice}</Table.Cell>
    <Table.Cell>{invoice.paymentStatus}</Table.Cell>
    <Table.Cell>{invoice.paymentMethod}</Table.Cell>
    <Table.Cell class="text-end">{invoice.totalAmount}</Table.Cell>
   </Table.Row>
  {/each}
 </Table.Body>
 <Table.Footer>
  <Table.Row>
   <Table.Cell colspan={3}>合计</Table.Cell>
   <Table.Cell class="text-end">$2,500.00</Table.Cell>
  </Table.Row>
 </Table.Footer>
</Table.Root>
