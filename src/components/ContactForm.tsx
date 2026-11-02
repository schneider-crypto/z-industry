import { useMemo, useRef, useState, type FormEvent } from 'react';
import { useTranslation } from 'react-i18next';
import { CONTACT } from '../config/contact';
import { useLocale } from '../hooks/useLocale';
import { cx } from '../utils/cx';
import { submitContact } from '../utils/submitContact';
import {
  CONTACT_FIELD_ORDER,
  CONTACT_LIMITS,
  validateContact,
  type ContactField,
  type ContactValues,
} from '../utils/validation';
import { Icon } from './Icon';
import { TextField } from './TextField';

type SubmitStatus = 'idle' | 'submitting' | 'success' | 'error' | 'unavailable';

const EMPTY_VALUES: ContactValues = {
  name: '',
  email: '',
  subject: '',
  message: '',
  consent: false,
};

/**
 * Formulaire de contact accessible.
 * - Valide côté client (messages d'erreur localisés, focus sur la première erreur).
 * - N'envoie un message QUE si un service est configuré (VITE_CONTACT_FORM_ENDPOINT).
 * - Sans service : l'utilisateur est clairement informé que rien n'a été envoyé.
 */
export function ContactForm() {
  const { t } = useTranslation();
  const locale = useLocale();
  const [values, setValues] = useState<ContactValues>(EMPTY_VALUES);
  const [touched, setTouched] = useState<Partial<Record<ContactField, boolean>>>({});
  const [submitted, setSubmitted] = useState(false);
  const [status, setStatus] = useState<SubmitStatus>('idle');
  const [trap, setTrap] = useState(''); // champ piège anti-robots (invisible)
  const statusRef = useRef<HTMLDivElement>(null);

  const errors = useMemo(() => validateContact(values), [values]);
  const errorFields = CONTACT_FIELD_ORDER.filter((field) => errors[field]);

  const errorText = (field: ContactField): string | undefined => {
    const code = errors[field];
    return code && (touched[field] || submitted) ? t(`contact.errors.${code}`) : undefined;
  };

  const update = <K extends ContactField>(field: K, value: ContactValues[K]) =>
    setValues((current) => ({ ...current, [field]: value }));

  const markTouched = (field: ContactField) =>
    setTouched((current) => (current[field] ? current : { ...current, [field]: true }));

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitted(true);
    setStatus('idle');

    const firstInvalid = errorFields[0];
    if (firstInvalid) {
      document.getElementById(`contact-${firstInvalid}`)?.focus();
      return;
    }

    if (trap) return; // robot détecté : on ignore silencieusement

    if (!CONTACT.formEndpoint) {
      setStatus('unavailable');
      statusRef.current?.focus();
      return;
    }

    setStatus('submitting');
    const ok = await submitContact(CONTACT.formEndpoint, {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
      locale,
    });

    if (ok) {
      setValues(EMPTY_VALUES);
      setTouched({});
      setSubmitted(false);
      setStatus('success');
    } else {
      setStatus('error');
    }
    statusRef.current?.focus();
  };

  const showSummary = submitted && errorFields.length > 0;
  const busy = status === 'submitting';

  return (
    <form noValidate onSubmit={handleSubmit} aria-busy={busy} className="space-y-6">
      <p className="text-sm text-fog-400">{t('contact.form.intro')}</p>

      {showSummary && (
        <div
          role="alert"
          className="rounded-xl border border-red-400/50 bg-red-400/10 p-4 text-sm text-red-200"
        >
          <p className="font-medium">{t('contact.form.errorsSummary')}</p>
          <ul className="mt-2 list-disc space-y-1 pl-5">
            {errorFields.map((field) => (
              <li key={field}>{t(`contact.form.fields.${field}.label`)}</li>
            ))}
          </ul>
        </div>
      )}

      <TextField
        id="contact-name"
        name="name"
        label={t('contact.form.fields.name.label')}
        value={values.name}
        onChange={(value) => update('name', value)}
        onBlur={() => markTouched('name')}
        error={errorText('name')}
        autoComplete="name"
        maxLength={CONTACT_LIMITS.nameMax}
        required
      />
      <TextField
        id="contact-email"
        name="email"
        type="email"
        label={t('contact.form.fields.email.label')}
        value={values.email}
        onChange={(value) => update('email', value)}
        onBlur={() => markTouched('email')}
        error={errorText('email')}
        autoComplete="email"
        maxLength={CONTACT_LIMITS.emailMax}
        required
      />
      <TextField
        id="contact-subject"
        name="subject"
        label={t('contact.form.fields.subject.label')}
        value={values.subject}
        onChange={(value) => update('subject', value)}
        onBlur={() => markTouched('subject')}
        error={errorText('subject')}
        maxLength={CONTACT_LIMITS.subjectMax}
        required
      />
      <TextField
        id="contact-message"
        name="message"
        label={t('contact.form.fields.message.label')}
        value={values.message}
        onChange={(value) => update('message', value)}
        onBlur={() => markTouched('message')}
        error={errorText('message')}
        multiline
        rows={7}
        maxLength={CONTACT_LIMITS.messageMax}
        required
      />

      {/* Champ piège : invisible pour les humains et les lecteurs d'écran. */}
      <div className="absolute -left-[9999px] h-0 w-0 overflow-hidden" aria-hidden="true">
        <label htmlFor="contact-website">Website</label>
        <input
          id="contact-website"
          name="website"
          type="text"
          tabIndex={-1}
          autoComplete="off"
          value={trap}
          onChange={(event) => setTrap(event.target.value)}
        />
      </div>

      <div>
        <div className="flex items-start gap-3">
          <input
            id="contact-consent"
            name="consent"
            type="checkbox"
            checked={values.consent}
            onChange={(event) => update('consent', event.target.checked)}
            onBlur={() => markTouched('consent')}
            aria-invalid={errorText('consent') ? true : undefined}
            aria-describedby={errorText('consent') ? 'contact-consent-error' : undefined}
            required
            className="mt-1 h-5 w-5 shrink-0 cursor-pointer rounded border-ink-500 bg-ink-950 accent-[#b8f23d]"
          />
          <label htmlFor="contact-consent" className="text-sm text-fog-200">
            {t('contact.form.fields.consent.label')}
            <span className="text-accent" aria-hidden="true">
              {' '}
              *
            </span>
          </label>
        </div>
        {errorText('consent') && (
          <p id="contact-consent-error" className="mt-2 flex items-start gap-2 text-sm text-red-300">
            <Icon name="alert" className="mt-0.5 h-4 w-4 shrink-0" />
            {errorText('consent')}
          </p>
        )}
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <button type="submit" className="btn btn-primary" disabled={busy}>
          {busy ? t('contact.form.submitting') : t('contact.form.submit')}
          {!busy && <Icon name="arrowRight" className="h-4 w-4" />}
        </button>
      </div>

      <div
        ref={statusRef}
        tabIndex={-1}
        role={status === 'error' ? 'alert' : 'status'}
        aria-live={status === 'error' ? 'assertive' : 'polite'}
        className="focus:outline-none"
      >
        {(status === 'success' || status === 'error' || status === 'unavailable') && (
          <p
            className={cx(
              'flex items-start gap-3 rounded-xl border p-4 text-sm',
              status === 'success' && 'border-accent/50 bg-accent/10 text-fog-50',
              status === 'error' && 'border-red-400/50 bg-red-400/10 text-red-200',
              status === 'unavailable' && 'border-amber-300/50 bg-amber-300/10 text-amber-100',
            )}
          >
            <Icon
              name={status === 'success' ? 'check' : status === 'error' ? 'alert' : 'info'}
              className="mt-0.5 h-4 w-4 shrink-0"
            />
            {t(`contact.form.status.${status}`)}
          </p>
        )}
      </div>
    </form>
  );
}
