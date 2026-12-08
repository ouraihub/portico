<script lang="ts">
 import BoldIcon from "@lucide/svelte/icons/bold";
 import ItalicIcon from "@lucide/svelte/icons/italic";
 import UnderlineIcon from "@lucide/svelte/icons/underline";
 import * as ToggleGroup from "$lib/components/ui/toggle-group/index.js";
</script>
<ToggleGroup.Root variant="outline" type="multiple">
 <ToggleGroup.Item value="bold" aria-label="切换粗体">
  <BoldIcon />
 </ToggleGroup.Item>
 <ToggleGroup.Item value="italic" aria-label="切换斜体">
  <ItalicIcon />
 </ToggleGroup.Item>
 <ToggleGroup.Item value="underline" aria-label="切换下划线">
  <UnderlineIcon />
 </ToggleGroup.Item>
</ToggleGroup.Root>
