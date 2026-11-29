import { products, categories, priceLine, stepFor } from '../data/products.js';
import { photo, icon } from './ui.js';
import { bindDrawer } from './drawer.js';

const TABS = [{ id: 'all', label: 'All products' }, ...categories];
const count = (id) => products.filter((p) => id === 'all' || p.category === id).length;

export const Catalogue = () => `
<section class="section" id="catalogue">
  <div class="container">
    <div class="section__head" data-reveal><h2>Catalogue</h2><p class="muted">Add what you need and send your order on WhatsApp. We reply with prices and delivery. Contact us for details on anything not listed.</p></div>
    <div class="catalogue">
      <button class="btn btn--ghost cat-toggle" type="button" aria-expanded="false" aria-controls="cat-nav"><span class="burger-mini" aria-hidden="true"><i></i><i></i><i></i></span><span>Categories: <b data-current>All products</b></span></button>
      <div class="cat-scrim" data-cat-close></div>
      <aside class="cat-nav" id="cat-nav" aria-label="Categories">
        <div class="cat-nav__head"><h3>Categories</h3><button class="cat-close" type="button" data-cat-close aria-label="Close categories">${icon('close')}</button></div>
        <ul>${TABS.map((t) => `<li><button type="button" data-tab="${t.id}" aria-pressed="false"><span>${t.label}</span><span class="cat-count">${count(t.id)}</span></button></li>`).join('')}</ul>
        <p class="small">Prices are shared on request. Contact us for anything not listed, including transport and purchases.</p>
        <a class="btn btn--ghost" href="#/contact">Contact us</a>
      </aside>
      <div class="pgrid" id="catalogue-list"></div>
    </div>
  </div>
</section>`;

export function mountCatalogue(root, store) {
  const list = root.querySelector('#catalogue-list');
  const nav = root.querySelector('#cat-nav');
  const scrim = root.querySelector('.cat-scrim');
  const toggle = root.querySelector('.cat-toggle');
  const drawer = bindDrawer({ targets: [nav, scrim], panel: nav, openers: [toggle], closers: [...root.querySelectorAll('[data-cat-close]')] });
  let cat = 'all';
  const card = (p) => {
    const q = store.state.items[p.id] || 0;
    const ctl = p.available === false
      ? '<p class="stock">Out of stock</p>'
      : q
        ? `<div class="stepper" role="group" aria-label="Quantity for ${p.name}"><button type="button" data-step="-" aria-label="Fewer ${p.name}">−</button><input type="number" min="0" inputmode="numeric" value="${q}" aria-label="${p.name} quantity"><button type="button" data-step="+" aria-label="More ${p.name}">+</button></div>`
        : '<button class="btn btn--ghost" type="button" data-step="+">Add to order</button>';
    return `<article class="pcard" data-id="${p.id}">${photo(p.image, p.name)}<div class="pcard__body"><h3>${p.name}</h3><p class="pcard__spec">${p.spec}</p><p class="pcard__use">${p.use}</p><p class="pcard__price">${priceLine(p)}</p>${ctl}</div></article>`;
  };
  const render = () => {
    nav.querySelectorAll('[data-tab]').forEach((t) => t.setAttribute('aria-pressed', t.dataset.tab === cat));
    toggle.querySelector('[data-current]').textContent = TABS.find((t) => t.id === cat).label;
    list.innerHTML = products.filter((p) => cat === 'all' || p.category === cat).map(card).join('');
  };
  const section = root.querySelector('#catalogue');
  section.addEventListener('click', (e) => {
    const tab = e.target.closest('[data-tab]');
    if (tab) { cat = tab.dataset.tab; render(); return drawer.close(); }
    const b = e.target.closest('[data-step]');
    if (b) {
      const id = b.closest('[data-id]').dataset.id;
      const p = products.find((x) => x.id === id);
      store.setQty(id, (store.state.items[id] || 0) + (b.dataset.step === '+' ? stepFor(p) : -stepFor(p)));
    }
  });
  section.addEventListener('change', (e) => { if (e.target.matches('.stepper input')) store.setQty(e.target.closest('[data-id]').dataset.id, e.target.value); });
  render();
  return [store.subscribe(() => { if (document.activeElement?.tagName !== 'INPUT') render(); }), drawer.destroy, drawer.close];
}
