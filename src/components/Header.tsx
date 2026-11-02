import { useEffect, useRef, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { useLocation } from 'react-router-dom';
import { PAGES } from '../config/pages';
import { cx } from '../utils/cx';
import { Icon } from './Icon';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LocalizedLink, LocalizedNavLink } from './LocalizedLink';
import { Logo } from './Logo';

const NAV_PAGES = PAGES.filter((page) => page.key !== 'home');

export function Header() {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Referme le menu à chaque navigation.
  useEffect(() => {
    setOpen(false);
  }, [pathname]);

  // Échap referme le menu et rend le focus au bouton.
  useEffect(() => {
    if (!open) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-ink-700 bg-ink-950/85 backdrop-blur-md">
      <div className="container-page flex h-16 items-center justify-between gap-4">
        <LocalizedLink to="" aria-label={`Z-industry — ${t('common.nav.home')}`} className="shrink-0">
          <Logo />
        </LocalizedLink>

        <nav aria-label={t('common.nav.main')} className="hidden md:block">
          <ul className="flex items-center gap-1">
            {NAV_PAGES.map((page) => (
              <li key={page.key}>
                <LocalizedNavLink
                  to={page.path}
                  className={page.key === 'contact' ? 'btn btn-secondary ml-2 py-2' : 'nav-link'}
                >
                  {t(`common.nav.${page.key}`)}
                </LocalizedNavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-3">
          <LanguageSwitcher />
          <button
            ref={toggleRef}
            type="button"
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-ink-600 text-fog-100 transition-colors hover:bg-ink-800 md:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? t('common.menu.close') : t('common.menu.open')}
            onClick={() => setOpen((value) => !value)}
          >
            <Icon name={open ? 'close' : 'menu'} />
          </button>
        </div>
      </div>

      <div
        id="mobile-menu"
        hidden={!open}
        className={cx('border-t border-ink-700 bg-ink-950 md:hidden', !open && 'hidden')}
      >
        <nav aria-label={t('common.nav.main')} className="container-page py-4">
          <ul className="flex flex-col gap-1">
            <li>
              <LocalizedNavLink to="" end className="nav-link block py-3 text-base">
                {t('common.nav.home')}
              </LocalizedNavLink>
            </li>
            {NAV_PAGES.map((page) => (
              <li key={page.key}>
                <LocalizedNavLink to={page.path} className="nav-link block py-3 text-base">
                  {t(`common.nav.${page.key}`)}
                </LocalizedNavLink>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
