import { useTranslation } from 'react-i18next';
import { Icon } from '../components/Icon';
import { LocalizedLink } from '../components/LocalizedLink';
import { Seo } from '../components/Seo';

export default function NotFoundPage() {
  const { t } = useTranslation();

  return (
    <>
      <Seo pageKey="notFound" />
      <section className="relative overflow-hidden">
        <div className="hero-glow absolute inset-0" aria-hidden="true" />
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-page relative flex min-h-[70vh] flex-col items-start justify-center py-24">
          <p className="font-mono text-7xl font-semibold text-accent sm:text-9xl">404</p>
          <h1 className="mt-6 text-3xl font-semibold tracking-tight text-fog-50 sm:text-5xl">
            {t('notFound.title')}
          </h1>
          <p className="mt-4 max-w-lg text-lg text-fog-300">{t('notFound.text')}</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <LocalizedLink to="" className="btn btn-primary">
              {t('common.actions.backHome')}
              <Icon name="arrowRight" className="h-4 w-4" />
            </LocalizedLink>
            <LocalizedLink to="ecosystem" className="btn btn-secondary">
              {t('common.actions.discoverEcosystem')}
            </LocalizedLink>
          </div>
        </div>
      </section>
    </>
  );
}
