import { Suspense, useEffect, useRef, type ReactNode } from 'react';
import { useTranslation } from 'react-i18next';
import { Outlet, useLocation } from 'react-router-dom';
import { Footer } from '../components/Footer';
import { Header } from '../components/Header';

/** Structure commune : lien d'évitement, en-tête, contenu principal, pied de page. */
export function MainLayout({ children }: { children?: ReactNode }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const mainRef = useRef<HTMLElement>(null);
  const firstRender = useRef(true);

  // Chemin sans préfixe de langue : changer de langue (/fr/about → /en/about) ne doit pas
  // renvoyer l'utilisateur en haut de page ni déplacer son focus.
  const pagePath = pathname.split('/').filter(Boolean).slice(1).join('/');

  // Après une navigation interne : retour en haut de page et focus sur le contenu (lecteurs d'écran).
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    window.scrollTo(0, 0);
    mainRef.current?.focus({ preventScroll: true });
  }, [pagePath]);

  return (
    <div className="flex min-h-screen flex-col">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-full focus:bg-accent focus:px-5 focus:py-3 focus:text-sm focus:font-medium focus:text-accent-ink"
      >
        {t('common.skipToContent')}
      </a>
      <Header />
      <main id="main" ref={mainRef} tabIndex={-1} className="flex-1">
        <Suspense fallback={<div className="min-h-[60vh]" aria-hidden="true" />}>
          {children ?? <Outlet />}
        </Suspense>
      </main>
      <Footer />
    </div>
  );
}
