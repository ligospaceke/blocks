import { business, waLink } from '../data/business.js';
import { zones } from '../data/vehicles.js';
import { icon, logoMark } from './ui.js';
export const Footer = () => `
<footer class="footer">
  <div class="container">
    <div class="footer__grid">
      <div><div style="display:flex;align-items:center;gap:12px;margin-bottom:16px">${logoMark(36)}<h3 style="margin:0">${business.name}</h3></div><p>${business.tagline}.</p><p>${business.address}</p></div>
      <div><h3>Pages</h3><ul><li><a href="#/">Home and gallery</a></li><li><a href="#/about">About and catalogue</a></li><li><a href="#/contact">Contact</a></li></ul></div>
      <div><h3>Order</h3><ul>
        <li><a href="${waLink('Hello, I’d like to place an order.')}" target="_blank" rel="noopener">${icon('whatsapp')}WhatsApp us</a></li>
        <li>${business.phoneDisplay}</li></ul></div>
      <div><h3>Where we deliver</h3><ul>${zones.filter((z) => z.id !== 'other').map((z) => `<li>${z.name}</li>`).join('')}</ul></div>
    </div>
    <p class="footer__legal"><span>© ${new Date().getFullYear()} ${business.name}</span><a href="admin.html">Staff sign in</a></p>
  </div>
</footer>`;
