<script lang="ts">
  import { onMount } from 'svelte';
  import { toast } from 'svelte-sonner';
  import { Toaster } from '$lib/components/ui/sonner/index.js';
  import { Button } from '$lib/components/ui/button/index.js';

  let theme = $state<'light' | 'dark'>('light');

  onMount(() => {
    const root = document.documentElement;
    const update = () => (theme = root.dataset.theme === 'dark' ? 'dark' : 'light');
    update();
    const observer = new MutationObserver(update);
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] });
    return () => observer.disconnect();
  });
</script>

<div class="flex flex-wrap gap-2">
  <Button variant="outline" onclick={() => toast('已保存更改', { description: '所有更改都已同步。' })}>显示提示</Button>
  <Button variant="outline" onclick={() => toast.success('操作成功')}>成功</Button>
  <Button variant="outline" onclick={() => toast.error('操作失败，请重试')}>错误</Button>
</div>
<Toaster theme={theme} style="--normal-bg: var(--surface); --normal-text: var(--ink); --normal-border: var(--line);" />
