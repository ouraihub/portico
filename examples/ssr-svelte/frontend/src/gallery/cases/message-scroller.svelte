<script lang="ts">
  import * as MessageScroller from '$lib/components/ui/message-scroller/index.js';
  import * as Message from '$lib/components/ui/message/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  let messages = $state(['开始构建', '测试通过', '预览已部署', '资源已打包', '服务已启动', '可以开始验收']);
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
      <MessageScroller.Button size="sm">跳到最新</MessageScroller.Button>
    </MessageScroller.Root>
  </MessageScroller.Provider>
</div>
<Button class="mt-2" variant="outline" onclick={() => messages = [...messages, `更新 ${messages.length + 1}`]}>追加更新</Button>
