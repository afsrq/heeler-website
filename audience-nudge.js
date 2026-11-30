(() => {
  const nudge = document.querySelector('#audience-nudge');
  const close = document.querySelector('#close-audience-nudge');
  if (!nudge || !close) return;

  const key = 'blueherd-audience-nudge';
  let state = { shown: 0, chosen: false };
  try { state = { ...state, ...JSON.parse(sessionStorage.getItem(key) || '{}') }; } catch {}
  if (state.chosen || state.shown >= 2) return;

  let timer;
  let autoHideTimer;
  const save = () => {
    try { sessionStorage.setItem(key, JSON.stringify(state)); } catch {}
  };
  const show = () => {
    if (state.chosen || state.shown >= 2 || !nudge.hidden) return;
    nudge.hidden = false;
    requestAnimationFrame(() => nudge.classList.add('is-visible'));
    state.shown += 1;
    save();
    window.clearTimeout(autoHideTimer);
    autoHideTimer = window.setTimeout(() => {
      if (nudge.hidden) return;
      hide();
      if (state.shown < 2) schedule(120000);
    }, 18000);
  };
  const hide = () => {
    nudge.classList.remove('is-visible');
    window.setTimeout(() => { nudge.hidden = true; }, 260);
  };
  const schedule = (delay) => {
    window.clearTimeout(timer);
    timer = window.setTimeout(show, delay);
  };

  close.addEventListener('click', () => {
    window.clearTimeout(autoHideTimer);
    hide();
    if (state.shown < 2) schedule(120000);
  });
  nudge.querySelectorAll('[data-nudge-choice]').forEach((link) => link.addEventListener('click', () => {
    state.chosen = true;
    save();
  }));
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && !nudge.hidden) hide();
  });

  const onScroll = () => {
    if (window.scrollY > document.documentElement.scrollHeight * .24) {
      window.removeEventListener('scroll', onScroll);
      show();
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  schedule(14000);
})();
