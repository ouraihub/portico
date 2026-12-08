<script lang="ts">
  import * as NavigationMenu from '$lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>指南</NavigationMenu.Trigger>
      <NavigationMenu.Content class="p-3">
        <p class="text-sm font-medium">本地开发</p>
        <p class="text-muted-foreground text-sm">查看示例的启动与构建说明。</p>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="#case-navigation-menu">概览</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
