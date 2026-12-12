<script lang="ts">
  import { t } from '../locale.js';
  let { register = false }: { register?: boolean } = $props();
</script>

{#snippet tree(x: number, y: number, scale: number)}
  <g transform="translate({x} {y}) scale({scale})">
    <ellipse cy="4" rx="15" ry="4" fill="var(--auth-art-shadow)" opacity=".35" />
    <path d="M-2 4v-22h4V4z" fill="var(--auth-art-mid)" />
    <path d="M-18-10c0-5 7-11 9-17s4-19 9-19c5 0 7 13 9 19s9 12 9 17c0 11-36 11-36 0Z" fill="url(#auth-tree)" />
  </g>
{/snippet}

<div class="auth-brand">
  <div class="auth-brand-top">
    <svg class="auth-owl-logo" viewBox="0 0 40 38" aria-hidden="true">
      <path d="m6 4 8 4a23 23 0 0 1 12 0l8-4-1 9c8 11 2 23-13 23S-1 24 7 13Z" fill="var(--auth-logo-fill)" />
      <path d="M5 24a9 9 0 0 1 15-7 9 9 0 1 1 0 13 9 9 0 0 1-15-6Z" fill="var(--auth-art-white)" />
      <circle cx="13" cy="23" r="4" fill="var(--auth-ink)"/><circle cx="27" cy="23" r="4" fill="var(--auth-ink)"/>
      <path d="m16 25 4-3 4 3-4 6Z" fill="var(--avatar-beak)" />
    </svg>
    <p class="auth-wordmark">AutoOwl</p>
    <p>{$t(register ? '开启高效的工作之旅' : '让工作更高效 · 让管理更智能', register ? 'Start your productive journey' : 'Work smarter · Manage better')}</p>
  </div>

  <svg class="auth-scene" viewBox="0 0 196 458" preserveAspectRatio="xMidYMax meet" aria-hidden="true">
    <defs>
      <linearGradient id="auth-tree" x2=".9" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="var(--auth-art-highlight)"/><stop offset="1" stop-color="var(--auth-art-mid)"/>
      </linearGradient>
      <linearGradient id="auth-plinth" x2="1" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="var(--auth-art-white)"/><stop offset="1" stop-color="var(--auth-art-highlight)"/>
      </linearGradient>
      <linearGradient id="auth-body" x2=".8" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="var(--auth-art-highlight)"/><stop offset="1" stop-color="var(--auth-art-deep)"/>
      </linearGradient>
      <linearGradient id="auth-belly" x2=".8" y2="1" gradientUnits="objectBoundingBox">
        <stop stop-color="var(--auth-art-white)"/><stop offset="1" stop-color="var(--auth-art-highlight)"/>
      </linearGradient>
    </defs>
    <path d="M0 250q59-14 100 5t96-19v222H0Z" fill="var(--auth-art-highlight)" opacity=".23" />
    <path d="M0 344q47 4 104 25t92 16v73H0Z" fill="var(--auth-art-highlight)" opacity=".43" />
    <path d="M0 417q37-8 88-28t108-14v83H0Z" fill="var(--auth-art-white)" opacity=".55" />
    <path d="M55 458q54-51 141-63v63Z" fill="var(--auth-art-highlight)" opacity=".28" />

    {#if register}
      <path d="M29 307 109 281 184 310 105 347Z" fill="var(--auth-art-shadow)" opacity=".27" />
      <path d="m25 307 86-32 74 27-79 38Z" fill="url(#auth-plinth)" />
      <path d="m25 307 81 33v11l-81-32Z" fill="var(--auth-art-highlight)" /><path d="m106 340 79-38v12l-79 37Z" fill="var(--auth-art-floor)" />
      <path d="m40 293 69-27 64 23-68 32Z" fill="url(#auth-plinth)" />
      <path d="m40 293 65 28v11l-65-27Z" fill="var(--auth-art-highlight)" /><path d="m105 321 68-32v12l-68 31Z" fill="var(--auth-art-floor)" />
      <ellipse cx="105" cy="298" rx="35" ry="7" fill="var(--auth-art-shadow)" opacity=".34" />
      <path d="M133 248q14-13 21-19 12-10 7 7l-5 7q13-9 8 0l-9 9q12-6 6 2-11 13-26 13Z" fill="url(#auth-body)" />
      <path d="M79 248c10-12 47-16 57 1 10 17-1 42-16 46-27 8-48-6-48-25 0-8 3-17 7-22Z" fill="url(#auth-body)" />
      <path d="M87 280c1-12 11-24 23-26 17-3 28 7 25 21-3 13-11 20-27 20-11 0-22-4-21-15Z" fill="url(#auth-belly)" />
      <path d="M63 234q-2-13 3-25l-3-8q-1-4 5-2l13 4q12-6 24-6l8-7q4-5 6 2l4 10q14 8 16 22c4 18-12 35-33 38-20 3-40-6-43-28Z" fill="url(#auth-body)" />
      <path d="M65 248c4-3 14 1 21 12 7 12 0 23-9 20-11-4-17-22-12-32Z" fill="url(#auth-body)" />
      <ellipse cx="92" cy="234" rx="17" ry="18" fill="var(--auth-art-white)" transform="rotate(-13 92 234)" />
      <ellipse cx="117" cy="225" rx="15" ry="17" fill="var(--auth-art-white)" transform="rotate(-13 117 225)" />
      <circle cx="96" cy="235" r="8" fill="var(--auth-ink)"/><circle cx="120" cy="226" r="7" fill="var(--auth-ink)" />
      <circle cx="98" cy="232" r="2.5" fill="var(--auth-art-white)"/><circle cx="122" cy="224" r="2.4" fill="var(--auth-art-white)" />
      <path d="M104 239q4-7 8-2 3 5-2 10-6-1-6-8Z" fill="var(--avatar-beak)" />
      <path d="M98 293q7-2 7 4t-9 1q-4-3 2-5Zm19-1q7-1 7 3t-8 2q-4-3 1-5Z" fill="var(--avatar-beak)" />
      <path d="m42 172 3 7 7 3-7 3-3 7-3-7-7-3 7-3Zm-3 42 2 6 5 2-5 2-2 6-2-6-5-2 5-2Zm-15 13 2 4 3 1-3 2-2 4-1-4-4-2 4-1Z" fill="var(--auth-art-mid)" opacity=".57" />
    {:else}
      <path d="m15 294 91-31 86 27-89 42Z" fill="url(#auth-plinth)" />
      <path d="m15 294 88 38v9l-88-37Z" fill="var(--auth-art-floor)" /><path d="m103 332 89-42v9l-89 42Z" fill="var(--auth-art-highlight)" />
      <path d="m86 288 24-10 24 9-23 11Z" fill="var(--auth-art-mid)" />
      <path d="m86 288 25 10v9l-25-9Zm25 10 23-11v9l-23 11Z" fill="var(--auth-art-highlight)" />
      <path d="m104 273 9-4v20l-9 4Z" fill="var(--auth-art-mid)" />
      <g transform="matrix(1 -.34 0 1 49 203)">
        <rect x="-9" y="4" width="106" height="85" rx="8" fill="var(--auth-art-mid)" />
        <rect width="106" height="85" rx="8" fill="url(#auth-plinth)" />
        <path d="M7 17h93v59a4 4 0 0 1-4 4H11a4 4 0 0 1-4-4Z" fill="var(--auth-art-white)" />
        <path d="M29 25h42m-42 17h31m-31 17h27m-27-29h26m-26 17h22m-22 17h17" stroke="var(--auth-art-highlight)" stroke-width="2.4" stroke-linecap="round" />
        <g fill="var(--auth-art-highlight)"><circle cx="21" cy="28" r="4"/><circle cx="21" cy="45" r="4"/><circle cx="21" cy="62" r="4"/><circle cx="91" cy="8" r="2"/><circle cx="97" cy="8" r="2"/></g>
        <path d="M72 57h7v15h-7Zm11-12h7v27h-7Zm11-10h7v37h-7Z" fill="var(--auth-art-mid)" />
      </g>
      <ellipse cx="65" cy="196" rx="12" ry="13" fill="url(#auth-body)" transform="rotate(20 65 196)" />
      <path d="m60 196 4 4 6-8" stroke="var(--auth-art-white)" fill="none" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" />
    {/if}

    {@render tree(30, 397, .9)}
    {@render tree(64, 394, .49)}
    {@render tree(register ? 39 : 24, register ? 300 : 284, .48)}
    {@render tree(register ? 170 : 179, register ? 294 : 270, .58)}
    <path d="m157 343 8-4 8 3-8 5Z" fill="var(--auth-art-highlight)" /><path d="m157 343 8 4v8l-8-4Zm8 4 8-5v9l-8 4Z" fill="var(--auth-art-mid)" opacity=".65" />
  </svg>
</div>
