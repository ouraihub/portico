<script lang="ts">
  import { Label } from '$lib/components/ui/label/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
</script>

<div class="flex max-w-sm flex-col gap-2">
  <Label for="gallery-label-input">项目名称</Label>
  <Input id="gallery-label-input" placeholder="输入项目名称" />
</div>
