import { business, waLink } from '../data/business.js';
import { zones } from '../data/vehicles.js';
import { categories } from '../data/products.js';
import { icon, logoMark } from './ui.js';

export const Footer = () => `
<footer class="footer">
  <div class="container">
    <div class="footer__cta">
      <div><h2>Need materials moved or bought?</h2><p>Message us and we come back with details, including prices.</p></div>
      <div class="footer__cta-actions">
        <a class="btn btn--primary" href="${waLink('Hello, I’d like to make an enquiry.')}" target="_blank" rel="noopener">${icon('whatsapp')}Chat on WhatsApp</a>
        <a class="btn btn--ghost" href="tel:+${business.whatsapp}">Call ${business.phoneDisplay}</a>
      </div>
    </div>
    <div class="footer__grid">
      <div class="footer__brand"><div class="id">${logoMark(40)}<h3>${business.name}</h3></div><p>${business.tagline}.</p><p>${business.address}</p><p>${business.location}</p></div>
      <details class="fcol" open><summary><h3>Pages</h3></summary><ul><li><a href="#/">Home and gallery</a></li><li><a href="#/about">About and catalogue</a></li><li><a href="#/contact">Contact</a></li></ul></details>
      <details class="fcol" open><summary><h3>Catalogue</h3></summary><ul>${categories.map((c) => `<li><a href="#/about/catalogue">${c.label}</a></li>`).join('')}<li><a href="#/about/services">Transport and purchases</a></li></ul></details>
      <details class="fcol" open><summary><h3>Where we deliver</h3></summary><ul>${zones.filter((z) => z.id !== 'other').map((z) => `<li><a href="#/contact">${z.name}</a></li>`).join('')}</ul></details>
    </div>
    <div class="footer__legal"><span>© ${new Date().getFullYear()} ${business.name}. <a href="admin.html">Staff sign in</a></span><button class="totop" type="button">Back to top <span aria-hidden="true">↑</span></button></div>
  </div>
</footer>`;

export function mountFooter(root) {
  const cols = [...root.querySelectorAll('.fcol')];
  const mq = matchMedia('(max-width: 760px)');
  const sync = () => cols.forEach((c) => (mq.matches ? c.removeAttribute('open') : c.setAttribute('open', '')));
  sync();
  mq.addEventListener('change', sync);
  root.querySelector('.totop').addEventListener('click', () => scrollTo({ top: 0, behavior: 'smooth' }));
}
