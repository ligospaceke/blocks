import { PageHero } from '../components/Hero.js';
import { ContactForm, mountContactForm } from '../components/ContactForm.js';
import { business, waLink } from '../data/business.js';
import { icon } from '../components/ui.js';

export const title = 'Contact | Susan Imara Logistics';
const q = encodeURIComponent(business.mapQuery);
export const render = () => `
${PageHero({ lines: ['Write to us, or', 'come and see the yard'], text: 'Send your message and it opens in WhatsApp, so you get a reply where you already chat.', img: 'assets/images/sand-heaps.jpg', alt: 'A heap of red earth beside a heap of sand' })}
<section class="contact" id="contact">
  <div class="container contact__grid">
    <div data-reveal>${ContactForm()}
      <div class="ways"><a href="${waLink('Hello, I’d like to place an order.')}" target="_blank" rel="noopener">${icon('whatsapp')}Chat on WhatsApp</a>
        <span>${business.phoneDisplay}</span><span>${icon('location')} ${business.address}</span></div></div>
    <div class="map" data-reveal style="--i:1"><div class="map__frame"><iframe title="Map of ${business.mapQuery}" src="https://www.google.com/maps?q=${q}&output=embed" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen></iframe></div>
      <a class="map__link" href="https://www.google.com/maps/search/?api=1&query=${q}" target="_blank" rel="noopener">Open in Google Maps</a></div>
  </div>
</section>`;
export function mount(root) { mountContactForm(root); return []; }
