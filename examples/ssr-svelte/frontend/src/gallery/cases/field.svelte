<script lang="ts">
  import * as Field from '$lib/components/ui/field/index.js';
  import { Input } from '$lib/components/ui/input/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  const id = $props.id();
  const helpId = `${id}-help`;
  const errorId = `${id}-error`;
  let input = $state<HTMLInputElement | null>(null);
  let checked = $state(false);
  let error = $state('');

  function validate(field: HTMLInputElement) {
    if (field.validity.valueMissing) return '请输入邮箱地址。';
    if (field.validity.typeMismatch) return '请输入有效的邮箱地址。';
    return '';
  }
</script>

<form class="grid max-w-sm justify-items-start gap-3" novalidate onsubmit={(event) => {
  event.preventDefault();
  if (!input) return;
  error = validate(input);
  checked = true;
  if (error) input.focus();
}}>
  <Field.Field data-invalid={!!error}>
    <Field.Label for={id}>邮箱地址</Field.Label>
    <Input
      bind:ref={input}
      {id}
      type="email"
      name="email"
      autocomplete="email"
      required
      placeholder="name@example.com"
      aria-invalid={error ? 'true' : undefined}
      aria-describedby={error ? `${helpId} ${errorId}` : helpId}
      oninput={(event) => {
        if (error) error = validate(event.currentTarget);
        checked = false;
      }}
    />
    <Field.Description id={helpId}>用于接收回复。此示例只在浏览器验证。</Field.Description>
    {#if error}<Field.Error id={errorId}>{error}</Field.Error>{/if}
  </Field.Field>
  <Button type="submit">检查邮箱</Button>
  <p role="status" class="text-sm">{checked && !error ? '邮箱格式正确。' : ''}</p>
</form>
