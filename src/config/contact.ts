/**
 * Coordonnées et service de formulaire — entièrement configurables.
 *
 * ⚠️ Aucune adresse e-mail professionnelle n'est encore active pour z-industry.tech :
 * `email` reste donc à `null`. N'y mettez une adresse que lorsqu'elle existe réellement.
 */
export interface SocialLink {
  label: string;
  href: string;
}

export interface ContactConfig {
  email: string | null;
  phone: string | null;
  address: string | null;
  social: SocialLink[];
  /** Point d'entrée HTTPS d'un service de formulaire, ou null si aucun n'est configuré. */
  formEndpoint: string | null;
}

/** N'accepte qu'une URL HTTPS valide (build-time, public). */
export function parseFormEndpoint(raw: string | undefined): string | null {
  if (!raw) return null;
  try {
    const url = new URL(raw.trim());
    return url.protocol === 'https:' ? url.toString() : null;
  } catch {
    return null;
  }
}

export const CONTACT: ContactConfig = {
  email: null,
  phone: null,
  address: null,
  social: [],
  formEndpoint: parseFormEndpoint(import.meta.env.VITE_CONTACT_FORM_ENDPOINT),
};
