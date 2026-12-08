<script lang="ts">
  import * as Trace from '$lib/components/ui/trace/index.js';
  import * as CodeBlock from '$lib/components/ui/code-block/index.js';
  const output = '$ zig build\nBuild succeeded';
</script>

<Trace.Root>
  <Trace.Collapsible open>
    <Trace.CollapsibleTrigger>
      <Trace.Line status="running"><Trace.Title>Run zig build</Trace.Title></Trace.Line>
    </Trace.CollapsibleTrigger>
    <Trace.CollapsibleContent><CodeBlock.Root size="sm"><CodeBlock.Content wrap code={output} /></CodeBlock.Root></Trace.CollapsibleContent>
  </Trace.Collapsible>
  <Trace.Line status="pending"><Trace.Title>Waiting for preview</Trace.Title></Trace.Line>
</Trace.Root>
