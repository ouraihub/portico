<script lang="ts">
  import * as InputOTP from '$lib/components/ui/input-otp/index.js';

  let value = $state('');
</script>

<div class="flex flex-col gap-3">
  <InputOTP.Root maxlength={6} bind:value aria-label="One-time password">
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell, index (index)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <p class="text-muted-foreground text-sm">Code: {value || 'waiting'}</p>
</div>
