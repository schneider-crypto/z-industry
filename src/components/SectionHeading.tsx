import { cx } from '../utils/cx';

interface SectionHeadingProps {
  /** Identifiant du <h2> (pour aria-labelledby). */
  id?: string;
  eyebrow?: string;
  title: string;
  description?: string;
  className?: string;
  /** "light" pour une section sur fond clair. */
  tone?: 'dark' | 'light';
}

export function SectionHeading({
  id,
  eyebrow,
  title,
  description,
  className,
  tone = 'dark',
}: SectionHeadingProps) {
  const light = tone === 'light';
  return (
    <div className={cx('max-w-2xl', className)}>
      {eyebrow && <p className={cx('eyebrow', light && 'text-ink-600')}>{eyebrow}</p>}
      <h2
        id={id}
        className={cx(
          'mt-4 text-3xl font-semibold tracking-tight text-balance sm:text-4xl',
          light ? 'text-ink-950' : 'text-fog-50',
        )}
      >
        {title}
      </h2>
      {description && (
        <p className={cx('mt-5 text-lg', light ? 'text-ink-600' : 'text-fog-300')}>{description}</p>
      )}
    </div>
  );
}
