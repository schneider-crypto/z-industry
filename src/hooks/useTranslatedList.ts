import { useTranslation } from 'react-i18next';

/**
 * Lit un tableau (de chaînes ou d'objets) depuis les fichiers de traduction.
 * Retourne [] si la clé est absente, afin de ne jamais faire planter l'affichage.
 */
export function useTranslatedList<T = string>(key: string): T[] {
  const { t } = useTranslation();
  const value: unknown = t(key, { returnObjects: true });
  return Array.isArray(value) ? (value as T[]) : [];
}
