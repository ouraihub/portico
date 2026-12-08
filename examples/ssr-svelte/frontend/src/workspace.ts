export function wireWorkspace(
  workspace: HTMLElement,
  showDashboardSection: (section: string) => void,
  showGallery: (active: boolean) => void,
) {
  const links = Array.from(workspace.querySelectorAll<HTMLAnchorElement>('#workspace-nav a'));
  const panels = Array.from(workspace.querySelectorAll<HTMLElement>('[data-panel]'));
  const menu = workspace.querySelector<HTMLButtonElement>('#workspace-menu')!;
  const menuLabel = menu.querySelector('span')!;
  const dashboardHeading = workspace.querySelector('[data-panel="/workbench"] h1')!;
  const overviewTitle = dashboardHeading.textContent;

  function setMenu(open: boolean) {
    menu.setAttribute('aria-expanded', String(open));
  }

  menu.hidden = false;
  menu.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
  workspace.querySelector('.dashboard-sidebar')!.addEventListener('keydown', event => {
    if (!(event instanceof KeyboardEvent) || event.key !== 'Escape' || menu.getAttribute('aria-expanded') !== 'true') return;
    setMenu(false);
    menu.focus();
  });
  // Keep the density rendered by Zig until the native form submits a new choice.
  const previewSearch = location.pathname === '/preview' ? location.search : '';

  function render(focus = false) {
    const panel = panels.find(item => item.dataset.panel === location.pathname);
    if (!panel) return;

    const subsection = links.find(link => link.pathname === location.pathname && link.hash && link.hash === location.hash);
    const current = subsection ?? links.find(link => link.pathname === location.pathname && !link.hash);
    showDashboardSection(subsection?.hash.slice(1) ?? '');
    dashboardHeading.textContent = subsection?.textContent ?? overviewTitle;
    if (current) menuLabel.textContent = current.textContent;
    setMenu(false);
    for (const item of panels) item.hidden = item !== panel;
    showGallery(location.pathname === '/components');
    for (const link of links) {
      if (link === current) link.setAttribute('aria-current', subsection ? 'location' : 'page');
      else link.removeAttribute('aria-current');
    }
    document.title = subsection ? `${subsection.textContent} · Portico` : panel.dataset.title!;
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
