<script>
  import { onMount } from 'svelte';
  import { checkDevFixture, desktopBridge } from './ipc';

  let { deep = false } = $props();
  let health = $state('Checking local service...');
  let grant = $state(null);
  let healthy = $state(false);
  let redirect = $state('Check redirect isolation');
  let redirectPending = $state(false);
  let diagnostic = $state('');
  let nativeStatus = $state('');
  let windowSize = $state('');
  let windowFocus = $state('');
  let slowRequest = $state();
  let capabilities = $state('');
  let shellAvailable = $state(false);
  let shellEvent = $state('');
  const shortcut = { id: 17, modifiers: 0x4003, key: 0x79 }; // Ctrl+Alt+F10, no repeat

  onMount(() => {
    if (import.meta.env.DEV) return;
    const bridge = desktopBridge();
    const resize = bridge.subscribe('window.resized', ({ width, height }) => { windowSize = `Native size: ${width} × ${height}`; });
    const focus = bridge.subscribe('window.focused', (focused) => { windowFocus = focused ? 'Native window focused' : 'Native window unfocused'; });
    const tray = bridge.subscribe('tray.action', ({ action }) => { shellEvent = `Tray: ${action}`; });
    const notification = bridge.subscribe('notification.action', ({ action }) => { shellEvent = `Notification: ${action}`; });
    const hotkey = bridge.subscribe('shortcut.activated', ({ id }) => { shellEvent = `Shortcut: ${id}`; });
    return () => { resize(); focus(); tray(); notification(); hotkey(); };
  });

  onMount(async () => {
    try {
      if (import.meta.env.DEV) {
        await checkDevFixture();
        health = 'Vite fixture API is ready; native bridge is disabled.';
        return;
      }
      const bridge = desktopBridge();
      grant = await bridge.ready;
      if (!grant) throw new Error('no document grant');
      await bridge.call('fixture.read');
      await bridge.call('fixture.write');
      const matrix = await bridge.call('runtime.capabilities');
      const kinds = matrix.pathKinds?.join(',') ?? 'none';
      capabilities = `Clipboard: ${matrix.clipboard}; dialogs: ${matrix.file_dialog}; paths: ${kinds}`;
      shellAvailable = matrix.file_dialog === 'available';
      healthy = true;
      const reloaded = performance.getEntriesByType('navigation')[0]?.type === 'reload';
      health = deep
        ? reloaded ? 'Desktop deep link reloaded.' : 'Desktop deep link is ready.'
        : reloaded ? 'Local Portico API is ready after reload.' : 'Local Portico API is ready.';
    } catch (error) {
      health = import.meta.env.DEV && error instanceof Error
        ? `Development fixture unavailable: ${error.message}`
        : 'Local Portico API is unavailable.';
    }
  });

  async function checkRedirect() {
    redirectPending = true;
    try {
      await desktopBridge().call('fixture.redirect');
      redirect = 'Redirect response stopped.';
    } catch {
      redirect = 'Redirect probe failed.';
    } finally {
      redirectPending = false;
    }
  }

  function checkNavigation() {
    diagnostic = 'External navigation check sent.';
    location.assign(`http://127.0.0.1:${grant.observerPort}/navigation`);
  }

  function checkPopup() {
    diagnostic = 'New window check sent.';
    window.open(`http://127.0.0.1:${grant.observerPort}/popup`, '_blank');
  }

  async function checkStale() {
    await desktopBridge().probeStale();
    diagnostic = 'Stale document check sent.';
  }

  async function checkUnknown() {
    try {
      await desktopBridge().call('fixture.unknown');
      diagnostic = 'Unknown operation unexpectedly succeeded.';
    } catch (error) {
      diagnostic = error.message === 'unknown_command'
        ? 'Unknown operation rejected.' : 'Unknown operation check failed.';
    }
  }

  async function checkInvalidParams() {
    try {
      await desktopBridge().call('fixture.read', { unexpected: true });
      diagnostic = 'Invalid parameters unexpectedly succeeded.';
    } catch (error) {
      diagnostic = error.message === 'invalid_params'
        ? 'Invalid parameters rejected.' : 'Invalid parameter check failed.';
    }
  }

  function checkCsp() {
    const origin = `http://127.0.0.1:${grant.observerPort}`;
    const target = `${origin}/csp`;
    const directives = new Set(['script-src-elem', 'connect-src', 'frame-src']);
    function onViolation(event) {
      // Chromium can report only the origin for a blocked cross-origin URL.
      if (event.disposition !== 'enforce' ||
          (event.blockedURI !== origin && !event.blockedURI.startsWith(`${origin}/`))) return;
      directives.delete(event.effectiveDirective);
      if (!directives.size) {
        document.removeEventListener('securitypolicyviolation', onViolation);
        diagnostic = 'CSP blocked script, connection and frame.';
      }
    }
    document.addEventListener('securitypolicyviolation', onViolation);
    const script = document.createElement('script');
    script.src = `${target}/script.js`;
    document.body.append(script);
    const frame = document.createElement('iframe');
    frame.hidden = true;
    frame.title = 'CSP acceptance probe';
    frame.src = `${target}/frame`;
    document.body.append(frame);
    fetch(`${target}/connect`).catch(() => {});
  }

  async function startSlow() {
    const controller = new AbortController();
    slowRequest = controller;
    diagnostic = 'Slow read requested.';
    try {
      await desktopBridge().call('fixture.slow', {}, { signal: controller.signal });
      diagnostic = 'Slow read completed.';
    } catch (error) {
      diagnostic = error.message === 'bridge_canceled' ? 'Slow read canceled.' : 'Slow read did not complete.';
    } finally {
      slowRequest = undefined;
    }
  }

  async function nativeAction(method, params) {
    try {
      const result = await desktopBridge().call(method, params);
      nativeStatus = `${method}: ${method.startsWith('dialog.') ? result === null ? 'canceled' : result : 'ok'}`;
    } catch (error) {
      nativeStatus = `${method}: ${error.message}`;
    }
  }
</script>

<main>
  <h1>Portico Desktop</h1>
  <p id="health" role="status">{health}</p>
  <p>{windowSize}</p>
  <p>{windowFocus}</p>
  <p>{capabilities}</p>
  <button id="refresh" type="button" onclick={() => location.reload()}>Refresh page</button>
  <button type="button" disabled={!healthy} onclick={() => nativeAction('window.minimize')}>Minimize window</button>
  <button type="button" disabled={!healthy} onclick={() => nativeAction('window.toggleMaximize')}>Toggle maximize</button>
  <button type="button" disabled={!healthy} onclick={() => nativeAction('clipboard.write', { text: 'Portico Desktop — 示例' })}>Copy sample text</button>
  <button type="button" disabled={!healthy} onclick={() => nativeAction('window.close')}>Close window</button>
  <p role="status">{nativeStatus}</p>
  <button type="button" disabled={!healthy} onclick={() => nativeAction('dialog.openFile')}>Open file</button>
  {#if shellAvailable}
    <button type="button" onclick={() => nativeAction('dialog.saveFile')}>Save file</button>
    <button type="button" onclick={() => nativeAction('dialog.selectFolder')}>Select folder</button>
    <button type="button" onclick={() => nativeAction('notification.show', { title: 'Portico test', body: 'Click to activate the sample notification.' })}>Show notification</button>
    <button type="button" onclick={() => nativeAction('tray.create', { label: 'Portico shell test' })}>Create tray</button>
    <button type="button" onclick={() => nativeAction('tray.update', { label: 'Portico shell test updated' })}>Update tray</button>
    <button type="button" onclick={() => nativeAction('tray.destroy')}>Remove tray</button>
    <button type="button" onclick={() => nativeAction('shortcut.register', shortcut)}>Register shortcut</button>
    <button type="button" onclick={() => nativeAction('shortcut.unregister', { id: shortcut.id })}>Unregister shortcut</button>
    <button type="button" onclick={() => nativeAction('shell.openExternal', { url: 'https://example.com/' })}>Open approved link</button>
    <button type="button" onclick={() => nativeAction('shell.openExternal', { url: 'https://example.com/other' })}>Open unapproved link</button>
    <p role="status">{shellEvent}</p>
  {/if}
  <button id="redirect-probe" type="button" onclick={checkRedirect}
    disabled={!healthy || !grant?.observerPort || redirectPending || redirect !== 'Check redirect isolation'}>{redirect}</button>
  {#if grant?.observerPort}
    <button type="button" disabled={!healthy || redirectPending} onclick={checkNavigation}>Check external navigation</button>
    <button type="button" disabled={!healthy || redirectPending} onclick={checkPopup}>Check new window</button>
    <button type="button" disabled={!healthy || redirectPending} onclick={checkStale}>Check stale document</button>
    <button type="button" disabled={!healthy || redirectPending} onclick={checkUnknown}>Check unknown operation</button>
    <button type="button" disabled={!healthy || redirectPending} onclick={checkInvalidParams}>Check invalid parameters</button>
    <button type="button" disabled={!healthy || redirectPending} onclick={checkCsp}>Check CSP</button>
    <button type="button" disabled={!healthy || redirectPending || !!slowRequest} onclick={startSlow}>Start slow read</button>
    <button type="button" disabled={!slowRequest} onclick={() => slowRequest?.abort()}>Cancel slow read</button>
    <button type="button" onclick={async () => {
      try {
        await desktopBridge().call('fixture.read');
        diagnostic = 'Read after cancellation completed.';
      } catch { diagnostic = 'Read after cancellation failed.'; }
    }}>Read after cancellation</button>
    <p>Document grant ready.</p>
    <p role="status">{diagnostic}</p>
  {/if}
</main>
