import { products } from '../data/products.js';
import { vehicles, zones } from '../data/vehicles.js';
import { waLink } from '../data/business.js';
import { icon, photo } from './ui.js';

const names = (cat) => products.filter((p) => p.category === cat).map((p) => `<li>${p.name}</li>`).join('');

export const Areas = () => `<ul class="areas" aria-label="Delivery areas">${zones.map((z) => `<li>${icon('location')}${z.name}${z.fee != null ? ` <small>KES ${z.fee.toLocaleString('en-KE')} per trip</small>` : ''}</li>`).join('')}</ul>`;

export const Pillars = () => `
<div class="pillars" data-stagger>
  <article class="pillar"><h3>Blocks</h3><p class="muted">Mawe ya 9, 7 and 5, and foundation stone.</p><ul>${names('blocks')}</ul></article>
  <article class="pillar"><h3>Bricks</h3><p class="muted">Machine-cut and cast bricks, and other types on request.</p><ul>${names('bricks')}</ul></article>
  <article class="pillar"><h3>Sand and ballast</h3><p class="muted">Sold by the truck load.</p><ul>${names('sand')}</ul></article>
  <article class="pillar"><h3>Transport and purchases</h3><p class="muted">We move materials and buy on your behalf, for any asset. Contact us for details, including prices.</p>
    <ul>${vehicles.map((v) => `<li>${v.name}</li>`).join('')}</ul></article>
</div>`;

export const Services = () => `
<div class="services" data-reveal>
  <p class="muted">Our tippers and canters carry more than what is in the catalogue. We transport materials for you, and we can buy on your behalf, for any asset. Tell us what you need moved or bought and we will come back with the details, including prices.</p>
  <div class="services__actions">
    <a class="btn btn--primary" href="${waLink('Hello, I’d like details and prices for transport or a purchase.')}" target="_blank" rel="noopener">${icon('whatsapp')}Ask on WhatsApp</a>
    <a class="btn btn--ghost" href="#/contact">Contact us</a>
  </div>
</div>`;

export const Fleet = () => `
<div class="fleet" data-stagger>${vehicles.map((v) => `
  <article class="vehicle">${photo(v.image, v.alt)}
    <div class="vehicle__body"><h3>${v.name}</h3><p class="muted">${v.blurb}</p><p class="vehicle__role">${v.role}</p>
      <a class="btn btn--ghost" href="${waLink(`Hello, I’d like to ask about the ${v.name} for a delivery.`)}" target="_blank" rel="noopener">${icon('whatsapp')}Ask about this truck</a></div>
  </article>`).join('')}
</div>`;
