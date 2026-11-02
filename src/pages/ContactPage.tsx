import { useTranslation } from 'react-i18next';
import { ContactForm } from '../components/ContactForm';
import { Icon } from '../components/Icon';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { Seo } from '../components/Seo';
import { CONTACT } from '../config/contact';
import { safeExternalUrl } from '../utils/projects';

export default function ContactPage() {
  const { t } = useTranslation();
  const hasDetails =
    Boolean(CONTACT.email) ||
    Boolean(CONTACT.phone) ||
    Boolean(CONTACT.address) ||
    CONTACT.social.length > 0;

  return (
    <>
      <Seo pageKey="contact" />
      <PageHero
        eyebrow={t('contact.hero.eyebrow')}
        title={t('contact.hero.title')}
        lead={t('contact.hero.lead')}
      />

      <section className="section-y">
        <div className="container-page grid gap-12 lg:grid-cols-12">
          {/* Coordonnées (configurables dans src/config/contact.ts) */}
          <Reveal className="lg:col-span-4">
            <h2 className="text-xl font-semibold text-fog-50">{t('contact.details.title')}</h2>

            {hasDetails ? (
              <dl className="mt-6 space-y-6 text-fog-200">
                {CONTACT.email && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog-400">
                      {t('contact.details.email')}
                    </dt>
                    <dd className="mt-1">
                      <a className="inline-flex items-center gap-2 hover:text-accent" href={`mailto:${CONTACT.email}`}>
                        <Icon name="mail" className="h-4 w-4" />
                        {CONTACT.email}
                      </a>
                    </dd>
                  </div>
                )}
                {CONTACT.phone && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog-400">
                      {t('contact.details.phone')}
                    </dt>
                    <dd className="mt-1">
                      <a className="hover:text-accent" href={`tel:${CONTACT.phone.replace(/\s+/g, '')}`}>
                        {CONTACT.phone}
                      </a>
                    </dd>
                  </div>
                )}
                {CONTACT.address && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog-400">
                      {t('contact.details.address')}
                    </dt>
                    <dd className="mt-1">{CONTACT.address}</dd>
                  </div>
                )}
                {CONTACT.social.length > 0 && (
                  <div>
                    <dt className="text-xs uppercase tracking-wider text-fog-400">
                      {t('contact.details.social')}
                    </dt>
                    <dd className="mt-1 flex flex-wrap gap-4">
                      {CONTACT.social.map((link) => {
                        const href = safeExternalUrl(link.href);
                        return href ? (
                          <a
                            key={link.href}
                            href={href}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="hover:text-accent"
                          >
                            {link.label}
                          </a>
                        ) : null;
                      })}
                    </dd>
                  </div>
                )}
              </dl>
            ) : (
              <div className="mt-6 flex items-start gap-3 rounded-2xl border border-ink-600 bg-ink-900 p-5">
                <Icon name="info" className="mt-0.5 h-5 w-5 shrink-0 text-accent" />
                <div>
                  <h3 className="font-medium text-fog-50">{t('contact.details.pendingTitle')}</h3>
                  <p className="mt-1 text-sm text-fog-300">{t('contact.details.pending')}</p>
                </div>
              </div>
            )}
          </Reveal>

          {/* Formulaire */}
          <Reveal delay={80} className="lg:col-span-8">
            <div className="card p-6 sm:p-10">
              <h2 className="text-xl font-semibold text-fog-50">{t('contact.form.title')}</h2>
              <div className="mt-6">
                <ContactForm />
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
