import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';

const source = readFileSync(new URL('./static/bridge.js', import.meta.url), 'utf8');

function documentBridge(id, { webkit = false, topFrame = true } = {}) {
  const webview = new EventTarget();
  const window = new EventTarget();
  const sent = [];
  webview.postMessage = frame => sent.push(frame);
  window.top = topFrame ? window : {};
  if (webkit) {
    window.porticoWebKit = true;
    window.addEventListener('portico-page-message', ({ detail }) => sent.push(detail));
  } else {
    window.chrome = { webview };
  }
  runInNewContext(source, { window, EventTarget, CustomEvent, setTimeout, clearTimeout });
  const receive = data => webkit
    ? window.dispatchEvent(new CustomEvent('portico-native-message', { detail: data }))
    : webview.dispatchEvent(new MessageEvent('message', { data }));
  receive(`doc:${id}`);
  return { bridge: window.porticoDesktop, window, sent, receive };
}

test('events are scoped to the current document and sanitized before dispatch', () => {
  const id = 'a'.repeat(32);
  const page = documentBridge(id);
  const events = [];
  const emit = (document, payload) => page.receive({ document, event: 'window.resized', payload });
  const unsubscribe = page.bridge.subscribe('window.resized', value => events.push(JSON.stringify(value)));
  emit('b'.repeat(32), { width: 500, height: 400 });
  emit(id, { width: -1, height: 400 });
  emit(id, { width: 600, height: 400, unexpected: 'discarded' });
  unsubscribe();
  emit(id, { width: 700, height: 400 });
  assert.deepEqual(events, ['{"width":600,"height":400}']);
  page.bridge.subscribe('window.resized', value => events.push(String(value.width)));
  page.window.dispatchEvent(new Event('pagehide'));
  emit(id, { width: 800, height: 400 });
  assert.deepEqual(events, ['{"width":600,"height":400}', '700']);
});

test('tray Show received during hydration reaches the first subscriber only', () => {
  const id = 'd'.repeat(32);
  const page = documentBridge(id);
  const payload = { id: 'tray', action: 'show' };
  page.receive({ document: id, event: 'tray.action', payload });
  page.receive({ document: 'e'.repeat(32), event: 'tray.action', payload: { ...payload, action: 'exit' } });
  const actions = [];
  const stop = page.bridge.subscribe('tray.action', ({ action }) => actions.push(action));
  stop();
  page.bridge.subscribe('tray.action', ({ action }) => actions.push(action));
  assert.deepEqual(actions, ['show']);
});

test('aborting one request preserves the others; beforeClose settles pending calls', async () => {
  const id = 'c'.repeat(32);
  const page = documentBridge(id);
  const abort = new AbortController();
  const canceled = page.bridge.call('fixture.read', {}, { signal: abort.signal });
  const other = page.bridge.call('fixture.read');
  await new Promise(resolve => setImmediate(resolve));
  const [first, second] = page.sent.map(frame => JSON.parse(frame.split(':json:')[1]).id);
  const rejected = assert.rejects(canceled, { message: 'bridge_canceled' });
  abort.abort();
  await rejected;
  assert.equal(page.sent.at(-1), `${id}:cancel:${first}`);
  page.receive({ id: second, ok: true, result: 42 });
  assert.equal(await other, 42);
  const pending = assert.rejects(page.bridge.call('fixture.read'), { message: 'window_closed' });
  await new Promise(resolve => setImmediate(resolve));
  let closed = false;
  page.bridge.subscribe('window.beforeClose', () => { closed = true; });
  page.receive({ document: id, event: 'window.beforeClose', payload: null });
  await pending;
  assert.equal(closed, true);
  await assert.rejects(page.bridge.call('fixture.read'), { message: 'window_closed' });
});

test('WebKitGTK exchanges a document grant and calls only in the top frame', async () => {
  const id = 'f'.repeat(32);
  const page = documentBridge(id, { webkit: true });
  const reply = page.bridge.call('runtime.capabilities');
  await new Promise(resolve => setImmediate(resolve));
  assert.equal(page.sent[0], `${id}:json:{"id":"1","method":"runtime.capabilities","params":{}}`);
  page.receive({ id: '1', ok: true, result: { tray: 'unavailable' } });
  assert.deepEqual(await reply, { tray: 'unavailable' });

  const frame = documentBridge(id, { webkit: true, topFrame: false });
  assert.equal(frame.bridge, undefined);
});
