import { logoMark, icon, themeToggle } from './ui.js';
import { business, waLink } from '../data/business.js';
import { bindDrawer } from './drawer.js';

const LINKS = [['', 'Home and gallery'], ['about', 'About and catalogue'], ['contact', 'Contact']];
const tel = `tel:+${business.whatsapp}`;

export const Navbar = () => `
<header class="nav">
  <div class="container nav__bar">
    <a class="brand" href="#/">${logoMark(36)}<span class="brand__text"><span class="brand__name">${business.name}</span><span class="brand__tag">${business.tagline}</span></span></a>
    <nav class="nav__links" aria-label="Main"><span class="nav__ind" aria-hidden="true"></span>${LINKS.map(([r, t]) => `<a href="#/${r}" data-route="${r}">${t}</a>`).join('')}</nav>
    <div class="nav__tools">
      ${themeToggle()}
      <a class="btn btn--primary nav__cta" href="#/about/order">${icon('whatsapp')}Your order <span class="count" data-count hidden>0</span></a>
      <button class="burger" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer"><span></span><span></span><span></span></button>
    </div>
  </div>
</header>
<div class="drawer" id="drawer">
  <div class="drawer__scrim" data-drawer-close></div>
  <aside class="drawer__panel" role="dialog" aria-modal="true" aria-label="Menu">
    <div class="drawer__head"><a class="brand" href="#/">${logoMark(32)}<span class="brand__text"><span class="brand__name">${business.name}</span></span></a>
      <button class="drawer__close" type="button" data-drawer-close aria-label="Close menu">${icon('close')}</button></div>
    <nav class="drawer__links" aria-label="Menu">${LINKS.map(([r, t], i) => `<a href="#/${r}" data-route="${r}" style="--i:${i}">${t}<span aria-hidden="true">→</span></a>`).join('')}</nav>
    <div class="drawer__mid">
      <a class="btn btn--primary" href="#/about/order">${icon('whatsapp')}Your order <span class="count" data-count hidden>0</span></a>
      <div class="drawer__row"><span>Dark mode</span>${themeToggle()}</div>
    </div>
    <div class="drawer__contact">
      <a href="${waLink('Hello, I’d like to make an enquiry.')}" target="_blank" rel="noopener">${icon('whatsapp')}Chat on WhatsApp</a>
      <a href="${tel}">${business.phoneDisplay}</a>
      <span>${business.address}</span>
    </div>
  </aside>
</div>
<a class="fab" href="#/about/order" hidden>${icon('whatsapp')}Your order <span class="count" data-count>0</span></a>`;

function moveInd() {
  const ind = document.querySelector('.nav__ind');
  const a = document.querySelector('.nav__links a[aria-current="page"]');
  if (!ind || !a) return;
  ind.style.width = a.offsetWidth + 'px';
  ind.style.transform = `translateX(${a.offsetLeft}px)`;
}
export function setActive(route) {
  document.querySelectorAll('.nav__links a, .drawer__links a').forEach((a) => (a.dataset.route === route ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current')));
  moveInd();
}

export function mountNavbar(root, store) {
  const drawer = bindDrawer({ targets: [root.querySelector('#drawer')], panel: root.querySelector('.drawer__panel'), openers: [root.querySelector('.burger')], closers: [...root.querySelectorAll('[data-drawer-close]')] });
  root.querySelector('.drawer__links').addEventListener('click', (e) => { if (e.target.closest('a')) drawer.close(); });
  root.querySelector('.drawer__mid .btn').addEventListener('click', () => drawer.close());
  const toggles = [...root.querySelectorAll('.theme')];
  const sync = () => { const dark = document.documentElement.dataset.theme === 'dark'; toggles.forEach((b) => b.setAttribute('aria-checked', dark)); };
  const flip = async (btn) => {
    const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => { document.documentElement.dataset.theme = next; try { localStorage.setItem('tbc-theme', next); } catch {} sync(); };
    if (!document.startViewTransition || matchMedia('(prefers-reduced-motion: reduce)').matches) return apply();
    const r = btn.getBoundingClientRect();
    const x = r.left + r.width / 2, y = r.top + r.height / 2;
    const rad = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    const vt = document.startViewTransition(apply);
    await vt.ready;
    document.documentElement.animate({ clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${rad}px at ${x}px ${y}px)`] }, { duration: 750, easing: 'cubic-bezier(.22,1,.36,1)', pseudoElement: '::view-transition-new(root)' });
  };
  toggles.forEach((b) => b.addEventListener('click', () => flip(b)));
  const counts = [...root.querySelectorAll('[data-count]')];
  const fab = root.querySelector('.fab');
  const update = () => { const n = Object.keys(store.state.items).length; counts.forEach((c) => { c.textContent = n; if (!c.closest('.fab')) c.hidden = n === 0; }); fab.hidden = n === 0; };
  sync(); update();
  store.subscribe(update);
  addEventListener('resize', moveInd);
  document.fonts && document.fonts.ready.then(moveInd);
  return { close: drawer.close };
}
