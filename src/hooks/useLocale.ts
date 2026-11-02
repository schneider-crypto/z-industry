import { createContext, useContext } from 'react';
import { DEFAULT_LOCALE, type Locale } from '../config/languages';
import { buildLocalizedPath } from '../utils/paths';

/** Langue courante, fournie par LocaleLayout à partir de l'URL. */
export const LocaleContext = createContext<Locale>(DEFAULT_LOCALE);

export function useLocale(): Locale {
  return useContext(LocaleContext);
}

/** Retourne une fonction qui préfixe un chemin de page avec la langue courante. */
export function useLocalizedPath(): (pagePath?: string) => string {
  const locale = useLocale();
  return (pagePath = '') => buildLocalizedPath(locale, pagePath);
}
