import { useTranslation } from 'react-i18next';
import { BRAND } from '../config/brand';
import { PAGES } from '../config/pages';
import { PROJECTS } from '../data/projects';
import { LanguageSwitcher } from './LanguageSwitcher';
import { LocalizedLink } from './LocalizedLink';
import { Logo } from './Logo';

export function Footer() {
  const { t } = useTranslation();
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-ink-700 bg-ink-950">
      <div className="container-page py-16">
        <div className="grid gap-12 md:grid-cols-12">
          <div className="md:col-span-5">
            <Logo />
            <p className="mt-5 max-w-sm text-sm text-fog-300">{t('common.footer.description')}</p>
            <p className="mt-4 text-xs uppercase tracking-[0.18em] text-fog-400">
              {BRAND.signature}
            </p>
          </div>

          <nav aria-label={t('common.nav.footer')} className="md:col-span-3">
            <h2 className="text-sm font-medium text-fog-50">{t('common.footer.explore')}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {PAGES.map((page) => (
                <li key={page.key}>
                  <LocalizedLink
                    to={page.path}
                    className="text-fog-300 transition-colors hover:text-fog-50"
                  >
                    {t(`common.nav.${page.key}`)}
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </nav>

          <div className="md:col-span-2">
            <h2 className="text-sm font-medium text-fog-50">{t('common.footer.ecosystem')}</h2>
            <ul className="mt-4 space-y-3 text-sm">
              {PROJECTS.map((project) => (
                <li key={project.id}>
                  <LocalizedLink
                    to="ecosystem"
                    className="text-fog-300 transition-colors hover:text-fog-50"
                  >
                    {project.name}
                  </LocalizedLink>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-2">
            <h2 className="text-sm font-medium text-fog-50">{t('common.language.label')}</h2>
            <LanguageSwitcher className="mt-4 inline-block" />
          </div>
        </div>

        <div className="mt-14 flex flex-col gap-3 border-t border-ink-700 pt-8 text-xs text-fog-400 sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {year} {BRAND.name}. {t('common.footer.rights')}
          </p>
          <p>{t('common.footer.inProgress')}</p>
        </div>
      </div>
    </footer>
  );
}
