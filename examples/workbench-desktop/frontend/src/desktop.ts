import { readable } from 'svelte/store';
import { request, type Account } from './api.js';

export type ManagedAccount = Account & { disabled: boolean; administrator: boolean; protected: boolean };
export type AccountRole = 'member' | 'administrator';
export type UserManagementAction = 'list' | 'create' | 'disable' | 'enable' | 'reset';
type UserManagementRequest =
  | { action: 'list'; offset: number }
  | { action: 'create'; email: string; name: string; password: string; role: AccountRole; enabled: boolean }
  | { action: 'disable' | 'enable'; id: string }
  | { action: 'reset'; id: string; password: string };
export type AccountPage = { accounts: ManagedAccount[]; hasMore: boolean; total: number };
type UserManagementResult = AccountPage | { saved: true };

export type TunnelStatus = {
  phase: 'idle' | 'starting' | 'published' | 'failed';
  failure: 'plugin_missing' | 'launch_failed' | 'exited' | 'timed_out' | 'rate_limited' | null;
  url: string | null;
};

export type LogLevel = 'debug' | 'info' | 'warn' | 'err';
type LogCommand = { action: 'status' | 'read' | 'open_dir' } |
  { action: 'set_level'; level: LogLevel };

export type DesktopBridge = {
  ready: Promise<{ observerPort: number } | null>;
  call(method: 'register_account', params: { email: string; name: string; password: string }): Promise<unknown>;
  call(method: 'open_online_panel', params: Record<string, never>): Promise<unknown>;
  call(method: 'desktop_admin_context', params: Record<string, never>): Promise<{ data: { proof: string } }>;
};

export interface AdminActions {
  users(command: UserManagementRequest): Promise<UserManagementResult>;
  tunnel(action: 'status' | 'start' | 'stop'): Promise<TunnelStatus>;
  logs(command: LogCommand): Promise<{ level: LogLevel; text?: string }>;
}

export function adminActions(transport: DesktopBridge): AdminActions {
  let context: Promise<string> | undefined;
  async function post<T>(operation: 'logs' | 'public_tunnel' | 'manage_users', body: object) {
    context ??= transport.call('desktop_admin_context', {}).then(({ data }) => data.proof).catch(error => {
      context = undefined;
      throw error;
    });
    return request<T>(`/api/desktop/${operation}`, {
      method: 'POST',
      headers: { 'x-workbench-desktop-proof': await context },
      body: JSON.stringify(body),
      redirect: 'error',
    });
  }
  return {
    users: (command: UserManagementRequest) => post<UserManagementResult>('manage_users', command),
    tunnel: (action: 'status' | 'start' | 'stop') => post<TunnelStatus>('public_tunnel', { action }),
    logs: (command: LogCommand) => post<{ level: LogLevel; text?: string }>('logs', command),
  };
}

const bridge = (window as Window & { porticoDesktop?: DesktopBridge }).porticoDesktop;
export const desktop = readable<DesktopBridge | null>(null, set => {
  let active = true;
  void bridge?.ready.then(grant => { if (grant && active) set(bridge); });
  return () => { active = false; };
});
