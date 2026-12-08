<script lang="ts">
  import * as CodeBlock from '$lib/components/ui/code-block/index.js';
  const code = `const greeting = 'Hello, Zig';
console.log(greeting);`;
</script>

<CodeBlock.Root>
  <CodeBlock.Header>
    <CodeBlock.Title>greeting.ts</CodeBlock.Title>
    <CodeBlock.Actions><CodeBlock.CopyButton value={code} aria-label="复制示例代码" /></CodeBlock.Actions>
  </CodeBlock.Header>
  <CodeBlock.Content code={code} lineNumbers />
</CodeBlock.Root>
