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
    if (next === 'workbench') { location.assign('/personal-workbench'); return; }
    history.pushState(null, '', next === 'login' ? '/login' : '/register');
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
  if (location.pathname === '/register' || location.hash === '#register') return 'register';
  if (location.pathname === '/personal-workbench' || location.hash === '#today' || location.hash.startsWith('#tasks')) return 'workbench';
  return 'login';
}

window.addEventListener('popstate', () => render(pageFromLocation()));
window.addEventListener('hashchange', () => { if (activePage !== 'workbench') render(pageFromLocation()); });
render(pageFromLocation());
