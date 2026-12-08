<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import { groups, cases, searchRank } from './catalog.js';
  import { listSourceFiles, loadExample, loadSource } from './examples.js';

  let active = $state(false);
  let selected = $state(cases[0]);
  let query = $state('');
  const views = [{ id: 'preview', name: '预览' }, { id: 'source', name: '源码' }, { id: 'install', name: '安装' }] as const;
  let view = $state<(typeof views)[number]['id']>('preview');
  let resetCount = $state(0);
  let selectedFile = $state('');
  let wrapSource = $state(true);
  let files = $derived(listSourceFiles(selected.id));
  let sourceFile = $derived(selectedFile || files[0]);
  let commands = $derived(selected.commands.join('\n'));
  let picker = $state<HTMLDialogElement>();
  let searchInput: HTMLInputElement;
  let directoryList: HTMLElement;
  let heading: HTMLHeadingElement;
  let copyStatus = $state<{ kind: 'source' | 'commands'; message: string }>();
  let words = $derived(query.toLowerCase().trim().replaceAll('-', ' ').split(/\s+/).filter(Boolean));
  let filtering = $derived(words.length > 0);
  let matches = $derived.by(() => {
    if (!filtering) return [];
    return groups.flatMap(group => group.cases.flatMap(item => {
      const rank = searchRank(item, group.name, words);
      return rank === -1 ? [] : [{ item, rank }];
    })).sort((a, b) => a.rank - b.rank).map(result => result.item);
  });
  let results = $derived(filtering ? [{ name: '搜索结果', cases: matches }] : groups);
  const wideLayout = matchMedia('(min-width: 66.0625rem)');
  let wide = $state(wideLayout.matches);

  onMount(() => {
    function syncDirectory() {
      wide = wideLayout.matches;
      if (wide) void revealCurrent();
    }
    syncDirectory();
    wideLayout.addEventListener('change', syncDirectory);
    return () => wideLayout.removeEventListener('change', syncDirectory);
  });

  async function revealCurrent() {
    await tick();
    if (!active || (!wide && !picker?.open)) return;
    const current = directoryList.querySelector('[aria-current]');
    if (!current) return;

    const item = current.getBoundingClientRect();
    const list = directoryList.getBoundingClientRect();
    if (item.top < list.top || item.bottom > list.top + directoryList.clientHeight) {
      directoryList.scrollTop += item.top - list.top - (directoryList.clientHeight - item.height) / 2;
    }
  }

  function readLocation() {
    if (location.pathname !== '/components') return;
    const item = cases.find(item => location.hash === `#case-${item.id}`) ?? cases[0];
    if (selected.id !== item.id) {
      selected = item;
      view = 'preview';
      selectedFile = '';
      copyStatus = undefined;
    }
    if (filtering && !matches.includes(item)) query = '';
    void revealCurrent();
  }

  export function show(visible: boolean) {
    active = visible;
    if (visible) readLocation();
    else if (picker?.open) picker.close();
  }

  function choose(event: MouseEvent, id: string) {
    if (event.button !== 0 || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    void openCase(id);
  }

  function searchKey(event: KeyboardEvent) {
    if (event.key !== 'Enter' || event.isComposing || matches.length !== 1) return;
    event.preventDefault();
    void openCase(matches[0].id);
  }

  function openDirectory() {
    if (!picker) return;
    picker.showModal();
    searchInput.focus({ preventScroll: true });
    void revealCurrent();
  }

  function clearSearch() {
    query = '';
    searchInput.focus({ preventScroll: true });
    void revealCurrent();
  }

  async function openCase(id: string) {
    const hash = `#case-${id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
    readLocation();
    if (picker?.open) picker.close();
    await tick();
    heading.focus();
  }

  async function copy(text: string, kind: 'source' | 'commands') {
    const id = selected.id;
    const file = sourceFile;
    let message = '已复制';
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      message = '复制失败，请手动选中后复制。';
    }
    if (id === selected.id && view === (kind === 'commands' ? 'install' : 'source') && (kind === 'commands' || file === sourceFile)) {
      copyStatus = { kind, message };
    }
  }
</script>

<svelte:window onhashchange={readLocation} onpopstate={readLocation} />

{#snippet directory()}
    <div class="gallery-directory-body">
      <div class="gallery-search-heading">
        <label for="gallery-search">搜索组件</label>
        {#if query}<Button variant="ghost" size="sm" onclick={clearSearch}>清除搜索</Button>{/if}
      </div>
      <input id="gallery-search" type="search" bind:this={searchInput} bind:value={query} onkeydown={searchKey} placeholder="例如 Select 或复选框" />
      <p class="gallery-count" role="status">{filtering ? matches.length : cases.length} 个组件</p>
      <nav aria-label="组件目录" bind:this={directoryList}>
        {#each results as group (group.name)}
          {#if !filtering}<h2>{group.name}</h2>{/if}
          <ul>
            {#each group.cases as item (item.id)}
              <li>
                <a href={'#case-' + item.id} aria-current={selected.id === item.id ? 'location' : undefined} onclick={(event) => choose(event, item.id)}>
                  {item.name}{#if filtering}<span>{item.chineseName}</span>{/if}
                </a>
              </li>
            {/each}
          </ul>
        {/each}
        {#if filtering && !matches.length}<p>没有匹配的组件。</p>{/if}
      </nav>
    </div>
{/snippet}

<div class="gallery-layout">
  {#if wide}
    <aside class="gallery-directory">{@render directory()}</aside>
  {:else}
    <button type="button" class="gallery-picker-trigger" aria-haspopup="dialog" onclick={openDirectory}>
      <span>选组件</span><span>{selected.name}</span>
    </button>
    <dialog class="gallery-picker gallery-directory" aria-labelledby="gallery-picker-name" bind:this={picker}>
      <div class="gallery-picker-header">
        <h2 id="gallery-picker-name">组件目录</h2>
        <Button variant="ghost" onclick={() => picker?.close()}>关闭</Button>
      </div>
      {@render directory()}
    </dialog>
  {/if}

  <section class="gallery-detail" aria-labelledby="gallery-case-name">
    <h2 id="gallery-case-name" tabindex="-1" bind:this={heading}>{selected.name} <span class="gallery-chinese-name">{selected.chineseName}</span></h2>
    <p class="lede">{selected.description}</p>
    <div class="gallery-mode" role="group" aria-label="案例视图">
      {#each views as item (item.id)}
        <Button variant={view === item.id ? 'secondary' : 'ghost'} aria-pressed={view === item.id} aria-controls="gallery-view" onclick={() => {
          view = item.id;
          copyStatus = undefined;
        }}>{item.name}</Button>
      {/each}
    </div>

    <div id="gallery-view">
    {#if active}
      {#key selected.id}
        {#if view === 'preview'}
          <div class="gallery-preview-tools">
            <p id="gallery-reset-help" class="lede">切换组件会重置演示。</p>
            <Button variant="ghost" aria-describedby="gallery-reset-help" onclick={() => resetCount += 1}>重置演示</Button>
          </div>
        {/if}
        <div class="gallery-demo" class:unframed={selected.id === 'card'} id={'case-' + selected.id} hidden={view !== 'preview'}>
          {#await loadExample(selected.id)}
            <p role="status">加载案例…</p>
          {:then Example}
            {#key resetCount}<Example />{/key}
          {:catch}
            <p role="alert">案例加载失败，请刷新页面后重试。</p>
          {/await}
        </div>
        {#if view === 'source'}
          <div class="gallery-code">
            {#await loadSource(sourceFile)}
              <p role="status">加载源码…</p>
            {:then code}
              <div class="gallery-code-tools">
                {#if files.length > 1}
                  <label for="gallery-source-file" class="sr-only">源码文件</label>
                  <select id="gallery-source-file" value={sourceFile} onchange={(event) => { selectedFile = event.currentTarget.value; copyStatus = undefined; }}>
                    {#each files as file (file)}<option value={file}>{file.replace('./cases/', '')}</option>{/each}
                  </select>
                {:else}
                  <code class="gallery-filename">{sourceFile.replace('./cases/', '')}</code>
                {/if}
                <label class="gallery-wrap"><input type="checkbox" bind:checked={wrapSource} /> 自动换行</label>
                <Button variant="outline" onclick={() => copy(code, 'source')}>复制源码</Button>
              </div>
              <span role="status">{copyStatus?.kind === 'source' ? copyStatus.message : ''}</span>
              <!-- svelte-ignore a11y_no_noninteractive_tabindex -->
              <pre class="gallery-source" class:wrapped={wrapSource} tabindex="0" aria-label={sourceFile.replace('./cases/', '')}><code>{code.trim()}</code></pre>
            {:catch}
              <p role="alert">源码加载失败，请刷新页面后重试。</p>
            {/await}
          </div>
        {/if}
      {/key}
    {/if}

    {#if view === 'install'}
    <section class="gallery-install" aria-label="安装方式">
      <div class="gallery-install-heading">
        <h3>安装方式</h3>
        {#if commands}<Button variant="outline" onclick={() => copy(commands, 'commands')}>复制命令</Button>{/if}
      </div>
      {#if commands}
        <p class="lede">在项目的 <code>frontend/</code> 目录执行。</p>
        <pre class="gallery-source wrapped"><code>{commands}</code></pre>
        <span role="status">{copyStatus?.kind === 'commands' ? copyStatus.message : ''}</span>
      {:else}
        <p>在案例源码中复制 Tailwind CSS 工具类即可。</p>
      {/if}
      {#if selected.viteConfig}
        <h3>Vite 库模式</h3>
        <p class="lede">如果以 Vite 库模式构建浏览器资源，在 <code>vite.config.ts</code> 的现有配置中合并以下选项。TanStack Table 9.0.0 会读取这个值。</p>
        <pre class="gallery-source wrapped"><code>{selected.viteConfig}</code></pre>
      {/if}
      <a class="gallery-link" href={selected.docs}>官方用法与依赖</a>
    </section>
    {/if}
    </div>
  </section>
</div>
