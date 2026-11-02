import { Link, NavLink, type LinkProps, type NavLinkProps } from 'react-router-dom';
import { useLocalizedPath } from '../hooks/useLocale';

/** Lien interne qui conserve automatiquement la langue courante. `to` = chemin de page sans langue. */
export function LocalizedLink({ to = '', ...rest }: Omit<LinkProps, 'to'> & { to?: string }) {
  const localize = useLocalizedPath();
  return <Link to={localize(to)} {...rest} />;
}

export function LocalizedNavLink({ to = '', ...rest }: Omit<NavLinkProps, 'to'> & { to?: string }) {
  const localize = useLocalizedPath();
  return <NavLink to={localize(to)} {...rest} />;
}
