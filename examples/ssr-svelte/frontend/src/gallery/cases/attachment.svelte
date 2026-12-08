<script lang="ts">
  import FileIcon from '@lucide/svelte/icons/file-text';
  import * as Attachment from '$lib/components/ui/attachment/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let attached = $state(true);
</script>

{#if attached}
  <Attachment.Root class="max-w-sm">
    <Attachment.Media><FileIcon /></Attachment.Media>
    <Attachment.Content>
      <Attachment.Title>会议纪要.txt</Attachment.Title>
      <Attachment.Description>文本文件 · 2 KB</Attachment.Description>
    </Attachment.Content>
    <Attachment.Actions>
      <Attachment.Action aria-label="移除附件" onclick={() => attached = false}>移除</Attachment.Action>
    </Attachment.Actions>
  </Attachment.Root>
{:else}
  <Button variant="outline" onclick={() => attached = true}>重新添加附件</Button>
{/if}
