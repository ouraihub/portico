<script lang="ts">
  import * as Sidebar from '$lib/components/ui/sidebar/index.js';

  let section = $state('概览');
</script>

<div class="h-56 max-w-lg overflow-hidden rounded-lg border">
  <Sidebar.Provider class="min-h-0 h-full" style="--sidebar-width: 10rem; --sidebar-width-icon: 2rem;">
    <Sidebar.Root collapsible="none" class="relative h-full w-28 shrink-0 border-r sm:w-40">
      <Sidebar.Header class="p-3 font-semibold">工作区</Sidebar.Header>
      <Sidebar.Content class="p-2">
        <Sidebar.Group>
          <Sidebar.GroupLabel>导航</Sidebar.GroupLabel>
          <Sidebar.GroupContent>
            <Sidebar.Menu>
              <Sidebar.MenuItem><Sidebar.MenuButton isActive={section === '概览'} onclick={() => section = '概览'}>概览</Sidebar.MenuButton></Sidebar.MenuItem>
              <Sidebar.MenuItem><Sidebar.MenuButton isActive={section === '项目'} onclick={() => section = '项目'}>项目</Sidebar.MenuButton></Sidebar.MenuItem>
            </Sidebar.Menu>
          </Sidebar.GroupContent>
        </Sidebar.Group>
      </Sidebar.Content>
    </Sidebar.Root>
    <section class="min-w-0 p-3 text-sm" aria-live="polite">当前视图：{section}</section>
  </Sidebar.Provider>
</div>
