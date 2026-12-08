<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea/index.js';

  let note = $state('');
</script>

<div class="flex max-w-md flex-col gap-2">
  <Textarea bind:value={note} maxlength={160} aria-label="备注" placeholder="输入简短备注…" />
  <p class="text-muted-foreground text-sm">{note.length} / 160 字</p>
</div>
