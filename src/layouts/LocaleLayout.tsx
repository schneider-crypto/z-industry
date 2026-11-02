import { useLayoutEffect, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import type { Locale } from '../config/languages';
import { LocaleContext } from '../hooks/useLocale';
import { MainLayout } from './MainLayout';

interface LocaleLayoutProps {
  locale: Locale;
  /** Contenu explicite (404 hors préfixe de langue) ; sinon les routes enfants via <Outlet />. */
  children?: ReactNode;
}

/**
 * Rend la langue de l'URL (/fr, /en) source de vérité :
 * synchronise i18next et l'attribut <html lang> avant l'affichage.
 */
export function LocaleLayout({ locale, children }: LocaleLayoutProps) {
  const { i18n } = useTranslation();

  useLayoutEffect(() => {
    if (i18n.language !== locale) {
      void i18n.changeLanguage(locale);
    }
    document.documentElement.lang = locale;
  }, [i18n, locale]);

  return (
    <LocaleContext.Provider value={locale}>
      <MainLayout>{children}</MainLayout>
    </LocaleContext.Provider>
  );
}
