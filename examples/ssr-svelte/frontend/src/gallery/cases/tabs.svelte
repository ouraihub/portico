<script lang="ts">
  import * as Tabs from '$lib/components/ui/tabs/index.js';
</script>

<Tabs.Root value="overview" class="max-w-lg">
  <Tabs.List>
    <Tabs.Trigger value="overview">概览</Tabs.Trigger>
    <Tabs.Trigger value="activity">动态</Tabs.Trigger>
    <Tabs.Trigger value="settings">设置</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="overview" class="rounded-lg border p-3 text-sm">项目进度和近期任务。</Tabs.Content>
  <Tabs.Content value="activity" class="rounded-lg border p-3 text-sm">最近更新了项目说明。</Tabs.Content>
  <Tabs.Content value="settings" class="rounded-lg border p-3 text-sm">在这里查看项目设置。</Tabs.Content>
</Tabs.Root>
