import type { Task } from './model.js';

export function isDue(task: Task, now: number) {
  return task.status !== '已完成' && task.dueAt != null && task.dueAt <= now;
}

export function pendingReminders(tasks: Task[], now: number) {
  return tasks.filter(task => task.status !== '已完成' && !task.reminderAcknowledged && task.reminderAt != null && task.reminderAt <= now)
    .sort((left, right) => right.reminderAt! - left.reminderAt!);
}

export function reminderKey(task: Task) {
  return `${task.id}:${task.reminderVersion}:${task.reminderAt}`;
}

export function reminderText(task: Task, now: number, choose: (zh: string, en: string) => string) {
  const minutes = Math.ceil(((task.dueAt ?? now) - now) / 60);
  if (minutes <= 0) return choose(`${task.dueTime}，已到时间`, `${task.dueTime}, due now`);
  return choose(`${task.dueTime}，还有 ${minutes} 分钟`, `${task.dueTime}, ${minutes} ${minutes === 1 ? 'minute' : 'minutes'} left`);
}

export function showDesktopNotification(title: string, body: string, tag: string) {
  const notice = new Notification(title, { body, tag });
  notice.onclick = () => {
    notice.close();
    window.focus();
  };
  return notice;
}

const encoder = new TextEncoder();
function fold(line: string) {
  let bytes = 0;
  let result = '';
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (bytes + size > 75) { result += '\r\n '; bytes = 1; }
    result += character;
    bytes += size;
  }
  return result;
}

function escape(value: string) {
  return value.replaceAll('\\', '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/[,;]/g, '\\$&');
}

function dateTime(seconds: number) {
  return new Date(seconds * 1000).toISOString().replace(/[-:]/g, '').replace(/\.\d{3}Z$/, 'Z');
}

export function calendarEvent(task: Task, now: number) {
  if (task.dueAt == null) return null;
  const lines = [
    'BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//Portico//Personal Workbench//ZH',
    'BEGIN:VEVENT', `UID:${escape(task.id)}@personal-workbench.portico`, `DTSTAMP:${dateTime(now)}`,
    `DTSTART:${dateTime(task.dueAt)}`, `SUMMARY:${escape(task.title)}`,
  ];
  if (task.description) lines.push(`DESCRIPTION:${escape(task.description)}`);
  if (task.reminderMinutes != null) {
    const minutes = task.reminderMinutes;
    lines.push('BEGIN:VALARM', `TRIGGER:${minutes === 0 ? 'PT0M' : `-PT${minutes}M`}`, 'ACTION:DISPLAY', `DESCRIPTION:${escape(task.title)}`, 'END:VALARM');
  }
  return [...lines, 'END:VEVENT', 'END:VCALENDAR', ''].map(fold).join('\r\n');
}

export function workspaceOffset(minutes: number) {
  const absolute = Math.abs(minutes);
  return `UTC${minutes < 0 ? '−' : '+'}${String(Math.floor(absolute / 60)).padStart(2, '0')}:${String(absolute % 60).padStart(2, '0')}`;
}

export function downloadCalendar(task: Task) {
  const event = calendarEvent(task, Math.floor(Date.now() / 1000));
  if (event == null) return;
  const url = URL.createObjectURL(new Blob([event], { type: 'text/calendar;charset=utf-8' }));
  const link = document.createElement('a');
  link.href = url;
  link.download = `workbench-${task.id}.ics`;
  link.click();
  window.setTimeout(() => URL.revokeObjectURL(url), 1000);
}
