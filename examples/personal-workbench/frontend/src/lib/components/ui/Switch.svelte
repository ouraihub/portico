<script lang="ts">
  import type { HTMLInputAttributes } from 'svelte/elements';

  let { checked = $bindable(false), ...attributes }: Omit<HTMLInputAttributes, 'type' | 'role'> = $props();
</script>

<span class="pw-switch">
  <input {...attributes} type="checkbox" role="switch" bind:checked />
  <span aria-hidden="true"></span>
</span>
