<script lang="ts">
  import { tick } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import NativeSelect from '$lib/components/ui/NativeSelect.svelte';
  import Check from '@lucide/svelte/icons/check';
  import MapPin from '@lucide/svelte/icons/map-pin';
  import Plus from '@lucide/svelte/icons/plus';
  import Tag from '@lucide/svelte/icons/tag';
  import Users from '@lucide/svelte/icons/users';
  import X from '@lucide/svelte/icons/x';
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
  const participantLimit = 20;
  let participants = $state<string[]>([]);
  let scope = $state<'mine' | 'team' | 'shared'>('mine');
  const people = $derived([...new Set(data.people.map(person => person.title.trim()).filter(Boolean))]);

  export function hasDraft() { return dialog?.open || recordSaving; }

  export async function open(action: RecordKind, record?: Entry, date?: string) {
    kind = action;
    editedEntry = record;
    recordError = undefined;
    participants = [];
    scope = 'mine';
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
        const appointment = await api.createAppointment({ date: text('date'), time, endTime: endTime || undefined, title, location: text('location') || undefined, scope, participants });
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

<dialog class="pw-dialog" class:cs-create-dialog={kind === 'schedule'} aria-labelledby="pw-dialog-title" bind:this={dialog} oncancel={(event) => { if (recordSaving) event.preventDefault(); }}>
  {#key recordVersion}
  {#if kind === 'schedule'}
    <form class="cs-create-form" onsubmit={save}>
      <header class="cs-create-head">
        <div><h2 id="pw-dialog-title">{$t('新建日程', 'New event')}</h2><p>{$t('添加新的日程安排，合理规划工作时间', 'Add a schedule entry and plan your work time.')}</p></div>
        <Button variant="ghost" size="icon-sm" disabled={recordSaving} aria-label={$t('关闭', 'Close')} onclick={() => dialog.close()}><X aria-hidden="true" /></Button>
      </header>
      <div class="cs-create-fields">
        <label class="cs-create-field"><strong>{$t('日程名称', 'Event name')} <span aria-hidden="true">*</span></strong><input name="title" required maxlength="200" pattern=".*\S.*" placeholder={$t('请输入日程名称，如：UI 风格评审会议', 'Enter an event name, e.g. Design review')} /></label>
        <label class="cs-create-field"><strong>{$t('日期', 'Date')} <span aria-hidden="true">*</span></strong><input name="date" type="date" required /></label>
        <fieldset class="cs-create-period">
          <legend>{$t('时间段', 'Time range')}</legend>
          <div><label class="cs-create-field">{$t('开始时间', 'Start time')}<input name="time" type="time" required /></label><label class="cs-create-field">{$t('结束时间', 'End time')}<input name="endTime" type="time" /></label></div>
        </fieldset>
        <label class="cs-create-field"><strong>{$t('地点 / 会议链接', 'Location / meeting link')}</strong><span class="cs-create-icon-field"><MapPin size={16} aria-hidden="true" /><input name="location" maxlength="200" placeholder={$t('请输入会议室、地点或线上会议链接', 'Enter a room, location, or meeting link')} /></span></label>
        <div class="cs-create-field">
          <label for="cs-create-scope"><strong>{$t('日程范围', 'Schedule scope')} <span aria-hidden="true">*</span></strong></label>
          <div class="cs-create-icon-field"><Tag size={16} aria-hidden="true" /><NativeSelect id="cs-create-scope" bind:value={scope} required><option value="mine">{$t('我的日程', 'My schedule')}</option><option value="team">{$t('团队日程', 'Team schedule')}</option><option value="shared">{$t('共享日程', 'Shared schedule')}</option></NativeSelect></div>
        </div>
        <div class="cs-create-field">
          <strong id="cs-create-people">{$t('参与人', 'Participants')}</strong>
          <details class="cs-create-people">
            <summary aria-labelledby="cs-create-people cs-create-people-summary">
              {#if participants.length}<span class="cs-create-initials" aria-hidden="true">{#each participants.slice(0, 3) as name (name)}<span>{[...name][0]}</span>{/each}</span>{:else}<Users size={16} aria-hidden="true" />{/if}
              <span id="cs-create-people-summary">{participants.length ? participants.join('、') : $t('选择参会人员（可选）', 'Select participants (optional)')}</span><Plus size={16} aria-hidden="true" />
            </summary>
            <fieldset disabled={recordSaving} aria-labelledby="cs-create-people">
              {#each people as name (name)}<label><input type="checkbox" value={name} bind:group={participants} disabled={participants.length >= participantLimit && !participants.includes(name)} />{name}</label>
              {:else}<p>{$t('请先在「团队协同」添加成员。', 'Add members in Team first.')}</p>{/each}
              {#if participants.length >= participantLimit}<p>{$t('每项日程最多选择 20 位参与人。', 'Select up to 20 participants per event.')}</p>{/if}
            </fieldset>
          </details>
        </div>
        {#if recordError}<p class="ws-form-error" role="alert">{recordError($t)}</p>{/if}
      </div>
      <footer class="cs-create-footer"><Button variant="outline" disabled={recordSaving} onclick={() => dialog.close()}>{$t('取消', 'Cancel')}</Button><Button type="submit" disabled={recordSaving}><Check aria-hidden="true" />{recordSaving ? $t('保存中…', 'Saving…') : $t('保存', 'Save')}</Button></footer>
    </form>
  {:else}
    <form class="pw-form" onsubmit={save}>
      <h2 id="pw-dialog-title">{editedEntry ? $t('编辑记录', 'Edit record') : labels[kind]}</h2>
      <label>{kind === 'people' ? $t('姓名', 'Name') : $t('名称', 'Title')}<input name="title" value={editedEntry?.title ?? ''} required={kind !== 'files'} maxlength="80" pattern=".*\S.*" /></label>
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
      {#if recordError}<p class="ws-form-error" role="alert">{recordError($t)}</p>{/if}
      <div class="pw-actions"><Button variant="outline" disabled={recordSaving} onclick={() => dialog.close()}>{$t('取消', 'Cancel')}</Button><Button type="submit" disabled={recordSaving}>{$t('保存', 'Save')}</Button></div>
    </form>
  {/if}
  {/key}
</dialog>
