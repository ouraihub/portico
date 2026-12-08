<script lang="ts">
  import { Textarea } from '$lib/components/ui/textarea/index.js';

  let note = $state('');
</script>

<div class="flex max-w-md flex-col gap-2">
  <Textarea bind:value={note} maxlength={160} aria-label="Note" placeholder="Write a short note..." />
  <p class="text-muted-foreground text-sm">{note.length}/160 characters</p>
</div>
