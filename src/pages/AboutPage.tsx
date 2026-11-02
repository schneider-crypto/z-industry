import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { LocalizedLink } from '../components/LocalizedLink';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { SectionHeading } from '../components/SectionHeading';
import { Seo } from '../components/Seo';
import { useTranslatedList } from '../hooks/useTranslatedList';

interface TitledText {
  title: string;
  text: string;
}

export default function AboutPage() {
  const { t } = useTranslation();
  const originParagraphs = useTranslatedList<string>('about.origin.paragraphs');
  const zItems = useTranslatedList<TitledText>('about.zMeaning.items');
  const philosophyItems = useTranslatedList<TitledText>('about.philosophy.items');
  const internationalPoints = useTranslatedList<string>('about.international.points');

  return (
    <>
      <Seo pageKey="about" />
      <PageHero
        eyebrow={t('about.hero.eyebrow')}
        title={t('about.hero.title')}
        lead={t('about.hero.lead')}
      />

      {/* Origine */}
      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          <Reveal className="lg:col-span-5">
            <SectionHeading eyebrow={t('about.origin.eyebrow')} title={t('about.origin.title')} />
          </Reveal>
          <Reveal className="prose-z text-lg text-fog-300 lg:col-span-7">
            {originParagraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </Reveal>
        </div>
      </section>

      {/* Signification du Z */}
      <section className="section-y border-y border-ink-700 bg-ink-900/50">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t('about.zMeaning.eyebrow')}
              title={t('about.zMeaning.title')}
              description={t('about.zMeaning.description')}
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {zItems.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 70}>
                <div className="card h-full">
                  <span className="font-mono text-2xl text-accent" aria-hidden="true">
                    Z
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-fog-50">{item.title}</h3>
                  <p className="mt-3 text-sm text-fog-300">{item.text}</p>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* Mission & vision */}
      <section className="section-y">
        <div className="container-page grid gap-5 md:grid-cols-2">
          <Reveal>
            <div className="card h-full p-8 sm:p-10">
              <p className="eyebrow">{t('about.mission.eyebrow')}</p>
              <h2 className="mt-4 text-2xl font-semibold text-fog-50">{t('about.mission.title')}</h2>
              <p className="mt-4 text-lg text-fog-300">{t('about.mission.text')}</p>
            </div>
          </Reveal>
          <Reveal delay={80}>
            <div className="card h-full p-8 sm:p-10">
              <p className="eyebrow">{t('about.vision.eyebrow')}</p>
              <h2 className="mt-4 text-2xl font-semibold text-fog-50">{t('about.vision.title')}</h2>
              <p className="mt-4 text-lg text-fog-300">{t('about.vision.text')}</p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Philosophie */}
      <section className="section-y border-t border-ink-700">
        <div className="container-page">
          <Reveal>
            <SectionHeading
              eyebrow={t('about.philosophy.eyebrow')}
              title={t('about.philosophy.title')}
            />
          </Reveal>
          <ul className="mt-14 grid gap-5 sm:grid-cols-2">
            {philosophyItems.map((item, index) => (
              <Reveal as="li" key={item.title} delay={index * 70}>
                <div className="flex h-full gap-5 rounded-2xl border border-ink-600 bg-ink-900 p-6">
                  <span className="icon-tile shrink-0">
                    <Icon name="check" />
                  </span>
                  <div>
                    <h3 className="font-semibold text-fog-50">{item.title}</h3>
                    <p className="mt-1 text-fog-300">{item.text}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </section>

      {/* International + approche de l'innovation */}
      <section className="section-y border-y border-ink-700 bg-ink-900/50">
        <div className="container-page grid gap-14 lg:grid-cols-2">
          <Reveal>
            <SectionHeading
              eyebrow={t('about.international.eyebrow')}
              title={t('about.international.title')}
            />
            <p className="mt-6 text-lg text-fog-300">{t('about.international.text')}</p>
            <ul className="mt-6 space-y-3 text-fog-200">
              {internationalPoints.map((point) => (
                <li key={point} className="flex gap-3">
                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          </Reveal>
          <Reveal delay={80}>
            <SectionHeading
              eyebrow={t('about.approach.eyebrow')}
              title={t('about.approach.title')}
            />
            <p className="mt-6 text-lg text-fog-300">{t('about.approach.text')}</p>
          </Reveal>
        </div>
      </section>

      {/* Transparence : situation actuelle */}
      <section className="section-y">
        <div className="container-page">
          <Reveal>
            <div className="rounded-2xl border border-accent/40 bg-accent/5 p-8 sm:p-10">
              <p className="eyebrow">{t('about.today.eyebrow')}</p>
              <h2 className="mt-4 text-2xl font-semibold text-fog-50">{t('about.today.title')}</h2>
              <p className="mt-4 max-w-3xl text-lg text-fog-200">{t('about.today.text')}</p>
              <div className="mt-8 flex flex-wrap gap-4">
                <LocalizedLink to="ecosystem" className="btn btn-primary">
                  {t('common.actions.discoverEcosystem')}
                  <Icon name="arrowRight" className="h-4 w-4" />
                </LocalizedLink>
                <LocalizedLink to="contact" className="btn btn-secondary">
                  {t('common.actions.contactUs')}
                </LocalizedLink>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
