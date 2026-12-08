<script lang="ts">
  import * as Field from '$lib/components/ui/field/index.js';
  import { Input } from '$lib/components/ui/input/index.js';

  let email = $state('');
</script>

<Field.Set class="max-w-sm">
  <Field.Legend>Contact details</Field.Legend>
  <Field.Group>
    <Field.Field>
      <Field.Label for="gallery-email">Email address</Field.Label>
      <Input id="gallery-email" type="email" bind:value={email} placeholder="you@example.com" />
      <Field.Description>We only use this for replies.</Field.Description>
    </Field.Field>
  </Field.Group>
</Field.Set>
