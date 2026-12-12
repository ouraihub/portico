import type { Appointment, Entry, Project, Status, Task, TeamMessage, WorkspaceData, WorkspaceNotifications } from './model.js';
import type { Translator } from './locale.js';
import { downloadBlob } from './lib/download.js';

export type Account = { id: string; email: string; name: string };
export type WorkspaceResponse = { today: string; utcOffsetMinutes: number; serverTime: number; workspace: WorkspaceData };
export type Settings = { name: string; compact: boolean; notifications: WorkspaceNotifications; startInCalendar: boolean };

export async function request<T>(path: string, init: RequestInit = {}): Promise<T> {
  const response = await fetch(path, {
    credentials: 'same-origin',
    ...init,
    headers: { ...(init.body ? { 'Content-Type': 'application/json' } : {}), ...(init.headers ?? {}) },
  });
  if (!response.ok) {
    throw new HttpError(response, path);
  }
  if (response.status === 204) return undefined as T;
  const body = await response.json();
  return (body && Object.hasOwn(body, 'data')) ? body.data as T : body as T;
}

const json = (value: unknown): RequestInit => ({ method: 'POST', body: JSON.stringify(value) });
const patch = (value: unknown): RequestInit => ({ method: 'PATCH', body: JSON.stringify(value) });

export const api = {
  access: () => request<{ browserRegistration: boolean; lanUrl: string | null; userManagement: boolean }>('/api/access', { cache: 'no-store' }),
  me: () => request<Account>('/api/auth/me'),
  login: (value: { identifier: string; password: string; remember: boolean }) => request<Account>('/api/auth/login', json(value)),
  register: (value: { email: string; name: string; password: string }) => request<Account>('/api/auth/register', json(value)),
  logout: () => request<void>('/api/auth/logout', json({})),
  workspace: () => request<WorkspaceResponse>('/api/workspace'),
  settings: () => request<Settings>('/api/settings'),
  saveSettings: (value: Settings) => request<Settings>('/api/settings', { method: 'PUT', body: JSON.stringify(value) }),
  createTask: (value: Omit<Task, 'id' | 'status' | 'revision'> & { status?: 'todo' | 'in_progress' }) => request<Task>('/api/tasks', json(value)),
  updateTask: (id: string, value: Record<string, unknown> & { revision: number }) => request<Task>(`/api/tasks/${encodeURIComponent(id)}`, patch(value)),
  deleteTask: (id: string, revision: number) => request<void>(`/api/tasks/${encodeURIComponent(id)}`, { method: 'DELETE', body: JSON.stringify({ revision }) }),
  acknowledgeReminder: (id: string, version: number, at: number) => request<void>(`/api/tasks/${encodeURIComponent(id)}/reminder-ack`, { method: 'PUT', body: JSON.stringify({ version, at }) }),
  batchStatus: (items: { id: string; revision: number }[], status: Status) => request<Task[]>('/api/tasks/batch-status', patch({ items, status })),
  createProject: (value: Omit<Project, 'id'>) => request<Project>('/api/projects', json(value)),
  createAppointment: (value: Omit<Appointment, 'id'>) => request<Appointment>('/api/appointments', json(value)),
  createEntry: (value: Record<string, unknown>) => request<Entry>('/api/entries', json(value)),
  updateEntry: (id: string, value: Record<string, unknown>) => request<Entry>(`/api/entries/${encodeURIComponent(id)}`, patch(value)),
  deleteEntry: (id: string) => request<void>(`/api/entries/${encodeURIComponent(id)}`, { method: 'DELETE' }),
  async downloadAttachment(id: string, name: string) {
    const path = `/api/entries/${encodeURIComponent(id)}/attachment`;
    // Fetch as a resource rather than navigating to an unlisted WebView2 document.
    const response = await fetch(path, { credentials: 'same-origin', redirect: 'error' });
    if (!response.ok) throw new HttpError(response, path);
    downloadBlob(await response.blob(), name);
  },
  message: (text: string) => request<TeamMessage>('/api/messages', json({ text })),
  like: (id: string, liked: boolean) => request<TeamMessage>(`/api/messages/${encodeURIComponent(id)}/like`, { method: 'PUT', body: JSON.stringify({ liked }) }),
};

export class HttpError extends Error {
  readonly status: number;
  readonly trace: string | null;
  constructor(response: Response, readonly path: string) {
    super(`HTTP ${response.status}`);
    this.status = response.status;
    const trace = response.headers.get('x-trace-id');
    this.trace = trace && /^[a-f0-9]{32}$/.test(trace) ? trace : null;
  }
}

const errors: Record<number, readonly [string, string]> = {
  400: ['请求内容无效，请检查后重试。', 'Check the details and try again.'],
  401: ['请重新登录。', 'Please sign in again.'],
  403: ['当前操作不被允许。', 'This action is not allowed.'],
  404: ['未找到该记录。', 'The requested item was not found.'],
  409: ['数据已变化或存在冲突，请刷新后重试。', 'The data changed or conflicts with an existing record. Refresh and try again.'],
  413: ['请求内容超过允许大小。', 'The request exceeds the allowed size.'],
  429: ['操作过于频繁，请稍后重试。', 'Too many requests. Please try again later.'],
  503: ['服务暂时不可用，请稍后重试。', 'The service is temporarily unavailable. Please try again later.'],
};

export function errorMessage(error: unknown, choose: Translator) {
  if (error instanceof HttpError) {
    if (error.status === 401 && error.path === '/api/auth/login') return choose('账号或密码错误，或账号已停用。', 'Incorrect account or password, or the account is disabled.');
    if (error.status === 409 && error.path === '/api/auth/register') return choose('用户名或邮箱已被使用。', 'This username or email is already in use.');
    const message = choose(...(errors[error.status] ?? ['请求失败，请稍后重试。', 'The request failed. Please try again.']));
    return error.status >= 500 && error.trace
      ? `${message} ${choose('追踪号', 'Trace ID')}: ${error.trace}`
      : message;
  }
  return choose('操作失败，请稍后重试。', 'The operation failed. Please try again.');
}
