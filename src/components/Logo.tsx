import { BRAND } from '../config/brand';
import { cx } from '../utils/cx';

/** Marque Z : un carré arrondi et un Z tracé d'un seul geste. */
export function ZMark({ className = 'h-8 w-8' }: { className?: string }) {
  return (
    <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true" focusable="false">
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="currentColor" strokeWidth="1.5" />
      <path
        d="M10 11h12L10 21h12"
        stroke="#B8F23D"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function Logo({ className }: { className?: string }) {
  return (
    <span className={cx('inline-flex items-center gap-3 text-fog-50', className)}>
      <ZMark />
      <span className="text-lg font-semibold tracking-tight">{BRAND.name}</span>
    </span>
  );
}
