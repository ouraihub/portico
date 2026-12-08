export function wireWorkspace(workspace: HTMLElement, showDashboardSection: (section: string, label: string) => void) {
  const links = Array.from(workspace.querySelectorAll<HTMLAnchorElement>('#workspace-nav a'));
  const panels = Array.from(workspace.querySelectorAll<HTMLElement>('[data-panel]'));
  // Keep the density rendered by Zig until the native form submits a new choice.
  const previewSearch = location.pathname === '/preview' ? location.search : '';

  function render(focus = false) {
    const panel = panels.find(item => item.dataset.panel === location.pathname);
    if (!panel) return;

    const subsection = links.find(link => link.pathname === location.pathname && link.hash && link.hash === location.hash);
    const current = subsection ?? links.find(link => link.pathname === location.pathname && !link.hash);
    showDashboardSection(subsection?.hash.slice(1) ?? '', subsection?.textContent ?? '');
    for (const item of panels) item.hidden = item !== panel;
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', subsection ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
    document.title = panel.dataset.title!;
    if (focus) {
      panel.querySelector<HTMLElement>('h1')?.focus({ preventScroll: true });
      window.scrollTo(0, 0);
    }
  }

  workspace.addEventListener('click', event => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const link = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>('a[href^="/"]') : null;
    if (!link || (link.target && link.target !== '_self') || link.hasAttribute('download')) return;
    const url = new URL(link.href);
    if (url.origin !== location.origin || !panels.some(panel => panel.dataset.panel === url.pathname)) return;
    if (url.pathname === '/preview' && url.search && url.search !== previewSearch) return;

    event.preventDefault();
    if (url.pathname === '/preview' && !url.search) url.search = previewSearch;
    if (url.href !== location.href) history.pushState(null, '', url);
    render(true);
  });

  window.addEventListener('popstate', () => render());
  render();
}
