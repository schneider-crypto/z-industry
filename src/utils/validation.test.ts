import { describe, expect, it } from 'vitest';
import { isValidEmail, validateContact, type ContactValues } from './validation';

const valid: ContactValues = {
  name: 'Camille Martin',
  email: 'camille@example.com',
  subject: 'Question',
  message: 'Bonjour, ceci est un message de test.',
  consent: true,
};

describe('validateContact', () => {
  it('accepte un formulaire valide', () => {
    expect(validateContact(valid)).toEqual({});
  });

  it('signale les champs vides', () => {
    const errors = validateContact({ name: '', email: '', subject: '', message: '', consent: false });
    expect(errors).toEqual({
      name: 'required',
      email: 'required',
      subject: 'required',
      message: 'required',
      consent: 'consentRequired',
    });
  });

  it('ignore les espaces de début et de fin', () => {
    expect(validateContact({ ...valid, name: '   ' }).name).toBe('required');
  });

  it('valide les longueurs', () => {
    expect(validateContact({ ...valid, name: 'A' }).name).toBe('nameLength');
    expect(validateContact({ ...valid, subject: 'Hi' }).subject).toBe('subjectLength');
    expect(validateContact({ ...valid, message: 'Trop bref' }).message).toBe('messageShort'); // 9 caractères
    expect(validateContact({ ...valid, message: 'Dix signes' }).message).toBeUndefined(); // 10 = minimum accepté
    expect(validateContact({ ...valid, message: 'x'.repeat(2000) }).message).toBeUndefined(); // 2000 = maximum accepté
    expect(validateContact({ ...valid, message: 'x'.repeat(2001) }).message).toBe('messageLong');
  });

  it("valide le format de l'e-mail", () => {
    expect(validateContact({ ...valid, email: 'pas-un-email' }).email).toBe('emailInvalid');
    expect(validateContact({ ...valid, email: 'a@b' }).email).toBe('emailInvalid');
  });
});

describe('isValidEmail', () => {
  it('accepte les adresses courantes', () => {
    expect(isValidEmail('prenom.nom+tag@exemple.fr')).toBe(true);
  });
  it('refuse les adresses invalides', () => {
    expect(isValidEmail('a b@c.fr')).toBe(false);
    expect(isValidEmail('@c.fr')).toBe(false);
    expect(isValidEmail('')).toBe(false);
  });
});
