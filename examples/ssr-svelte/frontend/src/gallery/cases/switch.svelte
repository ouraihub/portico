<script lang="ts">
  import { Label } from '$lib/components/ui/label/index.js';
  import { Switch } from '$lib/components/ui/switch/index.js';

  let enabled = $state(true);
</script>

<div class="flex items-center gap-3">
  <Switch id="gallery-switch" bind:checked={enabled} />
  <Label for="gallery-switch">Auto-save changes</Label>
  <span class="text-muted-foreground text-sm">{enabled ? 'On' : 'Off'}</span>
</div>
