(() => {
  const storageKey = 'blueherd-scroll-target';
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)').matches;

  const scrollToTarget = (id, behavior = 'smooth') => {
    const target = document.getElementById(decodeURIComponent(id));
    if (!target) return false;
    target.scrollIntoView({ behavior: reducedMotion ? 'auto' : behavior, block: 'start' });
    return true;
  };

  const cleanCurrentUrl = () => {
    history.replaceState(history.state, '', location.pathname + location.search);
  };

  const settleOnTarget = (id) => {
    const go = () => scrollToTarget(id, 'auto');
    requestAnimationFrame(go);
    if (document.readyState !== 'complete') addEventListener('load', go, { once: true });
  };

  document.addEventListener('click', (event) => {
    const link = event.target.closest('a[href]');
    if (!link || event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || link.target || link.hasAttribute('download')) return;

    const url = new URL(link.href, location.href);
    if (url.origin !== location.origin || !url.hash) return;
    const id = url.hash.slice(1);
    if (!id) return;

    const samePage = url.pathname === location.pathname;
    if (samePage) {
      if (!scrollToTarget(id)) return;
      event.preventDefault();
      cleanCurrentUrl();
      return;
    }

    event.preventDefault();
    try {
      sessionStorage.setItem(storageKey, JSON.stringify({ path: url.pathname, id, time: Date.now() }));
    } catch {}
    location.assign(url.pathname + url.search);
  });

  const restoreCrossPageTarget = () => {
    let saved;
    try {
      saved = JSON.parse(sessionStorage.getItem(storageKey) || 'null');
      sessionStorage.removeItem(storageKey);
    } catch {}
    if (!saved || saved.path !== location.pathname || Date.now() - saved.time > 15000) return false;
    settleOnTarget(saved.id);
    return true;
  };

  if (!restoreCrossPageTarget() && location.hash) {
    const id = location.hash.slice(1);
    settleOnTarget(id);
    cleanCurrentUrl();
  }
})();
