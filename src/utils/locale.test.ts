import { describe, expect, it } from 'vitest';
import {
  LOCALE_STORAGE_KEY,
  detectLocale,
  isLocale,
  matchBrowserLocale,
  readStoredLocale,
  storeLocale,
} from './locale';

function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  return {
    data,
    getItem: (key: string) => (key in data ? data[key]! : null),
    setItem: (key: string, value: string) => {
      data[key] = value;
    },
  };
}

describe('isLocale', () => {
  it('accepte fr et en uniquement', () => {
    expect(isLocale('fr')).toBe(true);
    expect(isLocale('en')).toBe(true);
    expect(isLocale('de')).toBe(false);
    expect(isLocale(undefined)).toBe(false);
  });
});

describe('matchBrowserLocale', () => {
  it('affiche le français aux francophones (fr, fr-FR, fr-CA)', () => {
    expect(matchBrowserLocale(['fr'])).toBe('fr');
    expect(matchBrowserLocale(['fr-FR', 'en-US'])).toBe('fr');
    expect(matchBrowserLocale(['FR-ca'])).toBe('fr');
  });

  it("affiche l'anglais aux autres visiteurs", () => {
    expect(matchBrowserLocale(['de-DE'])).toBe('en');
    expect(matchBrowserLocale(['ja', 'es'])).toBe('en');
    expect(matchBrowserLocale([])).toBe('en');
  });

  it("respecte l'ordre de préférence du navigateur", () => {
    expect(matchBrowserLocale(['en-GB', 'fr'])).toBe('en');
    expect(matchBrowserLocale(['de', 'fr'])).toBe('fr');
  });
});

describe('choix manuel de la langue', () => {
  it('mémorise puis relit la langue choisie', () => {
    const storage = memoryStorage();
    storeLocale('en', storage);
    expect(storage.data[LOCALE_STORAGE_KEY]).toBe('en');
    expect(readStoredLocale(storage)).toBe('en');
  });

  it('ignore une valeur mémorisée invalide', () => {
    expect(readStoredLocale(memoryStorage({ [LOCALE_STORAGE_KEY]: 'xx' }))).toBeNull();
  });

  it('ne plante pas si le stockage est indisponible', () => {
    const broken = {
      getItem: () => {
        throw new Error('blocked');
      },
      setItem: () => {
        throw new Error('blocked');
      },
    };
    expect(readStoredLocale(broken)).toBeNull();
    expect(() => storeLocale('fr', broken)).not.toThrow();
  });

  it('le choix mémorisé prime sur la langue du navigateur', () => {
    expect(detectLocale({ stored: 'en', languages: ['fr-FR'] })).toBe('en');
    expect(detectLocale({ stored: 'fr', languages: ['en-US'] })).toBe('fr');
    expect(detectLocale({ stored: null, languages: ['fr-FR'] })).toBe('fr');
  });
});
