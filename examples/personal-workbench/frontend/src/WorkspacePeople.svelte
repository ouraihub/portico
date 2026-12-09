<script lang="ts">
  import type { Entry, TeamMessage } from './model.js';
  import { api, errorMessage } from './api.js';

  let { people, files, messages, owner, query, send, toggleLike, messagesEnabled = true }: {
    people: Entry[]; files: Entry[]; messages: TeamMessage[]; owner: string; query: string;
    send: (text: string) => Promise<void>; toggleLike: (id: string) => void; messagesEnabled?: boolean;
  } = $props();

  const tabs = ['讨论', '通知', '文件'] as const;
  let tab = $state<'讨论' | '通知' | '文件'>('讨论');
  let draft = $state('');
  let sending = $state(false);
  let error = $state('');
  const search = $derived(query.trim().toLocaleLowerCase());
  const visibleMessages = $derived(messages.filter(item => !search || `${item.author} ${item.text}`.toLocaleLowerCase().includes(search)));
  const visiblePeople = $derived(people.filter(item => !search || `${item.title} ${item.detail}`.toLocaleLowerCase().includes(search)));
  const visibleFiles = $derived(files.filter(item => !search || `${item.title} ${item.detail} ${item.fileName ?? ''}`.toLocaleLowerCase().includes(search)));
  const timeFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium', timeStyle: 'short' });
  const dateFormat = new Intl.DateTimeFormat('zh-CN', { dateStyle: 'medium' });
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
    ...people.map(item => notification({ id: `person-${item.id}`, label: '成员记录', detail: `${item.title} · ${item.detail}`, at: item.date ?? '' })),
    ...(messagesEnabled ? messages.map(item => notification({ id: `message-${item.id}`, label: '讨论消息', detail: `${item.author}：${item.text}`, at: item.at })) : []),
    ...files.map(item => notification({ id: `file-${item.id}`, label: '文件归档', detail: item.title, at: item.date ?? '' })),
  ].filter(item => !search || `${item.label} ${item.detail}`.toLocaleLowerCase().includes(search)).sort((a, b) => b.timestamp - a.timestamp));

  async function sendMessage(event: SubmitEvent) {
    event.preventDefault();
    const text = draft.trim();
    if (!text || sending) return;
    sending = true;
    error = '';
    try { await send(text); if (draft.trim() === text) draft = ''; }
    catch (cause) { error = errorMessage(cause); }
    finally { sending = false; }
  }

  function avatarHue(name: string) {
    let hash = 0;
    for (let i = 0; i < name.length; i++) hash = name.charCodeAt(i) + ((hash << 5) - hash);
    return Math.abs(hash) % 360;
  }
</script>

<div class="wp-people">
  <nav class="wp-tabs" aria-label="团队协同分区">
    {#each tabs as item (item)}
      <button type="button" aria-pressed={tab === item} class:active={tab === item} onclick={() => tab = item}>{item}</button>
    {/each}
  </nav>

  {#if tab === '讨论'}
    <section class="wp-content" aria-label="团队讨论">
      <div class="wp-list-head"><h2>团队讨论</h2><span>{visiblePeople.length} 位成员 · {visibleMessages.length} 条消息</span></div>
      {#if visibleMessages.length}
        <ul class="wp-messages">
          {#each visibleMessages as message (message.id)}
            <li><span class="wp-avatar" aria-hidden="true" style:--wp-avatar-hue={avatarHue(message.author)}>{message.author.slice(0, 1)}</span><div class="wp-message-body"><header><strong>{message.author}</strong><time datetime={message.at}>{timeLabel(message.at)}</time></header><p>{message.text}</p><button type="button" class:liked={message.liked} aria-pressed={!!message.liked} aria-label={message.liked ? '取消点赞' : '点赞'} onclick={() => toggleLike(message.id)}>♥ {message.liked ? '已赞' : '点赞'}</button></div></li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">还没有讨论消息，发出第一条消息吧。</p>{/if}
      <form class="wp-composer" onsubmit={sendMessage}><label for="wp-message">发送讨论消息</label><textarea id="wp-message" bind:value={draft} rows="3" maxlength="2000" placeholder="写下消息…"></textarea>{#if error}<p class="ws-form-error" role="alert">{error}</p>{/if}<div><span>{draft.length}/2000</span><button type="submit" disabled={sending || !draft.trim()}>发送消息</button></div></form>
    </section>
  {:else if tab === '通知'}
    <section class="wp-content" aria-label="团队通知">
      <div class="wp-list-head"><h2>团队动态</h2><span>来自本地成员、消息与文件记录</span></div>
      {#if notifications.length}
        <ul class="wp-notifications">
          {#each notifications as item (item.id)}
            <li><span class="wp-notice-mark" aria-hidden="true">•</span><div><strong>{item.label}</strong><p>{item.detail}</p></div>{#if item.at}<time datetime={item.datetime}>{item.labelTime}</time>{/if}</li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">暂无团队动态</p>{/if}
    </section>
  {:else}
    <section class="wp-content" aria-label="团队文件">
      <div class="wp-list-head"><h2>共享文件</h2><span>{visibleFiles.length} 份</span></div>
      {#if visibleFiles.length}
        <ul class="wp-files">
          {#each visibleFiles as file (file.id)}
            <li><span aria-hidden="true">▤</span><div><strong>{file.title}</strong><p>{file.fileName ?? file.category ?? '工作区记录'} · {file.date ?? '未记录日期'}</p><p>{file.detail}</p></div>{#if file.hasAttachment}<a href={api.attachment(file.id)} download={file.fileName || file.title}>下载</a>{/if}</li>
          {/each}
        </ul>
      {:else}<p class="wp-empty">暂无匹配文件</p>{/if}
    </section>
  {/if}
</div>
