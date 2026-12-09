import type { Appointment, Entry, Project, Status, Task, TeamMessage, WorkspaceData, WorkspaceNotifications } from './model.js';

export type Account = { id: string; email: string; name: string };
export type WorkspaceResponse = { today: string; utcOffsetMinutes: number; workspace: WorkspaceData };
export type Settings = { name: string; compact: boolean; notifications: WorkspaceNotifications; startInCalendar: boolean };

async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    credentials: 'same-origin',
    ...init,
    headers: { ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...(init.headers ?? {}) },
  });
  if (!response.ok) {
    let message = `请求失败（${response.status}）`;
    try { const body = await response.json(); message = body.message || body.error?.message || message; } catch { /* non-JSON error */ }
    const error = new Error(message) as Error & { status?: number };
    error.status = response.status;
    throw error;
  }
  if (response.status === 204) return undefined as T;
  const body = await response.json();
  return (body && Object.hasOwn(body, 'data')) ? body.data as T : body as T;
}

const json = (value: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(value) });
const patch = (value: unknown): RequestInit => ({ method: 'PATCH', body: JSON.stringify(value) });

export const api = {
  me: () => request<Account>('/api/auth/me'),
  login: (value: { email: string; password: string; remember: boolean }) => request<Account>('/api/auth/login', json(value)),
  register: (value: { email: string; name: string; password: string }) => request<Account>('/api/auth/register', json(value)),
  logout: () => request<void>('/api/auth/logout', json({})),
  workspace: () => request<WorkspaceResponse>('/api/workspace'),
  importWorkspace: (value: WorkspaceData) => request<WorkspaceResponse>('/api/workspace/import', json(value)),
  settings: () => request<Settings>('/api/settings'),
  saveSettings: (value: Settings) => request<Settings>('/api/settings', { method: 'PUT', body: JSON.stringify(value) }),
  createTask: (value: Omit<Task, 'id' | 'status'> & { status?: '待办' | '进行中' }) => request<Task>('/api/tasks', json(value)),
  updateTask: (id: string, value: Record<string, unknown>) => request<Task>(`/api/tasks/${encodeURIComponent(id)}`, patch(value)),
  batchStatus: (ids: string[], status: Status) => request<Task[]>('/api/tasks/batch-status', patch({ ids, status })),
  createProject: (value: Omit<Project, 'id'>) => request<Project>('/api/projects', json(value)),
  createAppointment: (value: Omit<Appointment, 'id'>) => request<Appointment>('/api/appointments', json(value)),
  createEntry: (value: Record<string, unknown>) => request<Entry>('/api/entries', json(value)),
  updateEntry: (id: string, value: Record<string, unknown>) => request<Entry>(`/api/entries/${encodeURIComponent(id)}`, patch(value)),
  deleteEntry: (id: string) => request<void>(`/api/entries/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  attachment: (id: string) => `/api/entries/${encodeURIComponent(id)}/attachment`,
  message: (text: string) => request<TeamMessage>('/api/messages', json({ text })),
  like: (id: string, liked: boolean) => request<TeamMessage>(`/api/messages/${encodeURIComponent(id)}/like`, { method: 'PUT', body: JSON.stringify({ liked }) }),
};

export function errorMessage(error: unknown) {
  return error instanceof Error ? error.message : '网络请求失败，请稍后重试。';
}
