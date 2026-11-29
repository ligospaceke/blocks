import { Hero } from '../components/Hero.js';
import { Story, mountStory } from '../components/Story.js';
import { Gallery, mountGallery } from '../components/Gallery.js';
import { photo } from '../components/ui.js';

export const title = 'Susan Imara Logistics | Building stone, bricks, sand and ballast';
export const render = () => `
${Hero()}${Story()}${Gallery()}
<section class="closer container" data-io>
  <div class="closer__copy">
    <h2 data-reveal>Planning a build? Tell us what you need.</h2>
    <p class="muted" data-reveal style="--i:1;max-width:44ch">Browse the catalogue, build your order and send it on WhatsApp. We reply with prices and delivery, or write to us if you want to talk it through.</p>
    <div style="display:flex;gap:12px;flex-wrap:wrap" data-reveal style="--i:2"><a class="btn btn--primary" href="#/about/catalogue">Browse the catalogue</a><a class="btn btn--ghost" href="#/contact">Contact us</a></div>
  </div>
  <div data-reveal style="--i:2">${photo('assets/images/stone-wall.jpg', 'A wall of stacked blocks above a heap of ballast')}</div>
</section>`;
export function mount(root) {
  mountGallery(root);
  return mountStory(root);
}
