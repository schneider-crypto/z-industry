import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';
import { FALLBACK_LOCALE, LOCALES, type Locale } from '../config/languages';
import { resources } from '../locales';

/**
 * Initialise i18next de façon synchrone (ressources embarquées, aucune API de traduction).
 * La langue active est ensuite pilotée par l'URL (voir layouts/LocaleLayout.tsx).
 */
export function initI18n(initialLocale: Locale) {
  if (!i18n.isInitialized) {
    void i18n.use(initReactI18next).init({
      resources,
      lng: initialLocale,
      fallbackLng: FALLBACK_LOCALE,
      supportedLngs: [...LOCALES],
      interpolation: { escapeValue: false }, // React échappe déjà les valeurs
      react: { useSuspense: false },
      initAsync: false,
    });
  }
  return i18n;
}

export default i18n;
