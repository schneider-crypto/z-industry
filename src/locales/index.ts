import frAbout from './fr/about.json';
import frCommon from './fr/common.json';
import frContact from './fr/contact.json';
import frEcosystem from './fr/ecosystem.json';
import frHome from './fr/home.json';
import frInnovation from './fr/innovation.json';
import frNotFound from './fr/notFound.json';

import enAbout from './en/about.json';
import enCommon from './en/common.json';
import enContact from './en/contact.json';
import enEcosystem from './en/ecosystem.json';
import enHome from './en/home.json';
import enInnovation from './en/innovation.json';
import enNotFound from './en/notFound.json';

/**
 * Ressources i18next. Un fichier JSON par page et par langue ; chaque fichier devient
 * un espace de clés (ex. t('home.hero.title')). Pour une nouvelle langue : dupliquer
 * le dossier fr/, traduire, puis l'enregistrer ici.
 */
export const resources = {
  fr: {
    translation: {
      common: frCommon,
      home: frHome,
      about: frAbout,
      ecosystem: frEcosystem,
      innovation: frInnovation,
      contact: frContact,
      notFound: frNotFound,
    },
  },
  en: {
    translation: {
      common: enCommon,
      home: enHome,
      about: enAbout,
      ecosystem: enEcosystem,
      innovation: enInnovation,
      contact: enContact,
      notFound: enNotFound,
    },
  },
};
