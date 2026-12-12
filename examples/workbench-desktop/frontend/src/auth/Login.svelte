<script lang="ts">
  import Eye from '@lucide/svelte/icons/eye';
  import EyeOff from '@lucide/svelte/icons/eye-off';
  import Lock from '@lucide/svelte/icons/lock';
  import UserRound from '@lucide/svelte/icons/user-round';
  import AuthBrand from './AuthBrand.svelte';
  import LanguageSwitch from '../lib/components/LanguageSwitch.svelte';
  import { api, errorMessage } from '../api.js';
  import { t, type LocalizedMessage } from '../locale.js';
  import type { Readable } from 'svelte/store';
  let { switchTo, canRegister }: { switchTo: (page: 'register' | 'workbench') => void; canRegister: Readable<boolean> } = $props();

  let showPassword = $state(false);
  let error = $state<LocalizedMessage>();
  let loading = $state(false);
  let feedback = $state<LocalizedMessage>();

  async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    if (loading) return;
    const fields = new FormData(event.currentTarget);
    const identifier = String(fields.get('identifier') ?? '').trim();
    const password = String(fields.get('password') ?? '');
    const remember = fields.has('remember');
    loading = true;
    error = undefined;
    feedback = undefined;
    try {
      await api.login({ identifier, password, remember });
      switchTo('workbench');
    }
    catch (cause) { error = choose => errorMessage(cause, choose); }
    finally { loading = false; }
  }
</script>

<div class="auth-page"><div class="auth-layout">
  <AuthBrand />
  <div class="auth-form-area">
    <div class="auth-language"><LanguageSwitch /></div>
    <form class="auth-card" onsubmit={submit}>
      <h2>{$t('欢迎回来', 'Welcome back')}</h2>
      <p class="auth-subtitle">{$t('登录您的 AutoOwl 账号', 'Sign in to your AutoOwl account')}</p>
      {#if error}<p class="auth-error" role="alert">{error($t)}</p>{/if}
      {#if feedback}<p class="auth-feedback" role="status">{feedback($t)}</p>{/if}
      <label class="auth-field"><span class="auth-field-icon"><UserRound size={18} aria-hidden="true" /></span><input type="text" name="identifier" aria-label={$t('用户名或邮箱', 'Username or email')} placeholder={$t('请输入用户名或邮箱', 'Enter your username or email')} autocomplete="username" autocapitalize="none" spellcheck={false} required /></label>
      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showPassword ? 'text' : 'password'} name="password" aria-label={$t('密码', 'Password')} placeholder={$t('请输入密码', 'Enter your password')} autocomplete="current-password" required />
        <button type="button" class="auth-eye" aria-label={showPassword ? $t('隐藏密码', 'Hide password') : $t('显示密码', 'Show password')} onclick={() => showPassword = !showPassword}>{#if showPassword}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}</button>
      </label>
      <div class="auth-options">
        <label class="auth-check"><input type="checkbox" name="remember" /> {$t('记住登录', 'Remember me')}</label>
        <button type="button" class="auth-link" onclick={() => feedback = choose => choose('找回密码暂未接入', 'Password recovery is not available yet')}>{$t('忘记密码？', 'Forgot password?')}</button>
      </div>
      <button type="submit" class="auth-submit" disabled={loading}>{loading ? $t('登录中…', 'Signing in…') : $t('登录', 'Sign in')}</button>
      <div class="auth-divider"><span>{$t('或使用以下方式登录', 'Or sign in with')}</span></div>
      <div class="auth-social">
        <button type="button" class="auth-social-btn" aria-label={$t('Apple 登录（不可用）', 'Apple sign-in (unavailable)')} onclick={() => feedback = choose => choose('Apple 登录暂不可用', 'Apple sign-in is not available yet')}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/></svg></button>
        <button type="button" class="auth-social-btn" aria-label={$t('Google 登录（不可用）', 'Google sign-in (unavailable)')} onclick={() => feedback = choose => choose('Google 登录暂不可用', 'Google sign-in is not available yet')}><svg viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.1Z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" fill="#34A853"/><path d="M5.84 14.09A6.68 6.68 0 0 1 5.5 12c0-.72.12-1.42.35-2.09V7.07H2.18A11.96 11.96 0 0 0 1 12c0 1.94.46 3.77 1.18 5.07l3.66-2.98Z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53Z" fill="#EA4335"/></svg></button>
        <button type="button" class="auth-social-btn" aria-label={$t('更多登录方式（不可用）', 'More sign-in options (unavailable)')} onclick={() => feedback = choose => choose('其他登录方式暂不可用', 'Other sign-in options are not available yet')}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z"/></svg></button>
      </div>
      {#if $canRegister}
        <p class="auth-switch">{$t('还没有账号？', "Don't have an account?")} <button type="button" class="auth-link" onclick={() => switchTo('register')}>{$t('立即注册', 'Sign up now')}</button></p>
      {/if}
    </form>
  </div>
</div></div>
