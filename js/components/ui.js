export const icon = (name) => `<span class="icon icon--${name}" aria-hidden="true"></span>`;
// A photo frame. Returns nothing when there is no photo, and removes itself if the file is missing.
export const photo = (src, alt) => (src ? `<figure class="ph"><img src="${src}" alt="${alt}" loading="lazy" onerror="this.parentNode.remove()"></figure>` : '');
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
