import { FALLBACK_LOCALE, LOCALES, type Locale } from '../config/languages';

export const LOCALE_STORAGE_KEY = 'z-industry:locale';

type ReadableStorage = Pick<Storage, 'getItem'>;
type WritableStorage = Pick<Storage, 'setItem'>;

export function isLocale(value: unknown): value is Locale {
  return typeof value === 'string' && (LOCALES as readonly string[]).includes(value);
}

/** Premier code de langue supporté dans la liste du navigateur, sinon la langue de repli (en). */
export function matchBrowserLocale(languages: readonly string[]): Locale {
  for (const tag of languages) {
    const base = tag.toLowerCase().split('-')[0];
    if (isLocale(base)) return base;
  }
  return FALLBACK_LOCALE;
}

/** localStorage peut lever une exception (navigation privée, stockage bloqué). */
function getStorage(): Storage | undefined {
  try {
    return typeof window !== 'undefined' ? window.localStorage : undefined;
  } catch {
    return undefined;
  }
}

export function readStoredLocale(storage: ReadableStorage | undefined = getStorage()): Locale | null {
  try {
    const value = storage?.getItem(LOCALE_STORAGE_KEY);
    return isLocale(value) ? value : null;
  } catch {
    return null;
  }
}

/** À appeler uniquement lorsque l'utilisateur choisit explicitement une langue. */
export function storeLocale(
  locale: Locale,
  storage: WritableStorage | undefined = getStorage(),
): void {
  try {
    storage?.setItem(LOCALE_STORAGE_KEY, locale);
  } catch {
    // Stockage indisponible : le choix ne sera simplement pas mémorisé.
  }
}

export function getBrowserLanguages(): string[] {
  if (typeof navigator === 'undefined') return [];
  if (navigator.languages && navigator.languages.length > 0) return [...navigator.languages];
  return navigator.language ? [navigator.language] : [];
}

/**
 * Langue à afficher quand l'URL n'en impose pas :
 * 1) le choix manuel mémorisé, 2) la langue du navigateur, 3) l'anglais.
 */
export function detectLocale(
  options: { stored?: Locale | null; languages?: readonly string[] } = {},
): Locale {
  const stored = options.stored !== undefined ? options.stored : readStoredLocale();
  if (stored) return stored;
  return matchBrowserLocale(options.languages ?? getBrowserLanguages());
}
