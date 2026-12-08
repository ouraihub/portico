<script lang="ts">
  import FileIcon from '@lucide/svelte/icons/file-text';
  import * as Item from '$lib/components/ui/item/index.js';
  import { Button } from '$lib/components/ui/button/index.js';
  let bookmarked = $state(false);
</script>

<Item.Root variant="outline" class="max-w-md">
  <Item.Media variant="icon"><FileIcon /></Item.Media>
  <Item.Content>
    <Item.Title>部署指南</Item.Title>
    <Item.Description>本地启动与打包步骤</Item.Description>
  </Item.Content>
  <Item.Actions>
    <Button variant="outline" size="sm" aria-pressed={bookmarked} onclick={() => bookmarked = !bookmarked}>
      {bookmarked ? '已收藏' : '收藏'}
    </Button>
  </Item.Actions>
</Item.Root>
