import site from './site.json';

/** Informations de marque centralisées. Les noms de marque ne sont jamais traduits. */
export const BRAND = {
  name: site.name,
  signature: site.signature,
  domain: new URL(site.url).host,
} as const;

/** URL publique du site, sans slash final. Surchargeable via VITE_SITE_URL. */
const envUrl = import.meta.env.VITE_SITE_URL;
export const SITE_URL = (envUrl && /^https?:\/\//.test(envUrl) ? envUrl : site.url).replace(
  /\/+$/,
  '',
);

export const OG_IMAGE_URL = `${SITE_URL}/og-image.png`;
