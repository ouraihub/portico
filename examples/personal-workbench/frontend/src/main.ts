import { mount, unmount } from 'svelte';
import Login from './Login.svelte';
import Register from './Register.svelte';
import PersonalWorkbench from './PersonalWorkbench.svelte';
import { language, t, type Translator } from './locale.js';

type Page = 'login' | 'register' | 'workbench';

const target = document.querySelector('#personal-workbench')!;
let current: Record<string, unknown> | undefined;
let activePage: Page | undefined;
let choose: Translator;
const titles = {
  login: ['登录 · AutoOwl', 'Sign in · AutoOwl'],
  register: ['注册 · AutoOwl', 'Sign up · AutoOwl'],
  workbench: ['个人工作台 · Portico', 'Workbench · Portico'],
} as const;

function updateTitle(page: Page) {
  const [zh, en] = titles[page];
  document.title = choose(zh, en);
}

language.subscribe(locale => {
  document.documentElement.lang = locale;
});
t.subscribe(next => {
  choose = next;
  if (activePage) updateTitle(activePage);
});

function render(page: Page) {
  if (page === activePage) return;
  activePage = page;
  updateTitle(page);
  if (current) { unmount(current); current = undefined; }
  target.replaceChildren();
  const switchTo = (next: Page) => {
    if (next === 'workbench') { location.assign('/personal-workbench'); return; }
    history.pushState(null, '', next === 'login' ? '/login' : '/register');
    render(next);
  };
  if (page === 'login') current = mount(Login, { target, props: { switchTo } });
  else if (page === 'register') current = mount(Register, { target, props: { switchTo } });
  else current = mount(PersonalWorkbench, { target });
}

function pageFromLocation(): Page {
  if (location.pathname === '/register' || location.hash === '#register') return 'register';
  if (location.pathname === '/personal-workbench' || location.hash === '#today' || location.hash.startsWith('#tasks')) return 'workbench';
  return 'login';
}

window.addEventListener('popstate', () => render(pageFromLocation()));
window.addEventListener('hashchange', () => { if (activePage !== 'workbench') render(pageFromLocation()); });
render(pageFromLocation());
