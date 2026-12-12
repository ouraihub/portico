<script lang="ts">
  import NativeSelect from '$lib/components/ui/NativeSelect.svelte';
  import { language, setLanguage, t } from './locale.js';
</script>

<NativeSelect aria-label={$t('界面语言', 'Interface language')} value={$language}
  onchange={({ currentTarget }) => setLanguage(currentTarget.value === 'en' ? 'en' : 'zh-CN')}>
  <option value="zh-CN" lang="zh-CN">简体中文</option>
  <option value="en" lang="en">English</option>
</NativeSelect>
