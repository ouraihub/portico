<script lang="ts">
  import Eye from '@lucide/svelte/icons/eye';
  import EyeOff from '@lucide/svelte/icons/eye-off';
  import Lock from '@lucide/svelte/icons/lock';
  import Mail from '@lucide/svelte/icons/mail';

  let { switchTo }: { switchTo: (page: 'register' | 'workbench') => void } = $props();

  let email = $state('');
  let password = $state('');
  let showPassword = $state(false);
  let remember = $state(false);
  let error = $state('');
  let loading = $state(false);

  function submit(event: SubmitEvent) {
    event.preventDefault();
    if (!email.trim() || !password) { error = '请填写邮箱和密码'; return; }
    loading = true;
    error = '';
    setTimeout(() => { loading = false; switchTo('workbench'); }, 600);
  }
</script>

<div class="auth-page"><div class="auth-layout">
  <div class="auth-brand">
    <div class="auth-brand-top">
      <!-- Owl outline logo matching reference -->
      <svg class="auth-owl-logo" viewBox="0 0 80 80" aria-hidden="true">
        <path d="m16 28-1-22 20 11a35 35 0 0 1 11 0l20-11-2 23c10 18 2 42-24 42S6 48 16 28Z" fill="none" stroke="color-mix(in srgb, var(--matrix-accent), #fff 15%)" stroke-width="2"/>
        <path d="M16 44c0-18 19-24 24-10 6-14 24-8 24 10 0 16-12 24-24 24S16 60 16 44Z" fill="color-mix(in srgb, var(--matrix-accent), #fff 50%)"/>
        <circle cx="29" cy="40" r="12" fill="var(--surface)"/><circle cx="51" cy="40" r="12" fill="var(--surface)"/>
        <circle cx="30" cy="41" r="5.5" fill="color-mix(in srgb, var(--matrix-accent), #fff 8%)"/><circle cx="50" cy="41" r="5.5" fill="color-mix(in srgb, var(--matrix-accent), #fff 8%)"/>
        <path d="m33 51 7-5 7 5-7 8Z" fill="color-mix(in srgb, var(--matrix-accent), #fff 30%)"/>
      </svg>
      <h1>AutoOwl</h1>
      <p>让工作更高效 · 让管理更智能</p>
    </div>
    <div class="auth-illustration" aria-hidden="true">
      <svg viewBox="0 0 320 220" fill="none">
        <!-- Monitor frame -->
        <rect x="60" y="20" width="200" height="130" rx="10" fill="color-mix(in srgb, var(--matrix-accent), #fff 78%)" stroke="color-mix(in srgb, var(--matrix-accent), #fff 50%)" stroke-width="1.5"/>
        <rect x="72" y="32" width="176" height="106" rx="4" fill="var(--surface)"/>
        <!-- Screen content: text lines -->
        <rect x="84" y="48" width="60" height="8" rx="4" fill="color-mix(in srgb, var(--matrix-accent), #fff 55%)"/>
        <rect x="84" y="64" width="90" height="6" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 70%)"/>
        <rect x="84" y="78" width="70" height="6" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 70%)"/>
        <rect x="84" y="92" width="50" height="6" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 70%)"/>
        <!-- Bar chart -->
        <rect x="190" y="92" width="12" height="38" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 45%)"/>
        <rect x="208" y="72" width="12" height="58" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 35%)"/>
        <rect x="226" y="84" width="12" height="46" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 45%)"/>
        <!-- Check badge -->
        <circle cx="70" cy="42" r="14" fill="color-mix(in srgb, var(--matrix-accent), #fff 35%)"/>
        <path d="m63 42 5 5 9-10" stroke="var(--surface)" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>
        <!-- Monitor stand -->
        <rect x="130" y="150" width="60" height="8" rx="4" fill="color-mix(in srgb, var(--matrix-accent), #fff 65%)"/>
        <rect x="150" y="158" width="20" height="10" rx="2" fill="color-mix(in srgb, var(--matrix-accent), #fff 65%)"/>
        <rect x="110" y="168" width="100" height="6" rx="3" fill="color-mix(in srgb, var(--matrix-accent), #fff 60%)"/>
        <!-- Trees -->
        <g opacity=".6">
          <ellipse cx="28" cy="175" rx="10" ry="30" fill="color-mix(in srgb, var(--matrix-accent), #fff 50%)"/>
          <rect x="26" y="178" width="4" height="20" rx="2" fill="color-mix(in srgb, var(--matrix-accent), #fff 40%)"/>
          <ellipse cx="290" cy="180" rx="8" ry="22" fill="color-mix(in srgb, var(--matrix-accent), #fff 50%)"/>
          <rect x="288" y="183" width="4" height="16" rx="2" fill="color-mix(in srgb, var(--matrix-accent), #fff 40%)"/>
        </g>
      </svg>
    </div>
  </div>

  <div class="auth-form-area">
    <form class="auth-card" onsubmit={submit}>
      <h2>欢迎回来</h2>
      <p class="auth-subtitle">登录您的 AutoOwl 账号</p>

      {#if error}<p class="auth-error" role="alert">{error}</p>{/if}

      <label class="auth-field">
        <span class="auth-field-icon"><Mail size={18} aria-hidden="true" /></span>
        <input type="email" name="email" placeholder="请输入邮箱地址" autocomplete="email" bind:value={email} required />
      </label>

      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showPassword ? 'text' : 'password'} name="password" placeholder="请输入密码" autocomplete="current-password" bind:value={password} required />
        <button type="button" class="auth-eye" aria-label={showPassword ? '隐藏密码' : '显示密码'} onclick={() => showPassword = !showPassword}>
          {#if showPassword}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}
        </button>
      </label>

      <div class="auth-options">
        <label class="auth-check"><input type="checkbox" bind:checked={remember} /> 记住账号</label>
        <a href="#forgot" class="auth-link" onclick={(e) => e.preventDefault()}>忘记密码？</a>
      </div>

      <button type="submit" class="auth-submit" disabled={loading}>
        {loading ? '登录中…' : '登录'}
      </button>

      <div class="auth-divider"><span>或使用以下方式登录</span></div>

      <div class="auth-social">
        <button type="button" class="auth-social-btn" aria-label="Apple 登录">
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/></svg>
        </button>
        <button type="button" class="auth-social-btn" aria-label="Google 登录">
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" fill="#34A853"/><path d="M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z" fill="#EA4335"/></svg>
        </button>
        <button type="button" class="auth-social-btn" aria-label="更多登录方式">
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z"/></svg>
        </button>
      </div>

      <p class="auth-switch">还没有账号？ <button type="button" class="auth-link" onclick={() => switchTo('register')}>立即注册</button></p>
    </form>
  </div>
</div></div>