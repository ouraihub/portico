<script lang="ts">
  import * as NavigationMenu from '$lib/components/ui/navigation-menu/index.js';
</script>

<NavigationMenu.Root>
  <NavigationMenu.List>
    <NavigationMenu.Item>
      <NavigationMenu.Trigger>Learn</NavigationMenu.Trigger>
      <NavigationMenu.Content class="p-3">
        <p class="text-sm font-medium">Read the local guide</p>
        <p class="text-muted-foreground text-sm">A small menu with no external navigation.</p>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item>
      <NavigationMenu.Link href="#case-navigation-menu">Overview</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
