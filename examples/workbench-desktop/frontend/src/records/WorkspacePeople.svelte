<script lang="ts">
  import type { Entry, TeamMessage } from '../model.js';
  import { api, errorMessage } from '../api.js';
  import { language, t } from '../locale.js';

  let { people, files, messages, query, send, toggleLike, messagesEnabled = true }: {
    people: Entry[]; files: Entry[]; messages: TeamMessage[]; query: string;
    send: (text: string) => Promise<void>; toggleLike: (id: string) => void; messagesEnabled?: boolean;
  } = $props();

  const tabs = $derived([
    { id: 'discussion', label: $t('讨论', 'Discussion') },
    { id: 'notifications', label: $t('通知', 'Notifications') },
    { id: 'files', label: $t('文件', 'Files') },
  ] as const);
  let tab = $state<typeof tabs[number]['id']>('discussion');
  let draft = $state('');
  let sending = $state(false);
  let downloading = $state(false);
  let downloadFailure = $state<{ cause: unknown }>();

  async function download(file: Entry) {
    if (downloading) return;
    downloading = true;
    downloadFailure = undefined;
    try { await api.downloadAttachment(file.id, file.fileName || file.title); }
    catch (cause) { downloadFailure = { cause }; }
    finally { downloading = false; }
  }
  let failure = $state<{ cause: unknown } | undefined>();
  const error = $derived(failure ? errorMessage(failure.cause, $t) : '');
  const search = $derived(query.trim().toLocaleLowerCase());
  const visibleMessages = $derived(messages.filter(item => !search || `${item.author} ${item.text}`.toLocaleLowerCase().includes(search)));
  const visiblePeople = $derived(people.filter(item => !search || `${item.title} ${item.detail}`.toLocaleLowerCase().includes(search)));
  const visibleFiles = $derived(files.filter(item => !search || `${item.title} ${item.detail} ${item.fileName ?? ''}`.toLocaleLowerCase().includes(search)));
  const timeFormat = $derived(new Intl.DateTimeFormat($language, { dateStyle: 'medium', timeStyle: 'short' }));
  const dateFormat = $derived(new Intl.DateTimeFormat($language, { dateStyle: 'medium' }));
  const countFormat = $derived(new Intl.NumberFormat($language));
  const dateOnlyPattern = /^\d{4}-\d{2}-\d{2}$/;
  function dateFor(value: string) {
    if (dateOnlyPattern.test(value)) {
      const [year, month, day] = value.split('-').map(Number);
      return new Date(year, month - 1, day);
    }
    const date = new Date(value);
    return Number.isNaN(date.getTime()) ? null : date;
  }
  function timeLabel(value: string) {
    const date = dateFor(value);
    return date ? (dateOnlyPattern.test(value) ? dateFormat : timeFormat).format(date) : value;
  }
  function notification(value: { id: string; label: string; detail: string; at: string }) {
    const date = dateFor(value.at);
    return { ...value, labelTime: timeLabel(value.at), datetime: value.at, timestamp: date?.getTime() ?? 0 };
  }
  const notifications = $derived([
    ...people.map(item => notification({ id: `person-${item.id}`, label: $t('成员记录', 'Member record'), detail: `${item.title} · ${item.detail}`, at: item.date ?? '' })),
    ...(messagesEnabled ? messages.map(item => notification({ id: `message-${item.id}`, label: $t('讨论消息', 'Discussion message'), detail: $t(`${item.author}：${item.text}`, `${item.author}: ${item.text}`), at: item.at })) : []),
    ...files.map(item => notification({ id: `file-${item.id}`, label: $t('文件归档', 'Archived file'), detail: item.title, at: item.date ?? '' })),
  ].filter(item => !search || `${item.label} ${item.detail}`.toLocaleLowerCase().includes(search)).sort((a, b) => b.timestamp - a.timestamp));

  function fileCategoryLabel(category: string | undefined) {
    switch (category) {
      case '文档': return $t('文档', 'Documents');
      case '图片': return $t('图片', 'Images');
      case '代码': return $t('代码', 'Code');
      case '其他': return $t('其他', 'Other');
      default: return category ?? $t('工作区记录', 'Workspace record');
    }
  }
  const memberCount = $derived(countFormat.format(visiblePeople.length));
  const messageCount = $derived(countFormat.format(visibleMessages.length));
  const fileCount = $derived(countFormat.format(visibleFiles.length));

  async function sendMessage(event: SubmitEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    sending = true;
    failure = undefined;
    try { await send(text); if (draft.trim() === text) draft = ''; }
    catch (cause) { failure = { cause }; }
    finally { sending = false; }
  }

  function avatarHue(name: string) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return Math.abs(hash) % 360;
  }
</script>

<div class="wp-people">
  <nav class="wp-tabs" aria-label={$t('团队协同分区', 'Team collaboration sections')}>
    {#each tabs as item (item.id)}
      <button type="button" aria-pressed={tab === item.id} class:active={tab === item.id} onclick={() => tab = item.id}>{item.label}</button>
    {/each}
  </nav>

  {#if tab === 'discussion'}
    <section class="wp-content" aria-label={$t('团队讨论', 'Team discussion')}>
      <div class="wp-list-head"><h2>{$t('团队讨论', 'Team discussion')}</h2><span>{$t(`${memberCount} 位成员 · ${messageCount} 条消息`, `${memberCount} ${visiblePeople.length === 1 ? 'member' : 'members'} · ${messageCount} ${visibleMessages.length === 1 ? 'message' : 'messages'}`)}</span></div>
      {#if visibleMessages.length}
        <ul class="wp-messages">
          {#each visibleMessages as message (message.id)}
            <li><span class="wp-avatar" aria-hidden="true" style:--wp-avatar-hue={avatarHue(message.author)}>{message.author.slice(0, 1)}</span><div class="wp-message-body"><header><strong>{message.author}</strong><time datetime={message.at}>{timeLabel(message.at)}</time></header><p>{message.text}</p><button type="button" class:liked={message.liked} aria-pressed={!!message.liked} aria-label={message.liked ? $t('取消点赞', 'Unlike') : $t('点赞', 'Like')} onclick={() => toggleLike(message.id)}>♥ {message.liked ? $t('已赞', 'Liked') : $t('点赞', 'Like')}</button></div></li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">{$t('还没有讨论消息，发出第一条消息吧。', 'No messages yet. Start the conversation.')}</p>{/if}
      <form class="wp-composer" onsubmit={sendMessage}><label for="wp-message">{$t('发送讨论消息', 'Send a discussion message')}</label><textarea id="wp-message" bind:value={draft} rows="3" maxlength="2000" placeholder={$t('写下消息…', 'Write a message…')}></textarea>{#if error}<p class="ws-form-error" role="alert">{error}</p>{/if}<div><span>{countFormat.format(draft.length)}/{countFormat.format(2000)}</span><button type="submit" disabled={sending || !draft.trim()}>{$t('发送消息', 'Send message')}</button></div></form>
    </section>
  {:else if tab === 'notifications'}
    <section class="wp-content" aria-label={$t('团队通知', 'Team notifications')}>
      <div class="wp-list-head"><h2>{$t('团队动态', 'Team activity')}</h2><span>{$t('来自本地成员、消息与文件记录', 'From local member, message, and file records')}</span></div>
      {#if notifications.length}
        <ul class="wp-notifications">
          {#each notifications as item (item.id)}
            <li><span class="wp-notice-mark" aria-hidden="true">•</span><div><strong>{item.label}</strong><p>{item.detail}</p></div>{#if item.at}<time datetime={item.datetime}>{item.labelTime}</time>{/if}</li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">{$t('暂无团队动态', 'No team activity yet')}</p>{/if}
    </section>
  {:else}
    <section class="wp-content" aria-label={$t('团队文件', 'Team files')}>
      <div class="wp-list-head"><h2>{$t('共享文件', 'Shared files')}</h2><span>{$t(`${fileCount} 份`, `${fileCount} ${visibleFiles.length === 1 ? 'file' : 'files'}`)}</span></div>
      {#if downloadFailure}<p class="ws-form-error" role="alert">{errorMessage(downloadFailure.cause, $t)}</p>{/if}
      {#if visibleFiles.length}
        <ul class="wp-files">
          {#each visibleFiles as file (file.id)}
            <li><span aria-hidden="true">▤</span><div><strong>{file.title}</strong><p>{file.fileName ?? fileCategoryLabel(file.category)} · {#if file.date}<time datetime={file.date}>{timeLabel(file.date)}</time>{:else}{$t('未记录日期', 'No date recorded')}{/if}</p><p>{file.detail}</p></div>{#if file.hasAttachment}<button type="button" disabled={downloading} onclick={() => download(file)}>{$t('下载', 'Download')}</button>{/if}</li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">{$t('暂无匹配文件', 'No matching files')}</p>{/if}
    </section>
  {/if}
</div>
