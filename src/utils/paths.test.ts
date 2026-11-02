import { describe, expect, it } from 'vitest';
import { buildLocalizedPath, localeFromPathname, switchLocalePath } from './paths';

describe('buildLocalizedPath', () => {
  it('construit les chemins avec slash final', () => {
    expect(buildLocalizedPath('fr')).toBe('/fr/');
    expect(buildLocalizedPath('en', 'ecosystem')).toBe('/en/ecosystem/');
    expect(buildLocalizedPath('fr', '/about/')).toBe('/fr/about/');
  });
});

describe('localeFromPathname', () => {
  it('lit la langue du premier segment', () => {
    expect(localeFromPathname('/fr/about')).toBe('fr');
    expect(localeFromPathname('/en/')).toBe('en');
    expect(localeFromPathname('/')).toBeNull();
    expect(localeFromPathname('/about')).toBeNull();
  });
});

describe('switchLocalePath', () => {
  it('conserve la page actuelle en changeant de langue', () => {
    expect(switchLocalePath('/fr/ecosystem', 'en')).toBe('/en/ecosystem/');
    expect(switchLocalePath('/en/', 'fr')).toBe('/fr/');
    expect(switchLocalePath('/fr/contact/', 'en')).toBe('/en/contact/');
  });

  it('préfixe une URL sans langue', () => {
    expect(switchLocalePath('/about', 'en')).toBe('/en/about/');
    expect(switchLocalePath('/', 'fr')).toBe('/fr/');
  });
});
