import { mount, unmount } from 'svelte';
import Login from './Login.svelte';
import Register from './Register.svelte';
import PersonalWorkbench from './PersonalWorkbench.svelte';

type Page = 'login' | 'register' | 'workbench';

const target = document.querySelector('#personal-workbench')!;
let current: Record<string, unknown> | undefined;
let activePage: Page | undefined;

function render(page: Page) {
  if (page === activePage) return;
  activePage = page;
  if (current) { unmount(current); current = undefined; }
  target.replaceChildren();

  const switchTo = (next: Page) => {
    if (next === 'workbench') localStorage.setItem('auth_demo', '1');
    location.hash = next === 'workbench' ? '#today' : '#' + next;
    render(next);
  };

  if (page === 'login') {
    document.title = '登录 · AutoOwl';
    current = mount(Login, { target, props: { switchTo } });
  } else if (page === 'register') {
    document.title = '注册 · AutoOwl';
    current = mount(Register, { target, props: { switchTo } });
  } else {
    document.title = '个人工作台 · Portico';
    current = mount(PersonalWorkbench, { target });
  }
}

function pageFromLocation(): Page {
  const hash = location.hash;
  if (hash === '#login') return 'login';
  if (hash === '#register') return 'register';
  if (localStorage.getItem('auth_demo')) return 'workbench';
  return 'login';
}

window.addEventListener('hashchange', () => render(pageFromLocation()));
render(pageFromLocation());
