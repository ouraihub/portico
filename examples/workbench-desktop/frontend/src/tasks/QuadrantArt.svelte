<script lang="ts">
  let { quadrant }: { quadrant: 'plan' | 'first' | 'later' | 'urgent' } = $props();
</script>

<svg viewBox="0 0 160 100" aria-hidden="true" focusable="false">
  <ellipse cx="83" cy="84" rx="68" ry="8" fill="currentColor" opacity=".08" />
  {#if quadrant === 'plan'}
    <path d="M9 84 44 43a7 7 0 0 1 10 0l14 15 25-31a8 8 0 0 1 12 0l47 57Z" fill="currentColor" opacity=".16" />
    <path d="m27 84 35-28a5 5 0 0 1 7 0l12 11 21-18a5 5 0 0 1 7 0l39 35Z" fill="currentColor" opacity=".28" />
    <path d="m52 84 28-22a5 5 0 0 1 6 0l25 22Z" fill="currentColor" opacity=".43" />
    <path d="M83 59V21m0 3c8-6 14 5 25 1l-5 10c-8 4-15-6-20-1" fill="currentColor" stroke="currentColor" stroke-width="3" stroke-linejoin="round" opacity=".67" />
  {:else if quadrant === 'first'}
    <path d="M20 46h25m-33 12h23m94-13h17m-12 14h18m-26 12h12" stroke="currentColor" stroke-width="3" stroke-linecap="round" opacity=".22" />
    <path d="m58 31-9 8m60-8 9 8M68 80l-6 9m36-9 6 9M83 19v9m-7-9h14" stroke="currentColor" stroke-width="5" stroke-linecap="round" opacity=".63" />
    <circle cx="83" cy="57" r="30" fill="currentColor" opacity=".15" />
    <circle cx="83" cy="57" r="25" fill="var(--surface)" stroke="currentColor" stroke-width="4" />
    <path d="M83 43v15h13" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round" />
  {:else if quadrant === 'later'}
    <path d="M63 31c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22m15 22c-9-12 8-12 2-22" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" opacity=".29" />
    <ellipse cx="77" cy="84" rx="49" ry="8" fill="currentColor" opacity=".2" />
    <path d="M108 50h8a11 11 0 0 1 0 22h-13" fill="none" stroke="currentColor" stroke-width="5" opacity=".58" />
    <path d="M48 43h65l-6 23a22 22 0 0 1-22 17H75a22 22 0 0 1-22-17Z" fill="currentColor" opacity=".57" />
    <ellipse cx="80" cy="43" rx="32" ry="7" fill="currentColor" />
    <path d="m57 53 4 13a15 15 0 0 0 11 11" fill="none" stroke="var(--surface)" stroke-width="3" stroke-linecap="round" opacity=".53" />
  {:else}
    <g fill="currentColor">
      <circle cx="41" cy="45" r="13" opacity=".43" /><circle cx="119" cy="45" r="13" opacity=".43" />
      <path d="M16 84v-5a24 24 0 0 1 44-13v18Zm128 0H99V66a24 24 0 0 1 45 13Z" opacity=".43" />
      <circle cx="80" cy="35" r="18" opacity=".68" />
      <path d="M49 84v-5a31 31 0 0 1 62 0v5Z" opacity=".72" />
    </g>
  {/if}
</svg>
