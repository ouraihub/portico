<script lang="ts">
  import BadgeCase from './BadgeCase.svelte';
  import badgeSource from './BadgeCase.svelte?raw';
  import ButtonCase from './ButtonCase.svelte';
  import buttonSource from './ButtonCase.svelte?raw';
  import CardCase from './CardCase.svelte';
  import cardSource from './CardCase.svelte?raw';
  import InputCase from './InputCase.svelte';
  import inputSource from './InputCase.svelte?raw';

  const cases = [
    { id: 'button', name: 'Button', description: '按钮变体和点击事件', example: ButtonCase, source: buttonSource },
    { id: 'badge', name: 'Badge', description: '状态和标签变体', example: BadgeCase, source: badgeSource },
    { id: 'card', name: 'Card', description: '组合 Header、Content 和 Footer', example: CardCase, source: cardSource },
    { id: 'input', name: 'Input + FieldDescription', description: '双向绑定和辅助文本', example: InputCase, source: inputSource },
  ];
</script>

<nav class="gallery-jump" aria-label="案例导航">
  {#each cases as item (item.id)}
    <a class="gallery-link" href={'#case-' + item.id}>{item.id === 'input' ? 'Input' : item.name}</a>
  {/each}
</nav>
<div class="gallery-cases">
  {#each cases as item (item.id)}
    <section class="gallery-case" id={'case-' + item.id} aria-labelledby={'case-heading-' + item.id}>
      <header>
        <h2 id={'case-heading-' + item.id}>{item.name}</h2>
        <p class="lede">{item.description}</p>
      </header>
      <div class="gallery-example">
        <item.example />
        <details>
          <summary aria-label={`查看源码 · ${item.name}`}>查看源码</summary>
          <pre class="gallery-source"><code>{item.source.trim()}</code></pre>
        </details>
      </div>
    </section>
  {/each}
</div>
