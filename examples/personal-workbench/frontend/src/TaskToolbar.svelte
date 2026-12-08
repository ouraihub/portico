<script lang="ts">
  import Bell from '@lucide/svelte/icons/bell';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import List from '@lucide/svelte/icons/list';
  import Search from '@lucide/svelte/icons/search';
  import AppearanceControls from './AppearanceControls.svelte';
  import TaskAvatar from './TaskAvatar.svelte';
  import type { Task } from './model.js';

  let { dashboard = false, tasks, today, query = $bindable(''), searchChanged, reveal, remindersEnabled = true }: {
    dashboard?: boolean;
    tasks: Task[];
    today: string;
    query?: string;
    searchChanged?: () => void;
    reveal: (id: string) => void;
    remindersEnabled?: boolean;
  } = $props();
  let reminderPanel: HTMLElement;
  const reminders = $derived(remindersEnabled ? tasks.filter(task => task.status !== '已完成' && task.dueDate && task.dueDate <= today) : []);
</script>

<header class="tl-top">
  <nav aria-label="任务视图">
    <a href="#board?view=status"><ClipboardCheck size={23} aria-hidden="true" />任务看板</a>
    <a href="#board"><LayoutGrid size={23} aria-hidden="true" />重要·紧急矩阵</a>
    {#if dashboard}
      <a href="#today" aria-current="page"><CalendarDays size={23} aria-hidden="true" />今日工作台</a>
    {:else}
      <a href="#tasks" aria-current="page"><List size={23} aria-hidden="true" />任务清单</a>
    {/if}
    <a href="#calendar"><CalendarDays size={23} aria-hidden="true" />日历视图</a>
  </nav>
  <div class="tl-top-actions">
    <label class="tl-search"><Search size={21} aria-hidden="true" /><input type="search" aria-label="搜索任务" placeholder="搜索任务…" bind:value={query} oninput={searchChanged} /></label>
    <button type="button" class="tl-bell" aria-label={`截止提醒 ${reminders.length} 项`} popovertarget="tl-reminders"><Bell size={24} aria-hidden="true" />{#if reminders.length}<sup>{reminders.length}</sup>{/if}</button>
    <div id="tl-reminders" popover class="tl-popover" bind:this={reminderPanel}>
      <h2>截止提醒</h2>
      {#each reminders as task (task.id)}
        <button type="button" onclick={() => { reminderPanel.hidePopover(); reveal(task.id); }}>{task.title}</button>
      {:else}<p>{remindersEnabled ? '暂无到期任务' : '任务提醒已关闭'}</p>{/each}
    </div>
    <button type="button" class="tl-profile" aria-label="外观设置" popovertarget="tl-appearance"><TaskAvatar /></button>
    <div id="tl-appearance" popover class="tl-popover"><AppearanceControls /></div>
  </div>
</header>
