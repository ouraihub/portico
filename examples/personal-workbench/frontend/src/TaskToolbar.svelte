<script lang="ts">
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import ClipboardCheck from '@lucide/svelte/icons/clipboard-check';
  import LayoutGrid from '@lucide/svelte/icons/layout-grid';
  import List from '@lucide/svelte/icons/list';
  import Search from '@lucide/svelte/icons/search';
  import AppearanceControls from './AppearanceControls.svelte';
  import TaskAvatar from './TaskAvatar.svelte';
  import type { Snippet } from 'svelte';
  import { t } from './locale.js';

  let { dashboard = false, query = $bindable(''), searchChanged, reminderBell }: {
    dashboard?: boolean;
    query?: string;
    searchChanged?: () => void;
    reminderBell: Snippet;
  } = $props();
</script>

<header class="tl-top">
  <nav aria-label={$t('任务视图', 'Task views')}>
    <a href="#board?view=status"><ClipboardCheck size={23} aria-hidden="true" />{$t('任务看板', 'Task board')}</a>
    <a href="#board"><LayoutGrid size={23} aria-hidden="true" />{$t('重要·紧急矩阵', 'Urgent/important matrix')}</a>
    {#if dashboard}
      <a href="#today" aria-current="page"><CalendarDays size={23} aria-hidden="true" />{$t('今日工作台', "Today's workspace")}</a>
    {:else}
      <a href="#tasks" aria-current="page"><List size={23} aria-hidden="true" />{$t('任务清单', 'Task list')}</a>
    {/if}
    <a href="#calendar"><CalendarDays size={23} aria-hidden="true" />{$t('日历视图', 'Calendar')}</a>
  </nav>
  <div class="tl-top-actions">
    <label class="tl-search"><Search size={21} aria-hidden="true" /><input type="search" aria-label={$t('搜索任务', 'Search tasks')} placeholder={$t('搜索任务…', 'Search tasks…')} bind:value={query} oninput={searchChanged} /></label>
    {@render reminderBell()}
    <button type="button" class="tl-profile" aria-label={$t('外观设置', 'Appearance settings')} popovertarget="tl-appearance"><TaskAvatar /></button>
    <div id="tl-appearance" popover class="tl-popover"><AppearanceControls /></div>
  </div>
</header>
