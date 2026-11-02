import { Navigate } from 'react-router-dom';
import { detectLocale } from '../utils/locale';
import { buildLocalizedPath } from '../utils/paths';

/** "/" → "/fr/" ou "/en/" selon le choix mémorisé, sinon la langue du navigateur. */
export function RootRedirect() {
  return <Navigate to={buildLocalizedPath(detectLocale())} replace />;
}
