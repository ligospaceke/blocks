import { Topo } from '../components/Topo.js';
import { Pillars, Fleet, Areas, Services } from '../components/Departments.js';
import { Catalogue, mountCatalogue } from '../components/Catalogue.js';
import { OrderBuilder, mountOrderBuilder } from '../components/OrderBuilder.js';

export const title = 'About and catalogue | Susan Imara Logistics';
export const render = (store) => `
<section class="intro" id="about" data-io>${Topo(true)}
  <div class="container"><div class="intro__copy">
    <h1><span class="line" style="--i:0"><span>Building materials,</span></span><span class="line" style="--i:1"><span>and the trucks to move them</span></span></h1>
    <p data-reveal style="--i:3">Susan Imara Logistics supplies building stone, bricks, sand and ballast, and moves and buys materials for clients across Kajiado South. Contact us for details, including prices.</p>
    ${Areas()}
  </div></div>
</section>
<section class="section" style="padding-top:0"><div class="container">
  <div class="section__head" data-reveal><h2>What we do</h2></div>${Pillars()}</div></section>
<section class="section" style="padding-top:0" id="fleet"><div class="container">
  <div class="section__head" data-reveal><h2>The trucks</h2><p class="muted">Pick the truck that suits your order and your access road. We confirm the delivery fee on WhatsApp.</p></div>${Fleet()}</div></section>
<section class="section" style="padding-top:0" id="services"><div class="container">
  <div class="section__head" data-reveal><h2>Transport and purchases</h2></div>${Services()}</div></section>
${Catalogue()}
${OrderBuilder(store.state)}`;
export function mount(root, store) {
  return [...mountCatalogue(root, store), ...mountOrderBuilder(root, store)];
}
