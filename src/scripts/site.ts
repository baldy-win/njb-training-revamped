// Page behaviour: solid header after scrolling, the mobile menu, fading sections
// in as they scroll into view, and the high-contrast toggle.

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

function setupNav() {
  const toggle = document.querySelector<HTMLButtonElement>('.nav-toggle');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  function setOpen(open: boolean) {
    root.classList.toggle('nav-open', open);
    toggle!.setAttribute('aria-expanded', String(open));
    toggle!.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
  }

  toggle.addEventListener('click', () => setOpen(!root.classList.contains('nav-open')));
  nav.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && root.classList.contains('nav-open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  window.matchMedia('(min-width: 1200px)').addEventListener('change', () => setOpen(false));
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

// High-contrast mode. An inline script in the <head> applies it before first paint;
// the footer button toggles it and remembers the choice. Without a saved choice it
// follows the OS "increase contrast" setting, including live changes.
function setupContrast() {
  const btn = document.querySelector<HTMLButtonElement>('.contrast-toggle');
  const mq = window.matchMedia('(prefers-contrast: more)');
  const saved = () => { try { return localStorage.getItem('njb-contrast'); } catch { return null; } };
  function apply(on: boolean) {
    if (on) root.setAttribute('data-contrast', 'high'); else root.removeAttribute('data-contrast');
    btn?.setAttribute('aria-pressed', String(on));
  }
  apply(root.getAttribute('data-contrast') === 'high');
  btn?.addEventListener('click', () => {
    const on = root.getAttribute('data-contrast') !== 'high';
    apply(on);
    try { localStorage.setItem('njb-contrast', on ? 'high' : 'normal'); } catch {}
  });
  mq.addEventListener('change', (e) => { if (!saved()) apply(e.matches); });
}

onScroll();
window.addEventListener('scroll', onScroll, { passive: true });
// Landing on /#section jumps down before or after this runs; re-check.
window.addEventListener('load', onScroll);
window.addEventListener('hashchange', onScroll);
setupNav();
setupReveal();
setupContrast();
