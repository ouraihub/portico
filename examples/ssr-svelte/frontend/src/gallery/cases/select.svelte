<script lang="ts">
  import * as Select from '$lib/components/ui/select/index.js';

  let value = $state('');
  const themes = [{ value: 'light', label: 'Light' }, { value: 'dark', label: 'Dark' }, { value: 'system', label: 'System' }];
</script>

<Select.Root type="single" bind:value>
  <Select.Trigger class="w-40"><Select.Value placeholder="Choose theme" /></Select.Trigger>
  <Select.Content>
    {#each themes as theme}
      <Select.Item value={theme.value} label={theme.label}>{theme.label}</Select.Item>
    {/each}
  </Select.Content>
</Select.Root>
<p class="text-muted-foreground mt-2 text-sm">Theme: {value || 'not selected'}</p>
