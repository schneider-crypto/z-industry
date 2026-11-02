import site from './site.json';

export type PageKey = 'home' | 'about' | 'ecosystem' | 'innovation' | 'contact';

export interface PageInfo {
  key: PageKey;
  /** Chemin sans préfixe de langue ("" pour l'accueil). */
  path: string;
}

export const PAGES = site.pages as PageInfo[];

export function getPage(key: PageKey): PageInfo {
  const page = PAGES.find((candidate) => candidate.key === key);
  if (!page) {
    throw new Error(`Unknown page key: ${key}`);
  }
  return page;
}
