// Page behaviour that doesn't need React: solid header after scrolling, and
// fading sections in as they scroll into view.

const root = document.documentElement;
root.classList.add('js');
const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

let ticking = false;
function onScroll() {
  if (ticking) return;
  ticking = true;
  requestAnimationFrame(() => {
    root.classList.toggle('is-scrolled', window.scrollY > 24);
    ticking = false;
  });
}

function setupReveal() {
  if (reduce || !('IntersectionObserver' in window)) return;
  const io = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      const el = entry.target as HTMLElement;
      el.classList.add('is-visible');
      io.unobserve(el);
      // Once it has faded in, drop the reveal styles so the element's own
      // hover transitions (shadow, lift) apply again.
      el.addEventListener('transitionend', function done(e) {
        if (e.target !== el || e.propertyName !== 'opacity') return;
        el.removeEventListener('transitionend', done);
        el.classList.remove('reveal', 'is-visible');
        el.style.removeProperty('--delay');
      });
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

  document.querySelectorAll<HTMLElement>('[data-reveal]').forEach((el) => {
    const i = Array.prototype.indexOf.call(el.parentElement!.children, el);
    el.style.setProperty('--delay', Math.min(i, 4) * 90 + 'ms');
    el.classList.add('reveal');
    io.observe(el);
  });
}

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
// Landing on /#section jumps down before or after this runs; re-check.
window.addEventListener('load', onScroll);
window.addEventListener('hashchange', onScroll);
setupReveal();
