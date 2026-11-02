import type { Locale } from '../config/languages';
import { isLocale } from './locale';

/**
 * Construit un chemin localisé. Convention : slash final partout
 * (/fr/, /fr/about/), cohérente avec les URL canoniques, le sitemap et l'hébergement.
 */
export function buildLocalizedPath(locale: Locale, pagePath = ''): string {
  const clean = pagePath.replace(/^\/+|\/+$/g, '');
  return clean ? `/${locale}/${clean}/` : `/${locale}/`;
}

/** Retourne la langue indiquée par le premier segment de l'URL, ou null. */
export function localeFromPathname(pathname: string): Locale | null {
  const first = pathname.split('/').filter(Boolean)[0];
  return isLocale(first) ? first : null;
}

/** Même page, autre langue : /fr/about → /en/about/. */
export function switchLocalePath(pathname: string, target: Locale): string {
  const segments = pathname.split('/').filter(Boolean);
  const [first, ...rest] = segments;
  const pagePath = first && isLocale(first) ? rest.join('/') : segments.join('/');
  return buildLocalizedPath(target, pagePath);
}
