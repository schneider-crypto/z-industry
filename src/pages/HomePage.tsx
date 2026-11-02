import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { LocalizedLink } from '../components/LocalizedLink';
import { ZMark } from '../components/Logo';
import { ProjectCard } from '../components/ProjectCard';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';
import { BRAND } from '../config/brand';
import { INNOVATION_DOMAINS } from '../data/innovation';
import { PROJECTS } from '../data/projects';
import { useTranslatedList } from '../hooks/useTranslatedList';

interface TitledText {
  title: string;
  text: string;
}

interface Fact {
  label: string;
  value: string;
}

export default function HomePage() {
  const { t } = useTranslation();
  const facts = useTranslatedList<Fact>('home.hero.facts');
  const introItems = useTranslatedList<TitledText>('home.intro.items');
  const visionPoints = useTranslatedList<TitledText>('home.vision.points');

  return (
    <>
      <Seo pageKey="home" />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-ink-700">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="pointer-events-none absolute -right-24 top-10 hidden text-ink-600 lg:block" aria-hidden="true">
          <ZMark className="h-[34rem] w-[34rem] opacity-60" />
        </div>

        <div className="container-page relative pb-20 pt-20 sm:pb-28 sm:pt-28 lg:pt-36">
          <Reveal>
            <p className="inline-flex items-center gap-2 rounded-full border border-ink-500 bg-ink-900/60 px-4 py-1.5 text-xs font-medium text-fog-200">
              <span className="h-1.5 w-1.5 rounded-full bg-accent" aria-hidden="true" />
              {t('home.hero.badge')}
            </p>
            <h1 className="mt-8 max-w-4xl text-5xl font-semibold leading-[1.05] tracking-tight text-fog-50 text-balance sm:text-6xl lg:text-7xl">
              {t('home.hero.title')}
            </h1>
            <p className="mt-8 max-w-2xl text-lg text-fog-300 sm:text-xl">
              {t('home.hero.subtitle')}
            </p>
            <p className="mt-6 text-sm font-medium uppercase tracking-[0.2em] text-fog-400">
              <span className="text-accent" aria-hidden="true">
                —{' '}
              </span>
              {BRAND.signature}
            </p>
            <div className="mt-10 flex flex-wrap gap-4">
              <LocalizedLink to="ecosystem" className="btn btn-primary">
                {t('common.actions.discoverEcosystem')}
                <Icon name="arrowRight" className="h-4 w-4" />
              </LocalizedLink>
              <LocalizedLink to="about" className="btn btn-secondary">
                {t('common.actions.ourVision')}
              </LocalizedLink>
            </div>
          </Reveal>

          <Reveal delay={120}>
            <dl className="mt-16 grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-ink-600 bg-ink-600 sm:grid-cols-4">
              {facts.map((fact) => (
                <div key={fact.label} className="bg-ink-900 p-5">
                  <dt className="text-xs uppercase tracking-wider text-fog-400">{fact.label}</dt>
                  <dd className="mt-1 text-sm font-medium text-fog-50">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </section>

      {/* Présentation */}
      <section className="section-y" aria-labelledby="intro-title">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              id="intro-title"
              eyebrow={t('home.intro.eyebrow')}
              title={t('home.intro.title')}
              description={t('home.intro.description')}
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 md:grid-cols-3">
            {introItems.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 80}>
                <div className="card h-full">
                  <span className="font-mono text-sm text-accent">0{index + 1}</span>
                  <h3 className="mt-5 text-lg font-semibold text-fog-50">{item.title}</h3>
                  <p className="mt-3 text-fog-300">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Vision */}
      <section className="section-y border-y border-ink-700 bg-ink-900/50" aria-labelledby="vision-title">
        <div className="container-page grid gap-14 lg:grid-cols-12">
          <Reveal className="lg:col-span-6">
            <SectionHeading
              id="vision-title"
              eyebrow={t('home.vision.eyebrow')}
              title={t('home.vision.title')}
            />
            <p className="mt-6 text-lg text-fog-300">{t('home.vision.text')}</p>
          </Reveal>
          <ul className="space-y-4 lg:col-span-6">
            {visionPoints.map((point, index) => (
              <Reveal as="li" key={point.title} delay={index * 80}>
                <div className="flex gap-5 rounded-2xl border border-ink-600 bg-ink-900 p-6">
                  <span className="icon-tile shrink-0">
                    <Icon name="check" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-fog-50">{point.title}</h3>
                    <p className="mt-1 text-fog-300">{point.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Aperçu de l'écosystème */}
      <section className="section-y" aria-labelledby="ecosystem-title">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="ecosystem-title"
              eyebrow={t('home.ecosystem.eyebrow')}
              title={t('home.ecosystem.title', { total: PROJECTS.length })}
              description={t('home.ecosystem.description')}
            />
            <LocalizedLink to="ecosystem" className="btn btn-secondary">
              {t('home.ecosystem.cta')}
              <Icon name="arrowRight" className="h-4 w-4" />
            </LocalizedLink>
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROJECTS.map((project, index) => (
              <Reveal as="li" key={project.id} delay={index * 70}>
                <ProjectCard project={project} compact />
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Domaines technologiques */}
      <section className="section-y border-t border-ink-700" aria-labelledby="domains-title">
        <div className="container-page">
          <Reveal className="flex flex-wrap items-end justify-between gap-6">
            <SectionHeading
              id="domains-title"
              eyebrow={t('home.domains.eyebrow')}
              title={t('home.domains.title')}
              description={t('home.domains.description')}
            />
            <LocalizedLink to="innovation" className="btn btn-secondary">
              {t('home.domains.cta')}
              <Icon name="arrowRight" className="h-4 w-4" />
            </LocalizedLink>
          </Reveal>
          <ul className="mt-14 grid gap-px overflow-hidden rounded-2xl border border-ink-600 bg-ink-600 sm:grid-cols-2 lg:grid-cols-3">
            {INNOVATION_DOMAINS.map((domain) => (
              <li key={domain.id} className="bg-ink-900 p-7">
                <span className="icon-tile">
                  <Icon name={domain.icon} />
                </span>
                <h3 className="mt-5 text-lg font-semibold text-fog-50">
                  {t(`common.categories.${domain.id}`)}
                </h3>
                <p className="mt-2 text-sm text-fog-300">{t(`innovation.domains.${domain.id}.text`)}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Appel à l'action */}
      <section className="on-light bg-fog-50 text-ink-950">
        <div className="container-page flex flex-col items-start justify-between gap-8 py-20 sm:py-24 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
              {t('home.cta.title')}
            </h2>
            <p className="mt-4 text-lg text-ink-600">{t('home.cta.text')}</p>
          </div>
          <LocalizedLink to="contact" className="btn btn-dark shrink-0">
            {t('home.cta.button')}
            <Icon name="arrowRight" className="h-4 w-4" />
          </LocalizedLink>
        </div>
      </section>
    </>
  );
}
