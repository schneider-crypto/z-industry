import { Navigate, useLocation } from 'react-router-dom';
import { PAGES } from '../config/pages';
import { LocaleLayout } from '../layouts/LocaleLayout';
import NotFoundPage from '../pages/NotFoundPage';
import { detectLocale } from '../utils/locale';

/**
 * URL sans préfixe de langue :
 * - "/about" (page connue) → redirigée vers "/<langue>/about" ;
 * - sinon → page 404 dans la langue détectée (choix mémorisé, puis navigateur).
 */
export function UnlocalizedFallback() {
  const { pathname, search, hash } = useLocation();
  const locale = detectLocale();
  const first = pathname.split('/').filter(Boolean)[0];

  if (first && PAGES.some((page) => page.path !== '' && page.path === first)) {
    return <Navigate to={`/${locale}${pathname}${search}${hash}`} replace />;
  }

  return (
    <LocaleLayout locale={locale}>
      <NotFoundPage />
    </LocaleLayout>
  );
}
