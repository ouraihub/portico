interface WindowEvents {
  'window.resized': { width: number; height: number };
  'window.focused': boolean;
  'window.beforeClose': null;
  'runtime.capabilityChanged': { capability: string; status: 'available' | 'unavailable' | 'denied' };
  'notification.action': { id: string; action: string };
  'tray.action': { id: string; action: string };
  'shortcut.activated': { id: number };
}

interface DesktopBridge {
  ready: Promise<{ observerPort: number } | null>;
  call(method: string, params?: unknown, options?: { signal?: AbortSignal }): Promise<unknown>;
  subscribe<E extends keyof WindowEvents>(event: E, listener: (payload: WindowEvents[E]) => void): () => void;
  probeStale(): Promise<void>;
}

export function desktopBridge(): DesktopBridge {
  const bridge = (window as Window & { porticoDesktop?: DesktopBridge }).porticoDesktop;
  if (!bridge) throw new Error('Desktop bridge required');
  return bridge;
}

export async function checkDevFixture() {
  if (!import.meta.env.DEV) throw new Error('Development transport disabled');
  if ((window as Window & { porticoDesktop?: DesktopBridge }).porticoDesktop) {
    throw new Error('Native bridge must be disabled for development transport');
  }
  for (const options of [{ method: 'GET' }, {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ value: 7 })
  }]) {
    const response = await fetch('/api/health', { ...options, credentials: 'omit', redirect: 'error' })
      .catch(() => { throw new Error(`${options.method} request failed`); });
    if (!response.ok) throw new Error(`${options.method} returned HTTP ${response.status}`);
    if ((await response.json()).status !== 'ok') throw new Error(`${options.method} returned an unexpected DTO`);
  }
}
