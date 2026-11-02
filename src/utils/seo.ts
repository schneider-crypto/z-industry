import { OG_IMAGE_URL, SITE_URL } from '../config/brand';
import { FALLBACK_LOCALE, LANGUAGES, type Locale } from '../config/languages';
import { buildLocalizedPath } from './paths';

export interface SeoInput {
  locale: Locale;
  /** Chemin de la page sans préfixe de langue ("" pour l'accueil). */
  pagePath: string;
  title: string;
  description: string;
  /** Page à ne pas indexer (ex. 404). */
  noIndex?: boolean;
}

export function absoluteUrl(locale: Locale, pagePath: string): string {
  return `${SITE_URL}${buildLocalizedPath(locale, pagePath)}`;
}

function upsertMeta(doc: Document, attr: 'name' | 'property', key: string, content: string): void {
  let element = doc.head.querySelector<HTMLMetaElement>(`meta[${attr}="${key}"]`);
  if (!element) {
    element = doc.createElement('meta');
    element.setAttribute(attr, key);
    doc.head.appendChild(element);
  }
  element.setAttribute('content', content);
}

function removeMeta(doc: Document, attr: 'name' | 'property', key: string): void {
  doc.head.querySelector(`meta[${attr}="${key}"]`)?.remove();
}

function upsertLink(doc: Document, rel: string, href: string): void {
  let element = doc.head.querySelector<HTMLLinkElement>(`link[rel="${rel}"]:not([hreflang])`);
  if (!element) {
    element = doc.createElement('link');
    element.setAttribute('rel', rel);
    doc.head.appendChild(element);
  }
  element.setAttribute('href', href);
}

/** Met à jour title, description, canonical, hreflang, Open Graph et robots dans le <head>. */
export function applySeo(input: SeoInput, doc: Document = document): void {
  const { locale, pagePath, title, description, noIndex = false } = input;
  const url = absoluteUrl(locale, pagePath);

  doc.documentElement.lang = locale;
  doc.title = title;
  upsertMeta(doc, 'name', 'description', description);

  // hreflang : une alternative par langue + x-default.
  doc.head.querySelectorAll('link[rel="alternate"][hreflang]').forEach((node) => node.remove());
  const alternates: Array<[string, string]> = LANGUAGES.map((language) => [
    language.code,
    absoluteUrl(language.code, pagePath),
  ]);
  alternates.push(['x-default', absoluteUrl(FALLBACK_LOCALE, pagePath)]);
  for (const [hreflang, href] of alternates) {
    const link = doc.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', hreflang);
    link.setAttribute('href', href);
    doc.head.appendChild(link);
  }

  upsertLink(doc, 'canonical', url);

  // Open Graph / Twitter
  const ogLocale = LANGUAGES.find((language) => language.code === locale)?.ogLocale ?? locale;
  upsertMeta(doc, 'property', 'og:type', 'website');
  upsertMeta(doc, 'property', 'og:site_name', 'Z-industry');
  upsertMeta(doc, 'property', 'og:title', title);
  upsertMeta(doc, 'property', 'og:description', description);
  upsertMeta(doc, 'property', 'og:url', url);
  upsertMeta(doc, 'property', 'og:image', OG_IMAGE_URL);
  upsertMeta(doc, 'property', 'og:locale', ogLocale);
  doc.head.querySelectorAll('meta[property="og:locale:alternate"]').forEach((node) => node.remove());
  for (const language of LANGUAGES) {
    if (language.code === locale) continue;
    const meta = doc.createElement('meta');
    meta.setAttribute('property', 'og:locale:alternate');
    meta.setAttribute('content', language.ogLocale);
    doc.head.appendChild(meta);
  }
  upsertMeta(doc, 'name', 'twitter:card', 'summary_large_image');

  if (noIndex) upsertMeta(doc, 'name', 'robots', 'noindex, follow');
  else removeMeta(doc, 'name', 'robots');
}
