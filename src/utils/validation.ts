export interface ContactValues {
  name: string;
  email: string;
  subject: string;
  message: string;
  consent: boolean;
}

export type ContactField = keyof ContactValues;

/** Les codes correspondent aux clés de traduction `contact.errors.<code>`. */
export type ContactErrorCode =
  | 'required'
  | 'nameLength'
  | 'emailInvalid'
  | 'subjectLength'
  | 'messageShort'
  | 'messageLong'
  | 'consentRequired';

export type ContactErrors = Partial<Record<ContactField, ContactErrorCode>>;

export const CONTACT_LIMITS = {
  nameMin: 2,
  nameMax: 100,
  emailMax: 254,
  subjectMin: 3,
  subjectMax: 150,
  messageMin: 10,
  messageMax: 2000,
} as const;

/** Ordre d'affichage des champs (sert aussi à placer le focus sur la première erreur). */
export const CONTACT_FIELD_ORDER: readonly ContactField[] = [
  'name',
  'email',
  'subject',
  'message',
  'consent',
];

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function isValidEmail(value: string): boolean {
  const email = value.trim();
  return email.length <= CONTACT_LIMITS.emailMax && EMAIL_PATTERN.test(email);
}

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};

  const name = values.name.trim();
  if (!name) errors.name = 'required';
  else if (name.length < CONTACT_LIMITS.nameMin || name.length > CONTACT_LIMITS.nameMax) {
    errors.name = 'nameLength';
  }

  const email = values.email.trim();
  if (!email) errors.email = 'required';
  else if (!isValidEmail(email)) errors.email = 'emailInvalid';

  const subject = values.subject.trim();
  if (!subject) errors.subject = 'required';
  else if (subject.length < CONTACT_LIMITS.subjectMin || subject.length > CONTACT_LIMITS.subjectMax) {
    errors.subject = 'subjectLength';
  }

  const message = values.message.trim();
  if (!message) errors.message = 'required';
  else if (message.length < CONTACT_LIMITS.messageMin) errors.message = 'messageShort';
  else if (message.length > CONTACT_LIMITS.messageMax) errors.message = 'messageLong';

  if (!values.consent) errors.consent = 'consentRequired';

  return errors;
}
