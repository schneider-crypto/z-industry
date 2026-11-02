import { describe, expect, it } from 'vitest';
import { PROJECTS } from '../data/projects';
import { filterProjects, normalizeText, safeExternalUrl } from './projects';

const haystack = (project: { name: string; category: string }) => `${project.name} ${project.category}`;

describe('normalizeText', () => {
  it('retire les accents et la casse', () => {
    expect(normalizeText('  Éducation Numérique ')).toBe('education numerique');
  });
});

describe('filterProjects', () => {
  it('retourne tout sans filtre', () => {
    expect(filterProjects(PROJECTS, { query: '', category: 'all', haystack })).toHaveLength(
      PROJECTS.length,
    );
  });

  it('filtre par catégorie', () => {
    const result = filterProjects(PROJECTS, { query: '', category: 'ai', haystack });
    expect(result.map((p) => p.name)).toEqual(['Z-AI']);
  });

  it('recherche sans tenir compte de la casse ni des accents', () => {
    const result = filterProjects(PROJECTS, { query: 'z-DRIVE', category: 'all', haystack });
    expect(result.map((p) => p.name)).toEqual(['Z-Drive']);
  });

  it('exige tous les mots de la requête', () => {
    expect(filterProjects(PROJECTS, { query: 'z-ai education', category: 'all', haystack })).toHaveLength(0);
  });

  it('retourne une liste vide si rien ne correspond', () => {
    expect(filterProjects(PROJECTS, { query: 'introuvable', category: 'all', haystack })).toEqual([]);
  });
});

describe('données du catalogue', () => {
  it("n'expose aucun lien tant qu'aucune destination réelle n'est configurée", () => {
    for (const project of PROJECTS) {
      expect(project.url).toBeUndefined();
    }
  });

  it('a des identifiants uniques', () => {
    expect(new Set(PROJECTS.map((p) => p.id)).size).toBe(PROJECTS.length);
  });
});

describe('safeExternalUrl', () => {
  it('accepte uniquement https', () => {
    expect(safeExternalUrl('https://exemple.fr/')).toBe('https://exemple.fr/');
    expect(safeExternalUrl('http://exemple.fr')).toBeNull();
    expect(safeExternalUrl('javascript:alert(1)')).toBeNull();
    expect(safeExternalUrl(undefined)).toBeNull();
  });
});
