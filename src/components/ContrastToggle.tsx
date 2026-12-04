import { useEffect, useState } from 'react';
import SvgIcon from './SvgIcon';

const KEY = 'njb-contrast';
const root = () => document.documentElement;

function saved() {
  try { return localStorage.getItem(KEY); } catch { return null; }
}

/**
 * High-contrast mode. An inline script in the <head> applies it before first paint;
 * this button toggles it and remembers the choice. Without a saved choice it
 * follows the OS "increase contrast" setting, including live changes.
 */
export default function ContrastToggle() {
  const [on, setOn] = useState(false);

  useEffect(() => {
    setOn(root().getAttribute('data-contrast') === 'high');
    const mq = window.matchMedia('(prefers-contrast: more)');
    const onChange = (e: MediaQueryListEvent) => { if (!saved()) setOn(e.matches); };
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    if (on) root().setAttribute('data-contrast', 'high');
    else root().removeAttribute('data-contrast');
  }, [on]);

  function toggle() {
    const next = !on;
    setOn(next);
    try { localStorage.setItem(KEY, next ? 'high' : 'normal'); } catch {}
  }

  return (
    <button className="contrast-toggle" type="button" aria-pressed={on} onClick={toggle}>
      <SvgIcon name="contrast" /> High contrast
    </button>
  );
}
