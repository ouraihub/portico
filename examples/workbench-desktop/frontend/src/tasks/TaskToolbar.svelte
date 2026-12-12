<script lang="ts">
  import Search from '@lucide/svelte/icons/search';
  import AppearanceControls from '../lib/components/AppearanceControls.svelte';
  import TaskAvatar from '../lib/components/TaskAvatar.svelte';
  import type { Snippet } from 'svelte';
  import { t } from '../locale.js';

  let { workspace = false, query = $bindable(''), searchChanged, reminderBell }: {
    workspace?: boolean;
    query?: string;
    searchChanged?: () => void;
    reminderBell: Snippet;
  } = $props();
</script>

<label class="tl-search"><Search size={20} aria-hidden="true" /><input type="search"
  aria-label={workspace ? $t('搜索工作台', 'Search workbench') : $t('搜索任务', 'Search tasks')}
  placeholder={workspace ? $t('搜索工作台…', 'Search workbench…') : $t('搜索任务…', 'Search tasks…')}
  bind:value={query} oninput={searchChanged} /></label>
{@render reminderBell()}
<button type="button" class="tl-profile" aria-label={$t('外观设置', 'Appearance')} popovertarget="tl-appearance"><TaskAvatar /></button>
<div id="tl-appearance" popover class="tl-popover"><AppearanceControls /></div>
