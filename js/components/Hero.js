import { icon } from './ui.js';
import { Topo } from './Topo.js';
export const Hero = () => `
<section class="hero" data-io>
  ${Topo(true)}
  <div class="hero__copy">
    <h1><span class="line" style="--i:0"><span>Stone, bricks and sand,</span></span><span class="line" style="--i:1"><span>delivered to your site</span></span></h1>
    <p data-reveal style="--i:4">Mawe ya 9, 7 and 5, machine-cut and cast bricks, river sand and ballast, moved on our own trucks across Kimana, Rombo, Loitokitok and Entonet.</p>
    <div class="hero__actions" data-reveal style="--i:5">
      <a class="btn btn--primary" href="#/about/catalogue">${icon('whatsapp')}Order materials</a>
      <a class="btn btn--ghost" href="#story-start" data-scroll>See how it works</a>
    </div>
  </div>
  <figure class="hero__visual"><img src="assets/images/stone-stack.jpg" alt="Tall stacks of cut stone blocks at the yard" width="1280" height="853" fetchpriority="high"></figure>
</section>`;

// Inner-page hero: same layout as the home hero, shorter. lines = two headline lines.
export const PageHero = ({ lines, text, img, alt, extra = '' }) => `
<section class="hero hero--page" data-io>
  ${Topo(true)}
  <div class="hero__copy">
    <h1>${lines.map((l, i) => `<span class="line" style="--i:${i}"><span>${l}</span></span>`).join('')}</h1>
    <p data-reveal style="--i:3">${text}</p>
    ${extra}
  </div>
  <figure class="hero__visual"><img src="${img}" alt="${alt}"></figure>
</section>`;
