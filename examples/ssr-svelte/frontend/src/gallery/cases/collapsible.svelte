<script lang="ts">
  import * as Collapsible from '$lib/components/ui/collapsible/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
</script>

<Collapsible.Root class="grid max-w-sm gap-2">
  <Collapsible.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" class="w-fit">查看订单明细</Button>
    {/snippet}
  </Collapsible.Trigger>
  <Collapsible.Content class="rounded-md bg-muted p-3">订单 #4189 · 已发货 · 2 件商品</Collapsible.Content>
</Collapsible.Root>
