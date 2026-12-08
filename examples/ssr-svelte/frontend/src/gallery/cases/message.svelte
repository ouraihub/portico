<script lang="ts">
  import * as Avatar from '$lib/components/ui/avatar/index.js';
  import * as Message from '$lib/components/ui/message/index.js';
</script>

<div class="grid max-w-sm gap-4">
  <Message.Root>
    <Message.Avatar><Avatar.Root><Avatar.Fallback>林</Avatar.Fallback></Avatar.Root></Message.Avatar>
    <Message.Content>
      <Message.Header>林澄 · 09:20</Message.Header>
      <p>今天的发布说明已更新。</p>
    </Message.Content>
  </Message.Root>
  <Message.Root align="end">
    <Message.Content>
      <p>收到，我来检查变更。</p>
      <Message.Footer>已送达</Message.Footer>
    </Message.Content>
  </Message.Root>
</div>
