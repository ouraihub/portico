<script lang="ts">
  import Bell from '@lucide/svelte/icons/bell';
  import { SvelteSet } from 'svelte/reactivity';
  import { Button } from '$lib/components/ui/button/index.js';
  import type { Task } from '../model.js';
  import { reminderKey } from './task-reminders.js';
  import { t, type LocalizedMessage } from '../locale.js';

  let { dueTasks, openedAt, acknowledging, error, acknowledge, view }: {
    dueTasks: Task[];
    openedAt: number | undefined;
    acknowledging: boolean;
    error: LocalizedMessage | undefined;
    acknowledge: (task: Task) => void;
    view: (task: Task) => void;
  } = $props();

  let dialog = $state<HTMLDialogElement>();
  const shown = new Set<string>();
  const active = new SvelteSet<string>();
  const tasks = $derived(dueTasks.filter(task => active.has(reminderKey(task))));

  $effect(() => {
    const element = dialog;
    const start = openedAt;
    const due = dueTasks;
    if (!element || start === undefined) return;
    if (element.open && !tasks.length) element.close();
    if (document.hidden || !document.hasFocus()) return;

    // Keep observing dueTasks while the user finishes editing.
    if (!element.open && document.querySelector('dialog[open], :popover-open, :is(input, textarea, select, [contenteditable]:not([contenteditable="false"])):focus')) return;
    const newTasks = due.filter(task => task.dueAt! > start && !shown.has(reminderKey(task)));
    if (!newTasks.length) return;

    if (!element.open) active.clear();
    for (const task of newTasks) {
      const key = reminderKey(task);
      shown.add(key);
      active.add(key);
    }
    if (!element.open) element.showModal();
  });
</script>

<dialog class="pw-dialog pw-due-dialog" aria-labelledby="pw-due-dialog-title" bind:this={dialog}>
  <header class="pw-reminder-message">
    <span class="pw-reminder-icon"><Bell size={22} aria-hidden="true" /></span>
    <h2 id="pw-due-dialog-title">{$t('任务时间到了', 'Tasks due now')}</h2>
  </header>
  <ul class="pw-due-dialog-list">
    {#each tasks as task (reminderKey(task))}
      <li>
        <p><strong>{task.title}</strong><time datetime={`${task.dueDate}T${task.dueTime}`}>{task.dueTime}</time></p>
        <div class="pw-reminder-actions">
          <Button variant="outline" aria-label={$t(`查看任务：${task.title}`, `View task: ${task.title}`)} onclick={() => { dialog?.close(); view(task); }}>{$t('查看任务', 'View task')}</Button>
          <Button disabled={acknowledging} aria-label={$t(`确认提醒：${task.title}`, `Acknowledge: ${task.title}`)} onclick={() => acknowledge(task)}>{$t('知道了', 'Got it')}</Button>
        </div>
      </li>
    {/each}
  </ul>
  {#if error}<p class="ws-form-error" role="alert">{error($t)}</p>{/if}
  <footer><Button variant="ghost" onclick={() => dialog?.close()}>{$t('稍后处理', 'Later')}</Button></footer>
</dialog>
