import type { IconName } from '../components/Icon';
import type { CategoryId } from './projects';

/**
 * Domaines d'innovation envisagés. Les titres viennent de common.json > categories,
 * les textes de innovation.json > domains.<id>.
 */
export interface InnovationDomain {
  id: CategoryId;
  icon: IconName;
  /** Identifiants de produits de l'écosystème rattachés à ce domaine. */
  relatedProjects: readonly string[];
}

export const INNOVATION_DOMAINS: readonly InnovationDomain[] = [
  { id: 'ai', icon: 'sparkles', relatedProjects: ['ai', 'languages'] },
  { id: 'education', icon: 'education', relatedProjects: ['languages', 'drive', 'dev'] },
  { id: 'software', icon: 'code', relatedProjects: ['dev'] },
  { id: 'automation', icon: 'cpu', relatedProjects: ['ai'] },
  { id: 'immersive', icon: 'cube', relatedProjects: [] },
  { id: 'services', icon: 'layers', relatedProjects: [] },
];
