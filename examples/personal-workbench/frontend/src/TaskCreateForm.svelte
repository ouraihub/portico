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
  import type { Project, Task } from './model.js';
  import { errorMessage } from './api.js';

  let { projects, defaults, existing, close, save }: {
    projects: Project[];
    defaults?: Pick<Task, 'priority' | 'urgent'>;
    existing?: Task;
    close: () => void;
    save: (task: Omit<Task, 'id' | 'status'>) => Promise<void>;
  } = $props();

  const suggestedTags = ['技术', '项目', '学习', '工作', '其他'];
  const titleLimit = 200;
  const descriptionLimit = 500;
  let title = $state(untrack(() => existing?.title ?? ''));
  let description = $state(untrack(() => existing?.description ?? ''));
  let tags = $state(untrack(() => existing?.tags?.slice() ?? []));
  let tag = $state('');
  let subtasks = $state(untrack(() => existing?.subtasks?.map(item => ({ ...item })) ?? []));
  let subtask = $state('');
  let submitting = $state(false);
  let error = $state('');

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
    error = '';
    try {
      await save({
        title: title.trim(), project: String(values.get('project') ?? ''),
        priority: values.get('priority') === '高' ? '高' : '普通', urgent: values.get('urgent') === 'yes',
        dueDate: String(values.get('dueDate') ?? '') || null,
        dueTime: values.get('dueDate') ? String(values.get('dueTime') ?? '') || undefined : undefined,
        description: description.trim(), tags: [...tags], subtasks: subtasks.map(item => ({ ...item })),
      });
    } catch (cause) { error = errorMessage(cause); }
    finally { submitting = false; }
  }
</script>

<form class="pw-task-form" onsubmit={submit}>
  <header>
    <h2 id="pw-task-drawer-title"><CirclePlus size={32} aria-hidden="true" />{existing ? '编辑任务' : '添加任务'}</h2>
    <button type="button" class="pw-task-drawer-close" aria-label="关闭" onclick={close}><X size={22} aria-hidden="true" /></button>
  </header>
  <div class="pw-task-form-body">
    <label class="pw-task-field"><span>任务标题 <span class="pw-task-required" aria-hidden="true">*</span></span>
      <input name="title" placeholder="请输入任务标题…" bind:value={title} required maxlength={titleLimit} pattern=".*\S.*" />
      <span class="pw-task-counter">{title.length}/{titleLimit}</span>
    </label>
    <label class="pw-task-field pw-task-description"><span>任务描述</span>
      <textarea name="description" placeholder="请输入任务描述（可选）…" bind:value={description} maxlength={descriptionLimit} rows="4"></textarea>
      <span class="pw-task-counter">{description.length}/{descriptionLimit}</span>
    </label>
    <fieldset class="pw-task-dimensions">
      <legend>重要性 &amp; 紧急性</legend>
      <div class="pw-task-segment" role="group" aria-labelledby="pw-task-importance">
        <span id="pw-task-importance"><Star size={18} aria-hidden="true" />重要性</span>
        <div>
          <label><input type="radio" name="priority" value="高" checked={(existing ?? defaults)?.priority === '高'} /><span>高</span></label>
          <label><input type="radio" name="priority" value="普通" checked={(existing ?? defaults)?.priority !== '高'} /><span>低</span></label>
        </div>
      </div>
      <div class="pw-task-segment" role="group" aria-labelledby="pw-task-urgency">
        <span id="pw-task-urgency"><Zap size={18} aria-hidden="true" />紧急程度</span>
        <div>
          <label><input type="radio" name="urgent" value="yes" checked={(existing ?? defaults)?.urgent === true} /><span>紧急</span></label>
          <label><input type="radio" name="urgent" value="no" checked={(existing ?? defaults)?.urgent !== true} /><span>不紧急</span></label>
        </div>
      </div>
    </fieldset>
    <label class="pw-task-field"><span>截止日期</span><span class="pw-task-field-icon"><CalendarDays size={18} aria-hidden="true" /><input name="dueDate" type="date" value={existing?.dueDate ?? ''} /></span></label>
    <div class="pw-task-field">
      <label for="pw-task-tag">任务标签</label>
      <div class="pw-task-field-icon"><Tag size={18} aria-hidden="true" />
        <input id="pw-task-tag" placeholder="添加标签…" bind:value={tag} maxlength="24" onkeydown={(event) => {
          if (event.key === 'Enter') { event.preventDefault(); addTag(tag); }
        }} />
      </div>
      <div class="pw-task-tags">
        {#each suggestedTags as preset (preset)}
          <button type="button" aria-pressed={tags.includes(preset)} onclick={() => {
            if (tags.includes(preset)) tags = tags.filter(value => value !== preset);
            else addTag(preset);
          }}>{preset}</button>
        {/each}
        {#each tags.filter(value => !suggestedTags.includes(value)) as value (value)}
          <button type="button" aria-label={'移除标签 ' + value} onclick={() => tags = tags.filter(tag => tag !== value)}>{value} ×</button>
        {/each}
      </div>
    </div>
    <div class="pw-task-field">
      <label for="pw-task-subtask">任务清单（子任务）</label>
      {#if subtasks.length}
        <ul class="pw-task-subtasks">
          {#each subtasks as value, index}
            <li><span>{value.title}</span><button type="button" aria-label={'移除子任务 ' + value.title} onclick={() => subtasks.splice(index, 1)}><X size={16} aria-hidden="true" /></button></li>
          {/each}
        </ul>
      {/if}
      <div class="pw-task-subtask-input"><input id="pw-task-subtask" placeholder="添加子任务…" bind:value={subtask} maxlength="80" onkeydown={(event) => {
        if (event.key === 'Enter') { event.preventDefault(); addSubtask(); }
      }} /><button type="button" aria-label="添加子任务" disabled={!subtask.trim()} onclick={addSubtask}><CirclePlus size={18} aria-hidden="true" /></button></div>
    </div>
    <details class="pw-task-options">
      <summary>更多选项 <ChevronDown size={16} aria-hidden="true" /></summary>
      <label class="pw-task-field"><span>截止时间（可选）</span><input name="dueTime" type="time" value={existing?.dueTime ?? ''} /></label>
      <label class="pw-task-field"><span>关联项目</span><select name="project" value={existing?.project ?? ''}><option value="">无关联项目</option>{#each projects as project (project.id)}<option value={project.id}>{project.name}</option>{/each}</select></label>
    </details>
    {#if error}<p class="ws-form-error" role="alert">{error}</p>{/if}
  </div>
  <footer>
    <button type="button" disabled={submitting} onclick={close}>取消</button>
    <button type="submit" disabled={submitting}><Check size={18} aria-hidden="true" />保存任务</button>
  </footer>
</form>
