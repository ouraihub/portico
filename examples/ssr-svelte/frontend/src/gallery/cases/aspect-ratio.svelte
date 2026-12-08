<script lang="ts">
  import { AspectRatio } from '$lib/components/ui/aspect-ratio/index.js';
  let ratio = $state(16 / 9);
</script>

<div class="grid max-w-sm gap-3">
  <label>画面比例
    <select bind:value={ratio}>
      <option value={16 / 9}>16:9</option>
      <option value={4 / 3}>4:3</option>
      <option value={1}>1:1</option>
    </select>
  </label>
  <AspectRatio {ratio} class="grid place-items-center rounded-lg bg-muted text-primary">
    <strong>内容预览</strong>
  </AspectRatio>
</div>
