<script lang="ts">
  import Globe from '@lucide/svelte/icons/globe';
  import { Button } from '$lib/components/ui/button/index.js';
  import { language, setLanguage, t } from '../../locale.js';

  const english = $derived($language === 'en');
  const label = $derived($t('ZH · 切换到英文', 'EN · Switch to Simplified Chinese'));
</script>

<Button variant="ghost" class="language-switch min-h-(--control-height-compact) focus-visible:ring-0" aria-label={label} title={label}
  onclick={() => setLanguage(english ? 'zh-CN' : 'en')}>
  <Globe aria-hidden="true" />
  <span>{english ? 'EN' : 'ZH'}</span>
</Button>
