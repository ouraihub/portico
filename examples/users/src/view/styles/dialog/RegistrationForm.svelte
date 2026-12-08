<script lang="ts">
  import * as Field from './ui/field/index.js';
  import { Input } from './ui/input/index.js';
  import { Button } from './ui/button/index.js';

  export type FieldName = 'name' | 'email' | 'password';
  let { values, errors, summary }: {
    values: Record<Exclude<FieldName, 'password'>, string>;
    errors: Partial<Record<FieldName, string>>;
    summary: string;
  } = $props();

  const fields = [
    { id: 'name', type: 'text', label: '姓名', autocomplete: 'name', placeholder: '例如：张三' },
    { id: 'email', type: 'email', label: '邮箱', autocomplete: 'email', placeholder: 'name@example.com' },
    { id: 'password', type: 'password', label: '密码', autocomplete: 'new-password', placeholder: '至少 8 个字符' },
  ] as const;
</script>

<form id="users-registration" class="px-5 pb-5" action="/users" method="post">
  <Field.Group class="gap-4">
    {#if summary}
      <p class="rounded-control bg-danger-subtle px-3 py-2 text-sm text-danger" role="alert">{summary}</p>
    {/if}
    {#each fields as field (field.id)}
      {@const issue = errors[field.id]}
      <Field.Field class="gap-1.5" data-invalid={issue ? 'true' : undefined}>
        <Field.Label for={field.id}>{field.label}</Field.Label>
        <Input id={field.id} name={field.id} type={field.type} autocomplete={field.autocomplete}
          placeholder={field.placeholder} required value={field.id === 'password' ? undefined : values[field.id]}
          aria-invalid={issue ? 'true' : undefined} aria-describedby={issue ? `${field.id}-error` : undefined} />
        {#if issue}
          <Field.Error id={`${field.id}-error`}>{issue}</Field.Error>
        {/if}
      </Field.Field>
    {/each}
    <Button type="submit" class="w-full">注册用户</Button>
  </Field.Group>
</form>
