import type { ElementType, ReactNode } from 'react';
import { useReveal } from '../hooks/useReveal';
import { cx } from '../utils/cx';

interface RevealProps {
  as?: 'div' | 'li' | 'article' | 'section';
  /** Décalage de l'animation en millisecondes. */
  delay?: number;
  className?: string;
  children: ReactNode;
}

export function Reveal({ as = 'div', delay = 0, className, children }: RevealProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  const Tag = as as ElementType;
  return (
    <Tag
      ref={ref}
      className={cx('reveal', visible && 'is-visible', className)}
      style={delay ? { transitionDelay: `${delay}ms` } : undefined}
    >
      {children}
    </Tag>
  );
}
