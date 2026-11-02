import { lazy, type ComponentType, type LazyExoticComponent } from 'react';
import { useRoutes, type RouteObject } from 'react-router-dom';
import { LOCALES } from '../config/languages';
import { PAGES, type PageKey } from '../config/pages';
import { LocaleLayout } from '../layouts/LocaleLayout';
import HomePage from '../pages/HomePage';
import NotFoundPage from '../pages/NotFoundPage';
import { RootRedirect } from './RootRedirect';
import { UnlocalizedFallback } from './UnlocalizedFallback';

/**
 * Registre des pages (hors accueil, chargé immédiatement).
 * Ajouter une page = l'ajouter dans src/config/site.json + ici + créer son fichier de traduction.
 */
const PAGE_COMPONENTS: Record<
  Exclude<PageKey, 'home'>,
  LazyExoticComponent<ComponentType>
> = {
  about: lazy(() => import('../pages/AboutPage')),
  ecosystem: lazy(() => import('../pages/EcosystemPage')),
  innovation: lazy(() => import('../pages/InnovationPage')),
  contact: lazy(() => import('../pages/ContactPage')),
};

function buildPageRoutes(): RouteObject[] {
  const routes: RouteObject[] = [{ index: true, element: <HomePage /> }];
  for (const page of PAGES) {
    if (page.key === 'home') continue;
    const Component = PAGE_COMPONENTS[page.key];
    routes.push({ path: page.path, element: <Component /> });
  }
  routes.push({ path: '*', element: <NotFoundPage /> });
  return routes;
}

/** Une branche par langue : /fr/*, /en/*, … */
export const routes: RouteObject[] = [
  { path: '/', element: <RootRedirect /> },
  ...LOCALES.map(
    (locale): RouteObject => ({
      path: locale,
      element: <LocaleLayout locale={locale} />,
      children: buildPageRoutes(),
    }),
  ),
  { path: '*', element: <UnlocalizedFallback /> },
];

export function AppRoutes() {
  return useRoutes(routes);
}
