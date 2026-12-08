<script lang="ts">
 import BookmarkIcon from "@lucide/svelte/icons/bookmark";
 import { Toggle } from "$lib/components/ui/toggle/index.js";
</script>
<Toggle aria-label="切换收藏" size="sm" variant="outline">
 <BookmarkIcon class="group-aria-pressed/toggle:fill-foreground" />
 收藏
</Toggle>
