<script lang="ts">
  import { Label } from '$lib/components/ui/label/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
</script>

<div class="flex max-w-sm flex-col gap-2">
  <Label for="gallery-label-input">Project name</Label>
  <Input id="gallery-label-input" placeholder="A useful label" />
</div>
