<script lang="ts">
  import { tick } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import { api, errorMessage } from '../api.js';
  import { t, type LocalizedMessage } from '../locale.js';
  import type { Entry, WorkspaceData } from '../model.js';

  type RecordKind = 'projects' | 'schedule' | 'files' | 'reviews' | 'notes' | 'people';
  type EntryPanel = Exclude<RecordKind, 'projects' | 'schedule'>;
  let { labels, today, data, onSaved }: {
    labels: Record<RecordKind, string>;
    today: string;
    data: WorkspaceData;
    onSaved: (message: LocalizedMessage) => void;
  } = $props();

  let dialog: HTMLDialogElement;
  const entryPanels = $derived({
    files: $t('分类或来源', 'Category or source'), reviews: $t('结论与后续行动', 'Findings and next steps'), notes: $t('要点与待跟进事项', 'Key points and follow-ups'), people: $t('角色和职责', 'Role and responsibilities'),
  } satisfies Record<EntryPanel, string>);
  let kind = $state<RecordKind>('projects');
  let recordVersion = $state(0);
  let editedEntry = $state<Entry>();
  let recordError = $state<LocalizedMessage>();
  let recordSaving = $state(false);

  export function hasDraft() { return dialog?.open || recordSaving; }

  export async function open(action: RecordKind, record?: Entry, date?: string) {
    kind = action;
    editedEntry = record;
    recordError = undefined;
    recordVersion++;
    await tick();
    const day = dialog.querySelector<HTMLInputElement>('input[name=date]');
    if (day) day.value = date ?? (action === 'schedule' ? today : '');
    dialog.showModal();
  }

  async function save(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    if (recordSaving) return;
    const editor = event.currentTarget;
    const values = new FormData(editor);
    const text = (key: string) => String(values.get(key) ?? '').trim();
    const action = kind;
    const previous = editedEntry;
    const attachment = values.get('file');
    const title = text('title') || (action === 'files' && attachment instanceof File ? attachment.name : '');
    const detail = text('detail');
    if (!title) { recordError = choose => choose('请输入名称或选择文件。', 'Enter a name or choose a file.'); return; }
    recordSaving = true;
    recordError = undefined;
    try {
      if (action === 'projects') {
        const project = await api.createProject({ name: title, detail, dueDate: text('date') || undefined });
        data.projects = [...data.projects, project];
      } else if (action === 'schedule') {
        const time = text('time');
        const endTime = text('endTime');
        if (endTime && endTime <= time) { recordError = choose => choose('结束时间必须晚于开始时间。', 'End time must be after start time.'); return; }
        const scope = text('scope');
        const appointment = await api.createAppointment({ date: text('date'), time, endTime: endTime || undefined, title, location: text('location') || undefined, scope: scope === 'team' || scope === 'shared' ? scope : 'mine' });
        data.schedule = [...data.schedule, appointment].sort((a, b) => a.date.localeCompare(b.date) || a.time.localeCompare(b.time));
      } else {
        let attachmentBase64: string | undefined;
        if (attachment instanceof File && attachment.name) {
          if (attachment.size > 512 * 1024) { recordError = choose => choose('附件不能超过 512 KB。', 'Attachments cannot exceed 512 KiB.'); return; }
          attachmentBase64 = await new Promise<string>((resolve, reject) => { const reader = new FileReader(); reader.onload = () => resolve(String(reader.result).split(',')[1] ?? ''); reader.onerror = () => reject(reader.error); reader.readAsDataURL(attachment); });
        }
        const payload: Record<string, unknown> = { kind: action, title, detail, date: previous?.date ?? today };
        if (action === 'notes') payload.shared = values.has('shared');
        if (action === 'reviews') { payload.completed = values.has('completed'); payload.category = text('category'); }
        if (action === 'files') { payload.category = text('category'); if (attachmentBase64 !== undefined) { payload.attachmentBase64 = attachmentBase64; payload.fileName = attachment instanceof File ? attachment.name : undefined; } }
        const item = previous ? await api.updateEntry(previous.id, payload) : await api.createEntry(payload);
        data[action] = previous ? data[action].map(entry => entry.id === previous.id ? item : entry) : [...data[action], item];
      }
      dialog.close();
      onSaved(choose => choose(`已保存：${title}`, `Saved: ${title}`));
    } catch (cause) { recordError = choose => errorMessage(cause, choose); }
    finally { recordSaving = false; }
  }

</script>

<dialog class="pw-dialog" aria-labelledby="pw-dialog-title" bind:this={dialog} oncancel={(event) => { if (recordSaving) event.preventDefault(); }}>
  {#key recordVersion}
  <form class="pw-form" onsubmit={save}>
    <h2 id="pw-dialog-title">{editedEntry ? $t('编辑记录', 'Edit record') : labels[kind]}</h2>
    <label>{kind === 'people' ? $t('姓名', 'Name') : $t('名称', 'Title')}<input name="title" value={editedEntry?.title ?? ''} required={kind !== 'files'} maxlength="80" pattern=".*\S.*" /></label>
    {#if kind === 'schedule'}
      <label>{$t('日期', 'Date')}<input name="date" type="date" required /></label>
      <label>{$t('开始时间', 'Start time')}<input name="time" type="time" required /></label>
      <label>{$t('结束时间', 'End time')}<input name="endTime" type="time" /></label>
      <label>{$t('地点', 'Location')}<input name="location" maxlength="80" /></label>
      <label>{$t('日程范围', 'Calendar category')}<select name="scope"><option value="mine">{$t('我的日程', 'Personal')}</option><option value="team">{$t('团队日程', 'Team')}</option><option value="shared">{$t('共享日程', 'Shared')}</option></select></label>
    {:else}
      <label>{kind === 'projects' ? $t('项目说明', 'Project description') : entryPanels[kind]}<textarea name="detail" maxlength="500" rows="3" value={editedEntry?.detail ?? ''}></textarea></label>
      {#if kind === 'projects'}<label>{$t('截止日期', 'Due date')}<input name="date" type="date" /></label>{/if}
      {#if kind === 'files'}
        <label>{$t('类型', 'Type')}<select name="category" value={editedEntry?.category ?? '文档'}>{#each [['文档', 'Documents'], ['图片', 'Images'], ['代码', 'Code'], ['其他', 'Other']] as [value, label] (value)}<option {value}>{$t(value, label)}</option>{/each}</select></label>
        <label>{$t('本地附件（最多 512 KB）', 'Attachment (up to 512 KiB)')}<input name="file" type="file" /></label>
      {:else if kind === 'reviews'}
        <label>{$t('复盘类型', 'Review type')}<select name="category" value={editedEntry?.category ?? '项目复盘'}>{#each [['项目复盘', 'Project review'], ['团队复盘', 'Team review'], ['个人复盘', 'Personal review']] as [value, label] (value)}<option {value}>{$t(value, label)}</option>{/each}</select></label>
        <label class="pw-check"><input type="checkbox" name="completed" checked={editedEntry?.completed} />{$t('已完成', 'Completed')}</label>
      {:else if kind === 'notes'}
        <label class="pw-check"><input type="checkbox" name="shared" checked={editedEntry?.shared} />{$t('团队共享', 'Team category')}</label>
      {/if}
    {/if}
    {#if recordError}<p class="ws-form-error" role="alert">{recordError($t)}</p>{/if}
    <div class="pw-actions"><Button variant="outline" disabled={recordSaving} onclick={() => dialog.close()}>{$t('取消', 'Cancel')}</Button><Button type="submit" disabled={recordSaving}>{$t('保存', 'Save')}</Button></div>
  </form>
  {/key}
</dialog>
