<script lang="ts" generics="Value extends string | number">
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import type { HTMLSelectAttributes } from 'svelte/elements';

  let { value = $bindable(), children, ...attributes }: Omit<HTMLSelectAttributes, 'value'> & { value: Value } = $props();
</script>

<span class="pw-select">
  <select {...attributes} bind:value>{@render children?.()}</select>
  <ChevronDown aria-hidden="true" />
</span>
