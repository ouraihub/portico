<script lang="ts">
  import * as Alert from '$lib/components/ui/alert/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let dismissed = $state(false);
</script>

{#if !dismissed}
  <Alert.Root class="max-w-md">
    <Alert.Title>同步已完成</Alert.Title>
    <Alert.Description>所有本地更改都已保存，可以安全关闭此页面。</Alert.Description>
    <Alert.Action><Button variant="outline" size="sm" onclick={() => (dismissed = true)}>知道了</Button></Alert.Action>
  </Alert.Root>
{:else}
  <p class="text-sm text-muted-foreground">提示已关闭。</p>
{/if}
