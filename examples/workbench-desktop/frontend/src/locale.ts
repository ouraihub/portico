import { derived, writable } from 'svelte/store';

export type Language = 'zh-CN' | 'en';
export type Translator = (zh: string, en: string) => string;
export type LocalizedMessage = (choose: Translator) => string;
const key = 'portico.personal-workbench.language';

function initial(): Language {
  try { return localStorage.getItem(key) === 'en' ? 'en' : 'zh-CN'; }
  catch { return 'zh-CN'; }
}

const preference = writable<Language>(initial());
export const language = { subscribe: preference.subscribe };
export const t = derived(language, locale => (zh: string, en: string) => locale === 'en' ? en : zh);

export function setLanguage(locale: Language) {
  preference.set(locale);
  try { localStorage.setItem(key, locale); } catch { /* still applies in this tab */ }
}

const labels: Record<string, [string, string]> = {
  todo: ['待办', 'To do'], in_progress: ['进行中', 'In progress'], in_review: ['待验收', 'In review'], completed: ['已完成', 'Completed'],
  high: ['高', 'High'], normal: ['普通', 'Normal'],
};

export function statusLabel(choose: Translator, status: string) {
  const value = labels[status];
  return value ? choose(...value) : status;
}

const taskTagNames: Record<string, string> = {
  技术: 'Technology', 项目: 'Project', 学习: 'Learning', 工作: 'Work', 其他: 'Other',
};
export const suggestedTags = Object.keys(taskTagNames);

export function tagLabel(choose: Translator, value: string) {
  return choose(value, Object.hasOwn(taskTagNames, value) ? taskTagNames[value] : value);
}
