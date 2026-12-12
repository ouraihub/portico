import { readable } from 'svelte/store';
import type { Account } from './api.js';

export type ManagedAccount = Account & { disabled: boolean; administrator: boolean };
export type UserManagementAction = 'list' | 'create' | 'disable' | 'enable' | 'reset';
type UserManagementRequest = { admin_password: string } & (
  | { action: 'list'; offset: number }
  | { action: 'create'; email: string; name: string; password: string }
  | { action: 'disable' | 'enable'; id: string }
  | { action: 'reset'; id: string; password: string }
);
type UserManagementResult = { data: { accounts: ManagedAccount[]; hasMore: boolean } } | { data: { saved: true } };

export type DesktopBridge = {
  ready: Promise<{ observerPort: number } | null>;
  call(method: 'register_account', params: { email: string; name: string; password: string }): Promise<unknown>;
  call(method: 'open_online_panel', params: Record<string, never>): Promise<unknown>;
  call(method: 'manage_users', params: UserManagementRequest): Promise<UserManagementResult>;
};

const bridge = (window as Window & { porticoDesktop?: DesktopBridge }).porticoDesktop;
export const desktop = readable<DesktopBridge | null>(null, set => {
  let active = true;
  void bridge?.ready.then(grant => { if (grant && active) set(bridge); });
  return () => { active = false; };
});
