<script lang="ts">
  import * as InputGroup from '$lib/components/ui/input-group/index.js';

  let query = $state('');
</script>

<div class="max-w-sm">
  <InputGroup.Root>
    <InputGroup.Input bind:value={query} placeholder="Search projects" />
    <InputGroup.Button aria-label="Search" onclick={() => (query = query.trim())}>⌕</InputGroup.Button>
  </InputGroup.Root>
  <p class="text-muted-foreground mt-2 text-sm">{query ? `Searching for ${query}` : 'Type a project name.'}</p>
</div>
