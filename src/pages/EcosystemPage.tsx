import { useMemo, useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { PageHero } from '../components/PageHero';
import { ProjectCard } from '../components/ProjectCard';
import { Seo } from '../components/Seo';
import { getUsedCategories, PROJECTS, type Project } from '../data/projects';
import { cx } from '../utils/cx';
import { filterProjects } from '../utils/projects';

export default function EcosystemPage() {
  const { t } = useTranslation();
  const [query, setQuery] = useState('');
  const [category, setCategory] = useState<string>('all');
  const categories = useMemo(() => getUsedCategories(), []);

  const visibleProjects = useMemo(
    () =>
      filterProjects<Project>(PROJECTS, {
        query,
        category,
        haystack: (project) => {
          const base = `ecosystem.projects.${project.id}`;
          return [
            project.name,
            t(`common.categories.${project.category}`),
            t(`ecosystem.status.${project.status}`),
            t(`${base}.tagline`),
            t(`${base}.description`),
          ].join(' ');
        },
      }),
    // `t` change avec la langue : la recherche suit la langue affichée.
    [query, category, t],
  );

  const hasFilters = query.trim() !== '' || category !== 'all';
  const reset = () => {
    setQuery('');
    setCategory('all');
  };

  return (
    <>
      <Seo pageKey="ecosystem" />
      <PageHero
        eyebrow={t('ecosystem.hero.eyebrow')}
        title={t('ecosystem.hero.title')}
        lead={t('ecosystem.hero.lead')}
      />

      <section className="section-y" aria-label={t('ecosystem.hero.eyebrow')}>
        <div className="container-page">
          {/* Recherche + filtres */}
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="w-full lg:max-w-md">
              <label htmlFor="project-search" className="mb-2 block text-sm font-medium text-fog-100">
                {t('ecosystem.search.label')}
              </label>
              <div className="relative">
                <Icon
                  name="search"
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-fog-400"
                />
                <input
                  id="project-search"
                  type="search"
                  value={query}
                  onChange={(event) => setQuery(event.target.value)}
                  placeholder={t('ecosystem.search.placeholder')}
                  autoComplete="off"
                  className="field-control pl-12"
                />
              </div>
            </div>

            <div role="group" aria-label={t('ecosystem.filters.label')} className="flex flex-wrap gap-2">
              {['all', ...categories].map((id) => {
                const active = category === id;
                return (
                  <button
                    key={id}
                    type="button"
                    aria-pressed={active}
                    onClick={() => setCategory(id)}
                    className={cx(
                      'rounded-full border px-4 py-2 text-sm transition-colors duration-200',
                      active
                        ? 'border-fog-50 bg-fog-50 text-ink-950'
                        : 'border-ink-500 text-fog-200 hover:border-fog-300 hover:bg-ink-800',
                    )}
                  >
                    {id === 'all' ? t('ecosystem.filters.all') : t(`common.categories.${id}`)}
                  </button>
                );
              })}
            </div>
          </div>

          <p role="status" aria-live="polite" className="mt-6 text-sm text-fog-400">
            {t('ecosystem.results.count', { shown: visibleProjects.length, total: PROJECTS.length })}
          </p>

          {/* Résultats ou état vide */}
          {visibleProjects.length > 0 ? (
            <ul className="mt-6 grid gap-5 md:grid-cols-2">
              {visibleProjects.map((project) => (
                <li key={project.id}>
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-ink-500 px-6 py-16 text-center">
              <span className="icon-tile mx-auto">
                <Icon name="search" />
              </span>
              <h2 className="mt-6 text-xl font-semibold text-fog-50">{t('ecosystem.empty.title')}</h2>
              <p className="mx-auto mt-2 max-w-md text-fog-300">{t('ecosystem.empty.text')}</p>
              {hasFilters && (
                <button type="button" onClick={reset} className="btn btn-secondary mt-8">
                  {t('ecosystem.empty.reset')}
                </button>
              )}
            </div>
          )}

          <p className="mt-10 flex items-start gap-3 text-sm text-fog-400">
            <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0" />
            {t('ecosystem.note')}
          </p>
        </div>
      </section>
    </>
  );
}
