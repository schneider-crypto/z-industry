/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** URL publique du site (canonical, hreflang, Open Graph). */
  readonly VITE_SITE_URL?: string;
  /** Point d'entrée HTTPS d'un service de formulaire (optionnel). */
  readonly VITE_CONTACT_FORM_ENDPOINT?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
