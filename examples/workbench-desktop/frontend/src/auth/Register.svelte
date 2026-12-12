<script lang="ts">
  import Eye from '@lucide/svelte/icons/eye';
  import EyeOff from '@lucide/svelte/icons/eye-off';
  import Lock from '@lucide/svelte/icons/lock';
  import Mail from '@lucide/svelte/icons/mail';
  import UserRound from '@lucide/svelte/icons/user-round';
  import AuthBrand from './AuthBrand.svelte';
  import LanguageSwitch from '../lib/components/LanguageSwitch.svelte';
  import { api, errorMessage } from '../api.js';
  import { t, type LocalizedMessage } from '../locale.js';
  import { desktop } from '../desktop.js';
  let { switchTo }: { switchTo: (page: 'login' | 'workbench') => void } = $props();

  let showPassword = $state(false);
  let showConfirm = $state(false);
  let error = $state<LocalizedMessage>();
  let loading = $state(false);
  let accountCreated = $state(false);
  let feedback = $state<LocalizedMessage>();

  async function submit(event: SubmitEvent & { currentTarget: HTMLFormElement }) {
    event.preventDefault();
    if (loading || accountCreated) return;
    const fields = new FormData(event.currentTarget);
    const name = String(fields.get('name') ?? '').trim();
    const email = String(fields.get('email') ?? '').trim();
    const password = String(fields.get('password') ?? '');
    const confirm = String(fields.get('confirm') ?? '');
    if (!name) { error = choose => choose('请输入用户名', 'Enter a username'); return; }
    if (name.includes('@')) { error = choose => choose('用户名不能包含 @。', 'Usernames cannot contain @.'); return; }
    if (password.length < 8) { error = choose => choose('密码至少 8 个字符', 'Password must be at least 8 characters'); return; }
    if (password !== confirm) { error = choose => choose('两次输入的密码不一致', 'Passwords do not match'); return; }
    if (!fields.has('agreed')) { error = choose => choose('请先同意用户协议和隐私政策', 'Please agree to the Terms of Service and Privacy Policy'); return; }
    loading = true;
    error = undefined;
    feedback = undefined;
    try {
      if ($desktop) {
        await $desktop.call('register_account', { email, name, password });
        accountCreated = true;
        await api.login({ identifier: email, password, remember: false });
      } else {
        await api.register({ email, name, password });
      }
      switchTo('workbench');
    }
    catch (cause) {
      error = accountCreated
        ? choose => choose('账号已创建，但自动登录失败。请手动登录。', 'Your account was created, but automatic sign-in failed. Please sign in manually.')
        : choose => errorMessage(cause, choose);
    }
    finally { loading = false; }
  }
</script>

<div class="auth-page auth-register"><div class="auth-layout">
  <AuthBrand register />
  <div class="auth-form-area">
    <div class="auth-language"><LanguageSwitch /></div>
    <form class="auth-card" onsubmit={submit}>
      <h2>{$t('注册账号', 'Create an account')}</h2>
      <p class="auth-subtitle">{$t('创建您的 AutoOwl 账号', 'Create your AutoOwl account')}</p>
      {#if error}<p class="auth-error" role="alert">{error($t)}</p>{/if}
      {#if feedback}<p class="auth-feedback" role="status">{feedback($t)}</p>{/if}
      <label class="auth-field"><span class="auth-field-icon"><UserRound size={18} aria-hidden="true" /></span><input type="text" name="name" aria-label={$t('用户名', 'Username')} placeholder={$t('请输入用户名', 'Enter your username')} autocomplete="nickname" required /></label>
      <label class="auth-field"><span class="auth-field-icon"><Mail size={18} aria-hidden="true" /></span><input type="email" name="email" aria-label={$t('邮箱地址', 'Email address')} placeholder={$t('请输入邮箱地址', 'Enter your email address')} autocomplete="username" required /></label>
      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showPassword ? 'text' : 'password'} name="password" aria-label={$t('密码', 'Password')} placeholder={$t('请输入密码', 'Enter your password')} autocomplete="new-password" required minlength="8" />
        <button type="button" class="auth-eye" aria-label={showPassword ? $t('隐藏密码', 'Hide password') : $t('显示密码', 'Show password')} onclick={() => showPassword = !showPassword}>{#if showPassword}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}</button>
      </label>
      <label class="auth-field">
        <span class="auth-field-icon"><Lock size={18} aria-hidden="true" /></span>
        <input type={showConfirm ? 'text' : 'password'} name="confirm" aria-label={$t('确认密码', 'Confirm password')} placeholder={$t('请再次输入密码', 'Enter your password again')} autocomplete="new-password" required minlength="8" />
        <button type="button" class="auth-eye" aria-label={showConfirm ? $t('隐藏密码', 'Hide password') : $t('显示密码', 'Show password')} onclick={() => showConfirm = !showConfirm}>{#if showConfirm}<EyeOff size={18} aria-hidden="true" />{:else}<Eye size={18} aria-hidden="true" />{/if}</button>
      </label>
      <label class="auth-check auth-terms"><input type="checkbox" name="agreed" /><span>{$t('我已阅读并同意', 'I have read and agree to the')} <button type="button" class="auth-link" onclick={() => feedback = choose => choose('用户协议暂未提供', 'Terms of Service are not available yet')}>{$t('《用户协议》', 'Terms of Service')}</button> {$t('和', 'and')} <button type="button" class="auth-link" onclick={() => feedback = choose => choose('隐私政策暂未提供', 'Privacy Policy is not available yet')}>{$t('《隐私政策》', 'Privacy Policy')}</button></span></label>
      <button type="submit" class="auth-submit" disabled={loading || accountCreated}>{loading ? $t('注册中…', 'Signing up…') : $t('注册', 'Sign up')}</button>
      <div class="auth-divider"><span>{$t('或使用以下方式注册', 'Or sign up with')}</span></div>
      <div class="auth-social">
        <button type="button" class="auth-social-btn" aria-label={$t('Apple 注册（不可用）', 'Apple sign-up (unavailable)')} onclick={() => feedback = choose => choose('Apple 注册暂不可用', 'Apple sign-up is not available yet')}><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M17.05 20.28c-.98.95-2.05.88-3.08.4-1.09-.5-2.08-.48-3.24 0-1.44.62-2.2.44-3.06-.4C2.79 15.25 3.51 7.59 9.05 7.31c1.35.07 2.29.74 3.08.8 1.18-.24 2.31-.93 3.57-.84 1.51.12 2.65.72 3.4 1.8-3.12 1.87-2.38 5.98.48 7.13-.57 1.5-1.31 2.99-2.54 4.09ZM12.03 7.25c-.15-2.23 1.66-4.07 3.74-4.25.29 2.58-2.34 4.5-3.74 4.25Z"/></svg></button>
        <button type="button" class="auth-social-btn" aria-label={$t('Google 注册（不可用）', 'Google sign-up (unavailable)')} onclick={() => feedback = choose => choose('Google 注册暂不可用', 'Google sign-up is not available yet')}><svg viewBox="0 0 24 24" width="20" height="20"><path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92a5.06 5.06 0 0 1-2.2 3.32v2.76h3.56c2.08-1.92 3.28-4.74 3.28-8.09Z" fill="#4285F4"/><path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.56-2.76c-.98.66-2.23 1.06-3.72 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23Z" fill="#34A853"/><path d="M5.84 14.11a6.8 6.8 0 0 1 0-4.22V7.05H2.18a11 11 0 0 0 0 9.9l3.66-2.84Z" fill="#FBBC05"/><path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.05l3.66 2.84c.87-2.6 3.3-4.51 6.16-4.51Z" fill="#EA4335"/></svg></button>
        <button type="button" class="auth-social-btn" aria-label={$t('更多注册方式（不可用）', 'More sign-up options (unavailable)')} onclick={() => feedback = choose => choose('其他注册方式暂不可用', 'Other sign-up options are not available yet')}><svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18.178 8c5.096 0 5.096 8 0 8-5.095 0-7.133-8-12.739-8-4.585 0-4.585 8 0 8 5.606 0 7.644-8 12.739-8Z"/></svg></button>
      </div>
      <p class="auth-switch">{$t('已有账号？', 'Already have an account?')} <button type="button" class="auth-link" onclick={() => switchTo('login')}>{$t('立即登录', 'Sign in now')}</button></p>
    </form>
  </div>
</div></div>
