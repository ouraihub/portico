<script lang="ts">
  import { untrack } from 'svelte';
  import CirclePlus from '@lucide/svelte/icons/circle-plus';
  import X from '@lucide/svelte/icons/x';
  import Star from '@lucide/svelte/icons/star';
  import Zap from '@lucide/svelte/icons/zap';
  import Check from '@lucide/svelte/icons/check';
  import ChevronDown from '@lucide/svelte/icons/chevron-down';
  import CalendarDays from '@lucide/svelte/icons/calendar-days';
  import Tag from '@lucide/svelte/icons/tag';
  import type { Project, Task } from '../model.js';
  import { errorMessage } from '../api.js';
  import { downloadCalendar, workspaceOffset } from './task-reminders.js';
  import { suggestedTags, tagLabel, t } from '../locale.js';

  let { projects, defaults, existing, utcOffsetMinutes, close, save }: {
    projects: Project[];
    defaults?: Pick<Task, 'priority' | 'urgent'>;
    existing?: Task;
    utcOffsetMinutes: number;
    close: () => void;
    save: (task: Omit<Task, 'id' | 'status' | 'revision'>) => Promise<void>;
  } = $props();

  const titleLimit = 200;
  const descriptionLimit = 500;
  let title = $state(untrack(() => existing?.title ?? ''));
  let description = $state(untrack(() => existing?.description ?? ''));
  let tags = $state(untrack(() => existing?.tags?.slice() ?? []));
  let tag = $state('');
  let subtasks = $state(untrack(() => existing?.subtasks?.map(item => ({ ...item })) ?? []));
  let subtask = $state('');
  let dueDate = $state(untrack(() => existing?.dueDate ?? ''));
  let dueTime = $state(untrack(() => existing?.dueTime ?? ''));
  let reminder = $state(untrack(() => String(existing?.reminderMinutes ?? '')));
  const sameSchedule = $derived(existing?.dueDate === dueDate && existing?.dueTime === dueTime && String(existing?.reminderMinutes ?? '') === reminder);
  let submitting = $state(false);
  let error = $state<unknown>();

  function addTag(value: string) {
    const text = value.trim();
    if (text && !tags.includes(text)) tags.push(text);
    tag = '';
  }

  function addSubtask() {
    const text = subtask.trim();
    if (text) subtasks.push({ title: text, completed: false });
    subtask = '';
  }

  async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    if (!title.trim() || submitting) return;
    addTag(tag);
    addSubtask();
    const values = new FormData(event.currentTarget);
    submitting = true;
    error = undefined;
    try {
      await save({
        title: title.trim(), project: String(values.get('project') ?? ''),
        priority: values.get('priority') === 'high' ? 'high' : 'normal', urgent: values.get('urgent') === 'yes',
        dueDate: dueDate || null,
        dueTime: dueDate && dueTime ? dueTime : undefined,
        reminderMinutes: dueDate && dueTime && reminder !== '' ? Number(reminder) : null,
        description: description.trim(), tags: [...tags], subtasks: subtasks.map(item => ({ ...item })),
      });
    } catch (cause) { error = cause; }
    finally { submitting = false; }
  }
</script>

<form class="pw-task-form" onsubmit={submit}>
  <header>
    <h2 id="pw-task-drawer-title"><CirclePlus size={32} aria-hidden="true" />{existing ? $t('编辑任务', 'Edit task') : $t('添加任务', 'Add task')}</h2>
    <button type="button" class="pw-task-drawer-close" aria-label={$t('关闭', 'Close')} onclick={close}><X size={22} aria-hidden="true" /></button>
  </header>
  <div class="pw-task-form-body">
    <label class="pw-task-field"><span>{$t('任务标题', 'Task title')} <span class="pw-task-required" aria-hidden="true">*</span></span>
      <input name="title" placeholder={$t('请输入任务标题…', 'Enter task title…')} bind:value={title} required maxlength={titleLimit} pattern=".*\S.*" />
      <span class="pw-task-counter">{title.length}/{titleLimit}</span>
    </label>
    <label class="pw-task-field pw-task-description"><span>{$t('任务描述', 'Description')}</span>
      <textarea name="description" placeholder={$t('请输入任务描述（可选）…', 'Enter description (optional)…')} bind:value={description} maxlength={descriptionLimit} rows="4"></textarea>
      <span class="pw-task-counter">{description.length}/{descriptionLimit}</span>
    </label>
    <fieldset class="pw-task-dimensions">
      <legend>{$t('重要性与紧急性', 'Importance and urgency')}</legend>
      <div class="pw-task-segment" role="group" aria-labelledby="pw-task-importance">
        <span id="pw-task-importance"><Star size={18} aria-hidden="true" />{$t('重要性', 'Importance')}</span>
        <div>
          <label><input type="radio" name="priority" value="high" checked={(existing ?? defaults)?.priority === 'high'} /><span>{$t('高', 'High')}</span></label>
          <label><input type="radio" name="priority" value="normal" checked={(existing ?? defaults)?.priority !== 'high'} /><span>{$t('普通', 'Normal')}</span></label>
        </div>
      </div>
      <div class="pw-task-segment" role="group" aria-labelledby="pw-task-urgency">
        <span id="pw-task-urgency"><Zap size={18} aria-hidden="true" />{$t('紧急程度', 'Urgency')}</span>
        <div>
          <label><input type="radio" name="urgent" value="yes" checked={(existing ?? defaults)?.urgent === true} /><span>{$t('紧急', 'Urgent')}</span></label>
          <label><input type="radio" name="urgent" value="no" checked={(existing ?? defaults)?.urgent !== true} /><span>{$t('不紧急', 'Not urgent')}</span></label>
        </div>
      </div>
    </fieldset>
    <div class="pw-task-schedule">
      <label class="pw-task-field"><span>{$t('截止日期', 'Due date')}</span><span class="pw-task-field-icon"><CalendarDays size={18} aria-hidden="true" /><input name="dueDate" type="date" bind:value={dueDate} /></span></label>
      <label class="pw-task-field"><span>{$t('截止时间（可选）', 'Due time (optional)')}</span><input name="dueTime" type="time" bind:value={dueTime} disabled={!dueDate} /></label>
      <label class="pw-task-field"><span>{$t('任务提醒', 'Reminder')}</span><select name="reminderMinutes" bind:value={reminder} disabled={!dueDate || !dueTime}>
        <option value="">{$t('不提醒', 'No reminder')}</option><option value="0">{$t('到点', 'At due time')}</option><option value="5">{$t('提前 5 分钟', '5 minutes before')}</option><option value="15">{$t('提前 15 分钟', '15 minutes before')}</option><option value="60">{$t('提前 1 小时', '1 hour before')}</option>
      </select></label>
      <small>{dueDate && dueTime ? $t(`按工作台时区 ${workspaceOffset(utcOffsetMinutes)} 提醒`, `Reminder in workspace timezone ${workspaceOffset(utcOffsetMinutes)}`) : $t('填写日期和时间后可设置定时提醒', 'Set a reminder after entering a date and time')}</small>
    </div>
    {#if existing?.dueAt != null}
      <div class="pw-task-calendar">
        <button type="button" class="wp-secondary-action" disabled={!sameSchedule || submitting} onclick={() => downloadCalendar(existing)}>{$t('加入系统日历 (.ics)', 'Add to system calendar (.ics)')}</button>
        <small>{sameSchedule ? $t('导入日历后请确认通知已开启；改期不会自动同步。', 'Confirm notifications are enabled after importing; rescheduling does not sync automatically.') : $t('请先保存时间和提醒设置，再从任务详情导出。', 'Save time and reminder settings before exporting from task details.')}</small>
      </div>
    {/if}
    <div class="pw-task-field">
      <label for="pw-task-tag">{$t('任务标签', 'Task tags')}</label>
      <div class="pw-task-field-icon"><Tag size={18} aria-hidden="true" />
        <input id="pw-task-tag" placeholder={$t('添加标签…', 'Add tag…')} bind:value={tag} maxlength="24" onkeydown={(event) => {
          if (event.key === 'Enter') { event.preventDefault(); addTag(tag); }
        }} />
      </div>
      <div class="pw-task-tags">
        {#each suggestedTags as preset (preset)}
          <button type="button" aria-pressed={tags.includes(preset)} onclick={() => {
            if (tags.includes(preset)) tags = tags.filter(value => value !== preset);
            else addTag(preset);
          }}>{tagLabel($t, preset)}</button>
        {/each}
        {#each tags.filter(value => !suggestedTags.includes(value)) as value (value)}
          <button type="button" aria-label={$t('移除标签 ', 'Remove tag ') + value} onclick={() => tags = tags.filter(tag => tag !== value)}>{value} ×</button>
        {/each}
      </div>
    </div>
    <div class="pw-task-field">
      <label for="pw-task-subtask">{$t('任务清单（子任务）', 'Subtasks')}</label>
      {#if subtasks.length}
        <ul class="pw-task-subtasks">
          {#each subtasks as value, index}
            <li><span>{value.title}</span><button type="button" aria-label={$t('移除子任务 ', 'Remove subtask ') + value.title} onclick={() => subtasks.splice(index, 1)}><X size={16} aria-hidden="true" /></button></li>
          {/each}
        </ul>
      {/if}
      <div class="pw-task-subtask-input"><input id="pw-task-subtask" placeholder={$t('添加子任务…', 'Add subtask…')} bind:value={subtask} maxlength="80" onkeydown={(event) => {
        if (event.key === 'Enter') { event.preventDefault(); addSubtask(); }
      }} /><button type="button" aria-label={$t('添加子任务', 'Add subtask')} disabled={!subtask.trim()} onclick={addSubtask}><CirclePlus size={18} aria-hidden="true" /></button></div>
    </div>
    <details class="pw-task-options">
      <summary>{$t('更多选项', 'More options')} <ChevronDown size={16} aria-hidden="true" /></summary>
      <label class="pw-task-field"><span>{$t('关联项目', 'Project')}</span><select name="project" value={existing?.project ?? ''}><option value="">{$t('无关联项目', 'No project')}</option>{#each projects as project (project.id)}<option value={project.id}>{project.name}</option>{/each}</select></label>
    </details>
    {#if error}<p class="ws-form-error" role="alert">{errorMessage(error, $t)}</p>{/if}
  </div>
  <footer>
    <button type="button" disabled={submitting} onclick={close}>{$t('取消', 'Cancel')}</button>
    <button type="submit" disabled={submitting}><Check size={18} aria-hidden="true" />{$t('保存任务', 'Save task')}</button>
  </footer>
</form>
