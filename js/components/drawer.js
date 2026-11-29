// Shared open/close behaviour for side drawers: focus trap, Escape, scroll lock and aria-expanded.
export function bindDrawer({ targets, panel, openers = [], closers = [], onChange }) {
  let last = null;
  const isOpen = () => targets[0].classList.contains('is-open');
  const focusables = () => [...panel.querySelectorAll('a[href],button:not([disabled]),input,select,textarea')].filter((n) => n.offsetParent !== null || n === document.activeElement);
  const open = () => {
    if (isOpen()) return;
    last = document.activeElement;
    targets.forEach((t) => t.classList.add('is-open'));
    document.body.classList.add('is-locked');
    openers.forEach((o) => o.setAttribute('aria-expanded', 'true'));
    setTimeout(() => (focusables()[0] || panel).focus(), 60);
    onChange && onChange(true);
  };
  const close = () => {
    if (!isOpen()) return;
    targets.forEach((t) => t.classList.remove('is-open'));
    document.body.classList.remove('is-locked');
    openers.forEach((o) => o.setAttribute('aria-expanded', 'false'));
    last && last.focus && last.focus();
    onChange && onChange(false);
  };
  openers.forEach((o) => o.addEventListener('click', () => (isOpen() ? close() : open())));
  closers.forEach((c) => c.addEventListener('click', close));
  const onKey = (e) => {
    if (!isOpen()) return;
    if (e.key === 'Escape') return close();
    if (e.key !== 'Tab') return;
    const f = focusables(); if (!f.length) return;
    const first = f[0], end = f[f.length - 1];
    if (e.shiftKey && document.activeElement === first) { e.preventDefault(); end.focus(); }
    else if (!e.shiftKey && document.activeElement === end) { e.preventDefault(); first.focus(); }
  };
  document.addEventListener('keydown', onKey);
  return { open, close, isOpen, destroy: () => document.removeEventListener('keydown', onKey) };
}
