<script lang="ts">
  import * as Empty from '$lib/components/ui/empty/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let created = $state(false);
</script>

{#if created}
  <p class="rounded-lg border border-border p-6 text-sm" aria-live="polite">项目已创建，开始添加文件吧。</p>
{:else}
  <Empty.Root class="border border-dashed">
    <Empty.Header>
      <Empty.Media variant="icon"><span aria-hidden="true" class="text-2xl">+</span></Empty.Media>
      <Empty.Title>还没有项目</Empty.Title>
      <Empty.Description>创建第一个项目，开始组织你的工作。</Empty.Description>
    </Empty.Header>
    <Empty.Content>
      <Button onclick={() => (created = true)}>创建项目</Button>
      <Button variant="outline" onclick={() => (created = true)}>导入项目</Button>
    </Empty.Content>
  </Empty.Root>
{/if}
