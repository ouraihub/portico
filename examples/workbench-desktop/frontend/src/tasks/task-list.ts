import { localDate, type Task } from '../model.js';
import type { Language } from '../locale.js';

export type TaskScope = '' | 'due' | 'urgent' | 'done';

export function matchesTaskScope(task: Task, scope: TaskScope, today: string) {
  switch (scope) {
    case 'due': return task.status !== 'completed' && task.dueDate === today;
    case 'urgent': return task.status !== 'completed' && !!task.urgent;
    case 'done': return task.status === 'completed' && task.completedOn === today;
    default: return true;
  }
}

export function taskDates(today: string) {
  const monday = new Date(`${today}T12:00`);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  return { monday: localDate(monday), sunday: localDate(sunday), month: today.slice(0, 7) };
}

export function taskPriority(task: Task) {
  if (task.priority === 'high') return task.urgent ? 'first' : 'plan';
  return task.urgent ? 'urgent' : 'later';
}

const dates = { 'zh-CN': new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric' }), en: new Intl.DateTimeFormat('en', { month: 'long', day: 'numeric' }) };

export function deadlineLabel(date: string, time: string | undefined, today: string, locale: Language) {
  const day = date === today ? (locale === 'en' ? 'Today' : '今天') : dates[locale].format(new Date(`${date}T12:00`));
  return time ? `${day} ${time}` : day;
}
