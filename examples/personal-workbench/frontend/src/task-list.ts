import { localDate, type Task } from './model.js';

export function taskDates(today: string) {
  const monday = new Date(`${today}T12:00`);
  monday.setDate(monday.getDate() - (monday.getDay() + 6) % 7);
  const sunday = new Date(monday);
  sunday.setDate(sunday.getDate() + 6);
  return { monday: localDate(monday), sunday: localDate(sunday), month: today.slice(0, 7) };
}

export function taskPriority(task: Task) {
  if (task.priority === '高') return task.urgent ? 'first' : 'plan';
  return task.urgent ? 'urgent' : 'later';
}

const dateLabel = new Intl.DateTimeFormat('zh-CN', { month: 'long', day: 'numeric' });

export function deadlineLabel(date: string, time: string | undefined, today: string) {
  const day = date === today ? '今天' : dateLabel.format(new Date(`${date}T12:00`));
  return time ? `${day} ${time}` : day;
}
