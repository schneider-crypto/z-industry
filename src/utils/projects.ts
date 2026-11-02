/** Minuscules, sans accents, espaces rognés : "Éducation" et "education" se correspondent. */
export function normalizeText(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim();
}

export interface FilterOptions<T> {
  query: string;
  /** "all" ou l'identifiant d'une catégorie. */
  category: string;
  /** Texte dans lequel la recherche est effectuée (déjà traduit). */
  haystack: (item: T) => string;
}

/** Tous les mots de la requête doivent être présents (ET logique). */
export function filterProjects<T extends { category: string }>(
  items: readonly T[],
  { query, category, haystack }: FilterOptions<T>,
): T[] {
  const terms = normalizeText(query).split(/\s+/).filter(Boolean);
  return items.filter((item) => {
    if (category !== 'all' && item.category !== category) return false;
    if (terms.length === 0) return true;
    const text = normalizeText(haystack(item));
    return terms.every((term) => text.includes(term));
  });
}

/** N'autorise que les liens HTTPS pour les destinations externes. */
export function safeExternalUrl(url: string | undefined): string | null {
  if (!url) return null;
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' ? parsed.toString() : null;
  } catch {
    return null;
  }
}
