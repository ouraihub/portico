<script lang="ts">
  import { ScrollArea } from '$lib/components/ui/scroll-area/index.js';

  const updates = ['Connected to local server', 'Loaded theme tokens', 'Rendered gallery shell', 'Hydrated interactive controls', 'Ready for preview'];
</script>

<ScrollArea class="h-32 w-64 rounded-lg border p-3">
  <div class="flex flex-col gap-3 text-sm">
    {#each Array(4) as _, group}
      {#each updates as update}
        <div>{update} {group + 1}</div>
      {/each}
    {/each}
  </div>
</ScrollArea>
