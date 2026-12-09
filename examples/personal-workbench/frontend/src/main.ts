import { mount, unmount } from 'svelte';
import Login from './Login.svelte';
import Register from './Register.svelte';
import PersonalWorkbench from './PersonalWorkbench.svelte';

const target = document.querySelector('#personal-workbench')!;
let current: Record<string, unknown> | undefined;

function render(page: 'login' | 'register' | 'workbench') {
  if (current) { unmount(current); current = undefined; }
  target.replaceChildren();

  const switchTo = (p: string) => {
    if (p === 'workbench') {
      localStorage.setItem('auth_demo', '1');
      location.hash = '#today';
    }
    render(p as 'login' | 'register' | 'workbench');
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

function initialPage(): 'login' | 'register' | 'workbench' {
  const hash = location.hash;
  if (hash === '#login') return 'login';
  if (hash === '#register') return 'register';
  if (localStorage.getItem('auth_demo')) return 'workbench';
  return 'login';
}

render(initialPage());
