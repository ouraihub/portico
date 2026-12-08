<script lang="ts">
  import * as MessageScroller from '$lib/components/ui/message-scroller/index.js';
  import * as Message from '$lib/components/ui/message/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  let messages = $state(['Build started', 'Tests passed', 'Preview deployed', 'Assets bundled', 'Server listening', 'Ready for review']);
</script>

<div style="height:12rem">
  <MessageScroller.Provider autoScroll>
    <MessageScroller.Root>
      <MessageScroller.Viewport>
        <MessageScroller.Content>
          {#each messages as text, index (index)}
            <MessageScroller.Item messageId={`message-${index}`} scrollAnchor={index === messages.length - 1}>
              <Message.Root><Message.Content>{text}</Message.Content></Message.Root>
            </MessageScroller.Item>
          {/each}
        </MessageScroller.Content>
      </MessageScroller.Viewport>
      <MessageScroller.Button />
    </MessageScroller.Root>
  </MessageScroller.Provider>
</div>
<Button class="mt-2" variant="outline" onclick={() => messages = [...messages, `Update ${messages.length + 1}`]}>Add update</Button>
