import { Link, useLocation } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import { LANGUAGES } from '../config/languages';
import { useLocale } from '../hooks/useLocale';
import { cx } from '../utils/cx';
import { storeLocale } from '../utils/locale';
import { switchLocalePath } from '../utils/paths';

/**
 * Sélecteur de langue : chaque langue est un vrai lien vers la même page dans l'autre langue
 * (accessible, indexable). Le clic mémorise le choix manuel de l'utilisateur.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const { t } = useTranslation();
  const locale = useLocale();
  const { pathname, search, hash } = useLocation();

  return (
    <nav aria-label={t('common.language.label')} className={className}>
      <ul className="flex items-center gap-1 rounded-full border border-ink-600 p-1">
        {LANGUAGES.map((language) => {
          const active = language.code === locale;
          return (
            <li key={language.code}>
              <Link
                to={`${switchLocalePath(pathname, language.code)}${search}${hash}`}
                lang={language.code}
                hrefLang={language.code}
                aria-current={active ? 'true' : undefined}
                onClick={() => storeLocale(language.code)}
                className={cx(
                  'block rounded-full px-3 py-1 text-xs font-medium uppercase tracking-wider transition-colors duration-200',
                  active ? 'bg-fog-50 text-ink-950' : 'text-fog-300 hover:text-fog-50',
                )}
              >
                {language.code}
                <span className="sr-only"> — {language.label}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
