(() => {
  const bar = document.querySelector('nav.portfolio-bar');
  if (!bar) return;
  const mode = bar.querySelector('.cc-mode');
  const useRoot = ['friends','kiosk','resume'].includes(bar.dataset.case);
  function apply(dark) {
    (useRoot ? document.documentElement : document.body).classList.toggle(useRoot ? 'dark' : 'dark-mode', dark);
    mode.setAttribute('aria-pressed',String(dark));
  }
  try { apply((localStorage.getItem('theme') || localStorage.getItem('field-guide-theme')) === 'dark'); } catch { apply(false); }
  mode.addEventListener('click', () => {
    const dark = mode.getAttribute('aria-pressed') !== 'true';
    apply(dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch {}
  });
  const contact = bar.querySelector('.cc-contact');
  const trigger = contact.querySelector('button');
  const menu = contact.querySelector('#cc-menu');
  function open(show) {
    menu.hidden = !show;
    trigger.setAttribute('aria-expanded',String(show));
  }
  let hovering = false;
  contact.addEventListener('pointerenter', event => {
    if (event.pointerType === 'mouse' && menu.hidden) { hovering = true; open(true); }
  });
  contact.addEventListener('pointerleave', event => {
    if (event.pointerType === 'mouse' && hovering && !menu.contains(document.activeElement)) open(false);
    hovering = false;
  });
  trigger.addEventListener('click', () => { open(hovering || menu.hidden); hovering = false; });
  document.addEventListener('click', event => { if (!contact.contains(event.target)) open(false); });
  document.addEventListener('focusin', event => { if (!contact.contains(event.target)) open(false); });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && !menu.hidden) { open(false); trigger.focus(); }
  });
  window.addEventListener('pageshow', () => {
    try { const value=localStorage.getItem('theme'); if(value) apply(value==='dark'); } catch {}
  });
})();