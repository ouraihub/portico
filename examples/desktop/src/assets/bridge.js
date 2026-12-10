// Install before Kit hydrates so the native document grant cannot be missed.
const topFrame = window === window.top;
const webview = topFrame ? window.chrome?.webview : undefined;
const webkit = topFrame && window.porticoWebKit === true;
if (webview || webkit) {
  const post = webview
    ? frame => webview.postMessage(frame)
    : frame => window.dispatchEvent(new CustomEvent('portico-page-message', { detail: frame }));
  const eventTarget = webview || window;
  const messageEvent = webview ? 'message' : 'portico-native-message';
  const pending = new Map();
  const subscriptions = new Map();
  const latest = new Map();
  let pendingTrayAction;
  let documentId;
  let closing = false;
  let sequence = 0;
  const capabilityNames = new Set(['window', 'window_manage', 'clipboard', 'clipboard_read', 'file_dialog',
    'notifications', 'tray', 'shortcuts', 'external_links', 'paths']);
  const statuses = new Set(['available', 'unavailable', 'denied']);
  const actionId = /^[A-Za-z0-9_-]{1,48}$/;
  let grant;
  const ready = new Promise((resolve) => {
    grant = resolve;
  });
  const grantTimeout = setTimeout(() => grant(null), 5000);

  function send(key, frame, signal, timeout) {
    return new Promise((resolve, reject) => {
      if (closing) {
        reject(new Error('window_closed'));
        return;
      }
      if (signal?.aborted) {
        reject(new Error('bridge_canceled'));
        return;
      }
      if (pending.has(key) || pending.size >= 32) {
        reject(new Error('bridge_busy'));
        return;
      }
      const finish = (callback, value) => {
        clearTimeout(timer);
        signal?.removeEventListener('abort', abort);
        pending.delete(key);
        callback(value);
      };
      const cancel = (code) => {
        try { post(`${documentId}:cancel:${key}`); }
        catch { /* Local cancellation still settles if the host detached. */ }
        finish(reject, new Error(code));
      };
      const abort = () => cancel('bridge_canceled');
      const timer = setTimeout(() => cancel('bridge_timeout'), timeout);
      signal?.addEventListener('abort', abort, { once: true });
      pending.set(key, (ok, value) => finish(ok ? resolve : reject, ok ? value : new Error(value)));
      try {
        post(frame);
      } catch (error) {
        finish(reject, error);
      }
    });
  }

  async function waitForGrant(signal) {
    if (signal?.aborted) throw new Error('bridge_canceled');
    if (!signal || documentId) return ready;
    let abort;
    const interrupted = new Promise((_, reject) => {
      abort = () => reject(new Error('bridge_canceled'));
      signal.addEventListener('abort', abort, { once: true });
    });
    try { return await Promise.race([ready, interrupted]); }
    finally { signal.removeEventListener('abort', abort); }
  }

  function onMessage(event) {
    const data = webview ? event.data : event.detail;
    if (typeof data === 'string') {
      const doc = /^doc:([0-9a-f]{32})(?::([1-9][0-9]{0,4}))?$/.exec(data);
      if (doc) {
        const observerPort = Number(doc[2] || 0);
        if (!documentId && observerPort <= 65535) {
          clearTimeout(grantTimeout);
          documentId = doc[1];
          grant({ observerPort });
        }
        return;
      }
      return;
    }
    if (data?.document === documentId && documentId && typeof data.event === 'string') {
      const { event, payload } = data;
      if (closing) return;
      let detail;
      switch (event) {
        case 'window.beforeClose':
          if (payload !== null) return;
          closing = true;
          for (const settle of pending.values()) settle(false, 'window_closed');
          detail = null;
          break;
        case 'window.resized': {
          const { width, height } = payload ?? {};
          if (![width, height].every(n => Number.isInteger(n) && n >= 0 && n <= 0x7fffffff)) return;
          detail = Object.freeze({ width, height });
          latest.set(event, detail);
          break;
        }
        case 'window.focused':
          if (typeof payload !== 'boolean') return;
          detail = payload;
          latest.set(event, detail);
          break;
        case 'runtime.capabilityChanged': {
          const { capability, status } = payload ?? {};
          if (!capabilityNames.has(capability) || !statuses.has(status)) return;
          detail = Object.freeze({ capability, status });
          break;
        }
        case 'notification.action':
        case 'tray.action': {
          const { id, action } = payload ?? {};
          if (typeof id !== 'string' || typeof action !== 'string' || !actionId.test(id) || !actionId.test(action)) return;
          detail = Object.freeze({ id, action });
          // A reopened window can receive Show before the page hydrates.
          if (event === 'tray.action' && !subscriptions.has(event)) pendingTrayAction = detail;
          break;
        }
        case 'shortcut.activated': {
          const { id } = payload ?? {};
          if (!Number.isInteger(id) || id < 0 || id > 0xffffffff) return;
          detail = Object.freeze({ id });
          break;
        }
        default: return;
      }
      subscriptions.get(event)?.dispatchEvent(new CustomEvent(event, { detail }));
      return;
    }
    if (!data || typeof data.id !== 'string') return;
    const settle = pending.get(data.id);
    if (data.ok === true) settle?.(true, data.result);
    else if (data.ok === false && typeof data.error?.code === 'string') settle?.(false, data.error.code);
  }
  eventTarget.addEventListener(messageEvent, onMessage);

  window.addEventListener('pagehide', () => {
    clearTimeout(grantTimeout);
    grant(null);
    closing = true;
    for (const settle of pending.values()) settle(false, 'window_closed');
    eventTarget.removeEventListener(messageEvent, onMessage);
    subscriptions.clear();
    pendingTrayAction = undefined;
    latest.clear();
  });

  window.porticoDesktop = Object.freeze({
    ready,
    subscribe(event, listener) {
      let target = subscriptions.get(event);
      if (!target) subscriptions.set(event, target = new EventTarget());
      const handler = ({ detail }) => listener(detail);
      target.addEventListener(event, handler);
      if (latest.has(event)) listener(latest.get(event));
      if (event === 'tray.action' && pendingTrayAction) {
        const action = pendingTrayAction;
        pendingTrayAction = undefined;
        listener(action);
      }
      return () => target.removeEventListener(event, handler);
    },
    async call(method, params = {}, { signal } = {}) {
      if (!(await waitForGrant(signal))) throw new Error(closing ? 'window_closed' : 'bridge_timeout');
      const id = String(++sequence);
      const timeout = ['dialog.openFile', 'dialog.saveFile', 'dialog.selectFolder'].includes(method) ? 300_000 : 5_000;
      return send(id, `${documentId}:json:${JSON.stringify({ id, method, params })}`, signal, timeout);
    },
    async probeStale() {
      const observerPort = (await ready)?.observerPort;
      if (!observerPort) return;
      const stale = (documentId[0] === '0' ? '1' : '0') + documentId.slice(1);
      post(`${stale}:json:${JSON.stringify({ id: 'stale', method: 'fixture.read', params: {} })}`);
    },
  });
}
