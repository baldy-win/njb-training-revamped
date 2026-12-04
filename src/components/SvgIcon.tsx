import { icons, type IconName } from '../data/icons';

/** React version of Icon.astro, for use inside islands. */
export default function SvgIcon({ name, className = 'icon' }: { name: IconName; className?: string }) {
  return (
    <svg className={className} viewBox="0 0 24 24" width="24" height="24" fill="none" stroke="currentColor"
      strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false"
      dangerouslySetInnerHTML={{ __html: icons[name] }} />
  );
}
