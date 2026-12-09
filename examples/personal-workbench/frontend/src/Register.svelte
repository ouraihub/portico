<script lang="ts">
  import Eye from '@lucide/svelte/icons/eye';
  import EyeOff from '@lucide/svelte/icons/eye-off';
  import Lock from '@lucide/svelte/icons/lock';
  import Mail from '@lucide/svelte/icons/mail';
  import UserRound from '@lucide/svelte/icons/user-round';
  import AuthBrand from './AuthBrand.svelte';
  import { api, errorMessage } from './api.js';

  let { switchTo }: { switchTo: (page: 'login' | 'workbench') => void } = $props();

  let name = $state('');
  let email = $state('');
  let password = $state('');
  let confirm = $state('');
  let showPassword = $state(false);
  let showConfirm = $state(false);
  let agreed = $state(false);
  let error = $state('');
  let loading = $state(false);
  let feedback = $state('');

  async function submit(event: SubmitEvent) {
    event.preventDefault();
    if (!name.trim()) { error = '请输入用户名'; return; }
    if (!email.trim()) { error = '请输入邮箱地址'; return; }
    if (password.length < 8) { error = '密码至少 8 个字符'; return; }
    if (password !== confirm) { error = '两次输入的密码不一致'; return; }
    if (!agreed) { error = '请先同意用户协议和隐私政策'; return; }
    loading = true;
    error = '';
    feedback = '';
    try { await api.register({ email: email.trim(), name: name.trim(), password }); switchTo('workbench'); }
    catch (cause) { error = errorMessage(cause); }
    finally { loading = false; }
  }
</script>

<div class="auth-page auth-register"><div class="auth-layout">
  <AuthBrand register />

  <div class="auth-form-area">
    <form class="auth-card" onsubmit={submit}>
      <h2>注册账号</h2>
      <p class="auth-subtitle">创建您的 AutoOwl 账号</p>

      {#if error}<p class="auth-error" role="alert">{error}</p>{/if}
      {#if feedback}<p class="auth-feedback" role="status">{feedback}</p>{/if}

      <label class="auth-field">
        <span class="auth-field-icon"><UserRound size={18} aria-hidden="true" /></span>
        <input type="text" name="name" aria-label="用户名" placeholder="请输入用户名" autocomplete="username" bind:value={name} required />
      </label>

      <label class="auth-field">
        <span class="auth-field-icon"><Mail size={18} aria-hidden="true" /></span>
        <input type="email" name="email" aria-label="邮箱地址" placeholder="请输入邮箱地址" autocomplete="email" bind:value={email} required />
      </label>

      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showPassword ? 'text' : 'password'} name="password" aria-label="密码" placeholder="请输入密码" autocomplete="new-password" bind:value={password} required minlength="8" />
        <button type="button" class="auth-eye" aria-label={showPassword ? '隐藏密码' : '显示密码'} onclick={() => showPassword = !showPassword}>
          {#if showPassword}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}
        </button>
      </label>

      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showConfirm ? 'text' : 'password'} name="confirm" aria-label="确认密码" placeholder="请再次输入密码" autocomplete="new-password" bind:value={confirm} required minlength="8" />
        <button type="button" class="auth-eye" aria-label={showConfirm ? '隐藏密码' : '显示密码'} onclick={() => showConfirm = !showConfirm}>
          {#if showConfirm}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}
        </button>
      </label>

      <label class="auth-check auth-terms">
        <input type="checkbox" bind:checked={agreed} />
        <span>我已阅读并同意 <button type="button" class="auth-link" onclick={() => feedback = '用户协议暂未提供（前端预览）'}>《用户协议》</button> 和 <button type="button" class="auth-link" onclick={() => feedback = '隐私政策暂未提供（前端预览）'}>《隐私政策》</button></span>
      </label>

      <button type="submit" class="auth-submit" disabled={loading}>
        {loading ? '注册中…' : '注册'}
      </button>

      <div class="auth-divider"><span>或使用以下方式注册</span></div>

      <div class="auth-social">
        <button type="button" class="auth-social-btn" aria-label="Apple 注册（不可用）" onclick={() => feedback = 'Apple 注册暂不可用（前端预览）'}>
          <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/></svg>
        </button>
        <button type="button" class="auth-social-btn" aria-label="Google 注册（不可用）" onclick={() => feedback = 'Google 注册暂不可用（前端预览）'}>
          <svg viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" fill="#34A853"/><path d="M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z" fill="#EA4335"/></svg>
        </button>
        <button type="button" class="auth-social-btn" aria-label="更多注册方式（不可用）" onclick={() => feedback = '其他注册方式暂不可用（前端预览）'}>
          <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z"/></svg>
        </button>
      </div>

      <p class="auth-switch">已有账号？<button type="button" class="auth-link" onclick={() => switchTo('login')}>立即登录</button></p>
    </form>
  </div>
</div></div>
