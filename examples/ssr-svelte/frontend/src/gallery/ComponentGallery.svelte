<script lang="ts">
  import { onMount, tick } from 'svelte';
  import { Button } from '$lib/components/ui/button/index.js';
  import { groups, cases } from './catalog.js';
  import { listSourceFiles, loadExample, loadSource } from './examples.js';

  let active = $state(false);
  let selected = $state(cases[0]);
  let query = $state('');
  let sourceMode = $state(false);
  let selectedFile = $state('');
  let files = $derived(listSourceFiles(selected.id));
  let directory: HTMLDetailsElement;
  let heading: HTMLHeadingElement;
  let copyStatus = $state('');
  let search = $derived(query.trim().toLowerCase().replaceAll('-', ' ').split(/\s+/).filter(Boolean));
  let results = $derived(groups.map(group => ({
    ...group,
    cases: group.cases.filter(item => search.every(word => `${item.name} ${item.description} ${group.name}`.toLowerCase().includes(word))),
  })).filter(group => group.cases.length));
  const wideLayout = matchMedia('(min-width: 66.0625rem)');

  onMount(() => {
    function syncDirectory() {
      directory.open = wideLayout.matches;
    }
    syncDirectory();
    wideLayout.addEventListener('change', syncDirectory);
    return () => wideLayout.removeEventListener('change', syncDirectory);
  });

  function readLocation() {
    if (location.pathname !== '/components') return;
    const item = cases.find(item => location.hash === `#case-${item.id}`) ?? cases[0];
    if (selected.id !== item.id) {
      selected = item;
      sourceMode = false;
      selectedFile = '';
      copyStatus = '';
    }
  }

  export function show(visible: boolean) {
    active = visible;
    if (visible) readLocation();
  }

  async function choose(event: MouseEvent, id: string) {
    if (event.button !== 0 || event.ctrlKey || event.altKey || event.metaKey || event.shiftKey) return;
    event.preventDefault();
    const hash = `#case-${id}`;
    if (location.hash !== hash) history.pushState(null, '', hash);
    readLocation();
    if (!wideLayout.matches) directory.open = false;
    await tick();
    heading.focus();
  }

  async function copy(code: string) {
    try {
      await navigator.clipboard.writeText(code);
      copyStatus = '已复制';
    } catch {
      copyStatus = '复制失败，请选中代码手动复制';
    }
  }
</script>

<svelte:window onhashchange={readLocation} onpopstate={readLocation} />

<div class="gallery-layout">
  <details class="gallery-directory" bind:this={directory}>
    <summary>选组件</summary>
    <div class="gallery-directory-body">
      <label for="gallery-search">搜索组件</label>
      <p class="gallery-count">{results.reduce((count, group) => count + group.cases.length, 0)} 个组件</p>
      <input id="gallery-search" type="search" bind:value={query} placeholder="例如 Select 或日期" />
      <nav aria-label="组件目录">
        {#each results as group (group.name)}
          <h2>{group.name}</h2>
          <ul>
            {#each group.cases as item (item.id)}
              <li><a href={'#case-' + item.id} aria-current={selected.id === item.id ? 'location' : undefined} onclick={(event) => choose(event, item.id)}>{item.name}</a></li>
            {/each}
          </ul>
        {:else}
          <p role="status">没有匹配的组件。</p>
        {/each}
      </nav>
    </div>
  </details>

  <section class="gallery-detail" aria-labelledby="gallery-case-name">
    <h2 id="gallery-case-name" tabindex="-1" bind:this={heading}>{selected.name}</h2>
    <p class="lede">{selected.description}</p>
    <div class="gallery-mode" role="group" aria-label="案例视图">
      <Button variant={sourceMode ? 'ghost' : 'secondary'} aria-pressed={!sourceMode} onclick={() => sourceMode = false}>预览</Button>
      <Button variant={sourceMode ? 'secondary' : 'ghost'} aria-pressed={sourceMode} onclick={() => { sourceMode = true; copyStatus = ''; }}>源码</Button>
    </div>

    {#if active}
      {#key selected.id}
        <div class="gallery-demo" id={'case-' + selected.id} hidden={sourceMode}>
          {#await loadExample(selected.id)}
            <p role="status">加载案例…</p>
          {:then Example}
            <Example />
          {:catch}
            <p role="alert">案例加载失败，请刷新页面后重试。</p>
          {/await}
        </div>
        {#if sourceMode}
          <div class="gallery-code">
            {#if files.length > 1}
              <label for="gallery-source-file">源码文件</label>
              <select id="gallery-source-file" value={selectedFile || files[0]} onchange={(event) => { selectedFile = event.currentTarget.value; copyStatus = ''; }}>
                {#each files as file (file)}<option value={file}>{file.replace('./cases/', '')}</option>{/each}
              </select>
            {/if}
            {#await loadSource(selectedFile || files[0])}
              <p role="status">加载源码…</p>
            {:then code}
              <Button variant="outline" onclick={() => copy(code)}>复制源码</Button>
              <span role="status">{copyStatus}</span>
              <pre class="gallery-source"><code>{code.trim()}</code></pre>
            {:catch}
              <p role="alert">源码加载失败，请刷新页面后重试。</p>
            {/await}
          </div>
        {/if}
      {/key}
    {/if}

    <section class="gallery-install" aria-label="安装方式">
      <h3>安装方式</h3>
      {#if selected.commands.length}
        <p class="lede">在项目的 <code>frontend/</code> 目录执行。</p>
        <pre class="gallery-source"><code>{selected.commands.join('\n')}</code></pre>
      {:else}
        <p>在案例源码中复制 Tailwind CSS 工具类即可。</p>
      {/if}
      <a class="gallery-link" href={selected.docs}>官方用法与依赖</a>
    </section>
  </section>
</div>
