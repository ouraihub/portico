<script lang="ts">
  import * as Command from '$lib/components/ui/command/index.js';
  import * as Popover from '$lib/components/ui/popover/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let open = $state(false);
  let selected = $state('');
  const options = ['Design', 'Engineering', 'Marketing', 'Support'];
</script>

<Popover.Root bind:open>
  <Popover.Trigger>
    {#snippet child({ props })}
      <Button {...props} variant="outline" class="w-48 justify-between">{selected || 'Choose team'} <span>⌄</span></Button>
    {/snippet}
  </Popover.Trigger>
  <Popover.Content class="w-48 p-0">
    <Command.Root>
      <Command.Input placeholder="Search teams..." />
      <Command.List>
        <Command.Empty>No team found.</Command.Empty>
        <Command.Group>
          {#each options as option (option)}
            <Command.Item value={option} onSelect={() => { selected = option; open = false; }}>{option}</Command.Item>
          {/each}
        </Command.Group>
      </Command.List>
    </Command.Root>
  </Popover.Content>
</Popover.Root>
