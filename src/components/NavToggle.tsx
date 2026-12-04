import { useCallback, useEffect, useRef, useState } from 'react';
import SvgIcon from './SvgIcon';

/**
 * Mobile menu button. The menu itself is server-rendered (#site-nav); this only
 * toggles html.nav-open, which the CSS uses to show it.
 */
export default function NavToggle() {
  const [open, setOpen] = useState(false);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.documentElement.classList.toggle('nav-open', open);
  }, [open]);

  const close = useCallback(() => setOpen(false), []);

  useEffect(() => {
    const nav = document.getElementById('site-nav');
    const onNavClick = (e: MouseEvent) => {
      if ((e.target as Element).closest('a')) close();
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && document.documentElement.classList.contains('nav-open')) {
        close();
        button.current?.focus();
      }
    };
    const wide = window.matchMedia('(min-width: 1200px)');
    nav?.addEventListener('click', onNavClick);
    document.addEventListener('keydown', onKey);
    wide.addEventListener('change', close);
    return () => {
      nav?.removeEventListener('click', onNavClick);
      document.removeEventListener('keydown', onKey);
      wide.removeEventListener('change', close);
    };
  }, [close]);

  return (
    <button ref={button} className="nav-toggle" type="button" aria-controls="site-nav"
      aria-expanded={open} aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
      <SvgIcon name="menu" className="icon nav-toggle__open" />
      <SvgIcon name="close" className="icon nav-toggle__close" />
    </button>
  );
}
