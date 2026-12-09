export const statuses = ['待办', '进行中', '待验收', '已完成'] as const;
export type Status = typeof statuses[number];
export type Task = {
  id: string;
  title: string;
  project: string;
  status: Status;
  priority: '高' | '普通';
  urgent?: boolean;
  dueDate?: string | null;
  dueTime?: string;
  reminderMinutes?: number | null;
  reminderVersion?: number;
  reminderAcknowledged?: boolean;
  reminderAt?: number | null;
  dueAt?: number | null;
  description?: string;
  tags?: string[];
  subtasks?: { title: string; completed: boolean }[];
  createdOn?: string;
  completedOn?: string;
  statusBeforeCompletion?: Exclude<Status, '已完成'>;
};
export type Project = { id: string; name: string; detail: string; dueDate?: string };
export type Appointment = { id: string; date: string; time: string; title: string; endTime?: string; location?: string; scope?: 'mine' | 'team' | 'shared' };
export type Entry = { id: string; title: string; detail: string; date?: string; category?: string; completed?: boolean; shared?: boolean; fileName?: string; fileData?: string; hasAttachment?: boolean };
export type TeamMessage = { id: string; author: string; text: string; at: string; liked?: boolean };
export type WorkspaceNotifications = { tasks: boolean; messages: boolean; email: boolean };

export interface WorkspaceData {
  tasks: Task[];
  projects: Project[];
  schedule: Appointment[];
  files: Entry[];
  reviews: Entry[];
  notes: Entry[];
  people: Entry[];
  name: string;
  compact: boolean;
  messages?: TeamMessage[];
  notifications?: WorkspaceNotifications;
  startInCalendar?: boolean;
}

export const storageKey = 'portico.personal-workbench.v1';

export function localDate(now = new Date()): string {
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${now.getFullYear()}-${month}-${day}`;
}

export function offsetDate(day: string, offset: number) {
  const date = new Date(`${day}T12:00`);
  date.setDate(date.getDate() + offset);
  return localDate(date);
}

export function readLegacyData(): WorkspaceData | null {
  const saved = localStorage.getItem(storageKey);
  if (!saved) return null;
  const data: WorkspaceData = JSON.parse(saved);
  if (!data || !(['tasks', 'projects', 'schedule', 'files', 'reviews', 'notes', 'people'] as const).every(key => Array.isArray(data[key]))) {
    throw new SyntaxError('Invalid legacy workbench data');
  }
  return data;
}

export function projectProgress(tasks: Task[], project: string) {
  const assigned = tasks.filter(task => task.project === project);
  const complete = assigned.filter(task => task.status === '已完成').length;
  return { total: assigned.length, complete, percent: assigned.length ? Math.round(complete * 100 / assigned.length) : 0 };
}
