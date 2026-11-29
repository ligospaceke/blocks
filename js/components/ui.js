export const icon = (name) => `<span class="icon icon--${name}" aria-hidden="true"></span>`;
// A photo frame. With no photo, or if the file is missing, it shows the brand tile instead of an empty box.
const FALLBACK = "this.onerror=null;this.src='assets/logo-mark.svg';this.alt='';this.parentNode.classList.add('ph--empty')";
export const photo = (src, alt) => (src
  ? `<figure class="ph"><img src="${src}" alt="${alt}" loading="lazy" onerror="${FALLBACK}"></figure>`
  : '<figure class="ph ph--empty"><img src="assets/logo-mark.svg" alt="" loading="lazy"></figure>');
export const themeToggle = () => `<button class="theme" type="button" role="switch" aria-checked="false" aria-label="Dark mode"><span class="theme__track"><svg class="theme__sun" viewBox="0 0 16 16" aria-hidden="true"><circle cx="8" cy="8" r="3"/><path d="M8 1.5v1.6M8 12.9v1.6M1.5 8h1.6M12.9 8h1.6M3.4 3.4l1.1 1.1M11.5 11.5l1.1 1.1M3.4 12.6l1.1-1.1M11.5 4.5l1.1-1.1"/></svg><svg class="theme__moon" viewBox="0 0 16 16" aria-hidden="true"><path d="M13.2 9.6A5.6 5.6 0 0 1 6.4 2.8a5.6 5.6 0 1 0 6.8 6.8z"/></svg><span class="theme__knob"></span></span></button>`;
export const logoMark = (size = 36) => `<img src="assets/logo-mark.svg" alt="" width="${size}" height="${size}">`;
// Animates a changing figure instead of swapping it.
export function tweenText(el, to, fmt) {
  const from = el._v ?? to;
  el._v = to;
  if (from === to || matchMedia('(prefers-reduced-motion: reduce)').matches) { el.textContent = fmt(to); return; }
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / 360);
    el.textContent = fmt(Math.round(from + (to - from) * (1 - Math.pow(1 - k, 3))));
    if (k < 1 && el._v === to) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}
