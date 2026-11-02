import site from './site.json';

/**
 * Langues supportées.
 * Pour ajouter une langue : 1) l'ajouter ici (type) et dans site.json,
 * 2) créer src/locales/<code>/*.json, 3) l'enregistrer dans src/locales/index.ts.
 * `npm run check:locales` vérifie que toutes les clés existent dans chaque langue.
 */
export type Locale = 'fr' | 'en';

export interface LanguageInfo {
  code: Locale;
  /** Nom de la langue dans cette langue (jamais traduit). */
  label: string;
  /** Valeur de og:locale. */
  ogLocale: string;
}

export const LANGUAGES = site.locales as LanguageInfo[];
export const LOCALES: readonly Locale[] = LANGUAGES.map((language) => language.code);

/** Langue prioritaire du lancement. */
export const DEFAULT_LOCALE = site.defaultLocale as Locale;
/** Langue affichée aux visiteurs dont aucune langue n'est supportée. */
export const FALLBACK_LOCALE = site.fallbackLocale as Locale;
