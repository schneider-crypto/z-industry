import type { IconName } from '../components/Icon';

/**
 * Catalogue des produits de l'écosystème — SOURCE UNIQUE.
 *
 * Pour ajouter un produit :
 *   1. Ajouter une entrée ci-dessous.
 *   2. Ajouter ses textes dans src/locales/fr/ecosystem.json et en/ecosystem.json
 *      sous "projects.<id>" (tagline, description, features).
 *   3. Si la catégorie est nouvelle, ajouter son libellé dans common.json > categories.
 *
 * `url` : à renseigner UNIQUEMENT lorsqu'une destination réelle et publique existe.
 * Tant qu'il est absent, aucun lien n'est affiché (pas de destination inventée).
 */
export type ProjectStatus = 'concept' | 'planned' | 'development' | 'beta' | 'live';

export type CategoryId =
  | 'ai'
  | 'education'
  | 'software'
  | 'automation'
  | 'immersive'
  | 'services';

export interface Project {
  /** Identifiant stable (clé de traduction et ancre DOM). */
  id: string;
  /** Nom de marque — jamais traduit. */
  name: string;
  icon: IconName;
  category: CategoryId;
  status: ProjectStatus;
  /** Sous-domaine envisagé (provisoire), affiché en texte seulement. */
  plannedHost?: string;
  /** Destination réelle (HTTPS). Laisser vide tant que le produit n'est pas publié. */
  url?: string;
}

export const PROJECTS: readonly Project[] = [
  {
    id: 'languages',
    name: 'Z-Languages',
    icon: 'globe',
    category: 'education',
    status: 'concept',
    plannedHost: 'languages.z-industry.tech',
  },
  {
    id: 'drive',
    name: 'Z-Drive',
    icon: 'road',
    category: 'education',
    status: 'concept',
    plannedHost: 'drive.z-industry.tech',
  },
  {
    id: 'ai',
    name: 'Z-AI',
    icon: 'sparkles',
    category: 'ai',
    status: 'concept',
    plannedHost: 'ai.z-industry.tech',
  },
  {
    id: 'dev',
    name: 'Z-Dev',
    icon: 'code',
    category: 'education',
    status: 'concept',
    plannedHost: 'dev.z-industry.tech',
  },
];

/** Catégories réellement utilisées, dans l'ordre d'apparition. */
export function getUsedCategories(projects: readonly Project[] = PROJECTS): CategoryId[] {
  const seen = new Set<CategoryId>();
  for (const project of projects) seen.add(project.category);
  return [...seen];
}
