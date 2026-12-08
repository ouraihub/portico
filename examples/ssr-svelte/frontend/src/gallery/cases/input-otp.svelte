<script lang="ts">
  import * as InputOTP from '$lib/components/ui/input-otp/index.js';

  let value = $state('');
</script>

<div class="flex flex-col gap-3">
  <InputOTP.Root maxlength={6} bind:value aria-label="一次性验证码">
    {#snippet children({ cells })}
      <InputOTP.Group>
        {#each cells as cell, index (index)}
          <InputOTP.Slot {cell} />
        {/each}
      </InputOTP.Group>
    {/snippet}
  </InputOTP.Root>
  <p class="text-muted-foreground text-sm">验证码： {value || '等待输入'}</p>
</div>
