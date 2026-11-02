import { useEffect } from 'react';
import { useTranslation } from 'react-i18next';
import { getPage, type PageKey } from '../config/pages';
import { useLocale } from '../hooks/useLocale';
import { applySeo } from '../utils/seo';

interface SeoProps {
  /** Les titres et descriptions viennent de `<pageKey>.seo.title|description` dans les traductions. */
  pageKey: PageKey | 'notFound';
}

/** Met à jour le <head> (title, description, canonical, hreflang, Open Graph, lang) à chaque page. */
export function Seo({ pageKey }: SeoProps) {
  const { t, i18n } = useTranslation();
  const locale = useLocale();

  const title = t(`${pageKey}.seo.title`);
  const description = t(`${pageKey}.seo.description`);
  const isNotFound = pageKey === 'notFound';
  const pagePath = isNotFound ? '' : getPage(pageKey).path;
  const language = i18n.language;

  useEffect(() => {
    applySeo({ locale, pagePath, title, description, noIndex: isNotFound });
  }, [locale, pagePath, title, description, isNotFound, language]);

  return null;
}
