import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { LocalizedLink } from '../components/LocalizedLink';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { INNOVATION_DOMAINS, type InnovationDomain } from '../data/innovation';
import { PROJECTS } from '../data/projects';
import { useTranslatedList } from '../hooks/useTranslatedList';

function DomainCard({ domain }: { domain: InnovationDomain }) {
  const { t } = useTranslation();
  const directions = useTranslatedList<string>(`innovation.domains.${domain.id}.directions`);
  const related = PROJECTS.filter((project) => domain.relatedProjects.includes(project.id));

  return (
    <article className="card flex h-full flex-col">
      <div className="flex items-start justify-between gap-4">
        <span className="icon-tile">
          <Icon name={domain.icon} />
        </span>
        <span className="rounded-full border border-ink-500 px-3 py-1 text-xs font-medium text-fog-200">
          {t('innovation.labels.stage')}
        </span>
      </div>
      <h3 className="mt-6 text-xl font-semibold tracking-tight text-fog-50">
        {t(`common.categories.${domain.id}`)}
      </h3>
      <p className="mt-3 text-fog-300">{t(`innovation.domains.${domain.id}.text`)}</p>

      <h4 className="mt-6 text-xs font-medium uppercase tracking-wider text-fog-400">
        {t('innovation.labels.directions')}
      </h4>
      <ul className="mt-3 space-y-2 text-sm text-fog-200">
        {directions.map((direction) => (
          <li key={direction} className="flex gap-3">
            <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
            {direction}
          </li>
        ))}
      </ul>

      <div className="mt-auto pt-6">
        <h4 className="text-xs font-medium uppercase tracking-wider text-fog-400">
          {t('innovation.labels.relatedProjects')}
        </h4>
        {related.length > 0 ? (
          <ul className="mt-3 flex flex-wrap gap-2">
            {related.map((project) => (
              <li key={project.id}>
                <LocalizedLink
                  to="ecosystem"
                  className="inline-block rounded-full border border-ink-500 px-3 py-1 text-xs text-fog-100 transition-colors hover:border-accent hover:text-accent"
                >
                  {project.name}
                </LocalizedLink>
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-3 text-sm text-fog-400">{t('innovation.labels.noRelated')}</p>
        )}
      </div>
    </article>
  );
}

export default function InnovationPage() {
  const { t } = useTranslation();

  return (
    <>
      <Seo pageKey="innovation" />
      <PageHero
        eyebrow={t('innovation.hero.eyebrow')}
        title={t('innovation.hero.title')}
        lead={t('innovation.hero.lead')}
      />

      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <div className="flex items-start gap-4 rounded-2xl border border-accent/40 bg-accent/5 p-6 sm:p-8">
              <Icon name="info" className="mt-1 h-5 w-5 shrink-0 text-accent" />
              <div>
                <h2 className="font-semibold text-fog-50">{t('innovation.notice.title')}</h2>
                <p className="mt-1 text-fog-200">{t('innovation.notice.text')}</p>
              </div>
            </div>
          </Reveal>

          <ul className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {INNOVATION_DOMAINS.map((domain, index) => (
              <Reveal as="li" key={domain.id} delay={(index % 3) * 70}>
                <DomainCard domain={domain} />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      <section className="border-t border-ink-700 bg-ink-900/50">
        <div className="container-page flex flex-col items-start justify-between gap-6 py-16 md:flex-row md:items-center">
          <div className="max-w-xl">
            <h2 className="text-2xl font-semibold text-fog-50">{t('innovation.cta.title')}</h2>
            <p className="mt-2 text-fog-300">{t('innovation.cta.text')}</p>
          </div>
          <LocalizedLink to="ecosystem" className="btn btn-primary shrink-0">
            {t('innovation.cta.button')}
            <Icon name="arrowRight" className="h-4 w-4" />
          </LocalizedLink>
        </div>
      </section>
    </>
  );
}
