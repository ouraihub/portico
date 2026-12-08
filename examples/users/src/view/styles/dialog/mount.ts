import { mount } from 'svelte';
import DeleteDialog from './DeleteDialog.svelte';
import RegistrationForm, { type FieldName } from './RegistrationForm.svelte';
import UsersTable, { type Row } from './UsersTable.svelte';

const ssrTable = document.querySelector<HTMLTableElement>('#users-table');
if (ssrTable) {
  const rows: Row[] = [];
  for (const row of ssrTable.querySelectorAll<HTMLTableRowElement>('tbody tr')) {
    const link = row.querySelector<HTMLAnchorElement>('a[data-delete-name]')!;
    rows.push({
      id: row.cells[0].textContent!,
      name: row.cells[1].textContent!,
      email: row.cells[2].textContent!,
      href: link.href,
      linkId: link.id,
    });
  }
  if (!ssrTable.contains(document.activeElement)) {
    const target = document.createElement('div');
    mount(UsersTable, { target, props: { rows } });
    ssrTable.replaceWith(target);
  }
  mount(DeleteDialog, { target: document.getElementById('delete-dialog')! });
}

const ssrForm = document.querySelector<HTMLFormElement>('#users-registration');
const fields = ['name', 'email', 'password'] as const;
if (ssrForm && !ssrForm.contains(document.activeElement) && fields.every(field => {
  const input = ssrForm.elements.namedItem(field) as HTMLInputElement;
  return input.value === input.defaultValue;
})) {
  // Leave an already-edited form intact; never copy the password into props.
  const errors: Partial<Record<FieldName, string>> = {};
  for (const field of fields) {
    const issue = ssrForm.querySelector(`#${field}-error`);
    if (issue) errors[field] = issue.textContent!;
  }
  const target = document.createElement('div');
  mount(RegistrationForm, { target, props: {
    values: {
      name: (ssrForm.elements.namedItem('name') as HTMLInputElement).defaultValue,
      email: (ssrForm.elements.namedItem('email') as HTMLInputElement).defaultValue,
    },
    errors,
    summary: ssrForm.querySelector('[role=alert]')?.textContent ?? '',
  } });
  ssrForm.replaceWith(target);
}
