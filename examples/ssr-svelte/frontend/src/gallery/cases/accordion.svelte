<script lang="ts">
  import * as Accordion from '$lib/components/ui/accordion/index.js';
</script>

<Accordion.Root type="single" class="max-w-lg">
  <Accordion.Item value="rendering">
    <Accordion.Trigger>How does SSR help?</Accordion.Trigger>
    <Accordion.Content>Initial HTML arrives from Zig, then Svelte adds local interaction.</Accordion.Content>
  </Accordion.Item>
  <Accordion.Item value="theme">
    <Accordion.Trigger>Can I change the theme?</Accordion.Trigger>
    <Accordion.Content>Use the shared appearance controls; every demo follows the same tokens.</Accordion.Content>
  </Accordion.Item>
</Accordion.Root>
