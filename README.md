# Z-industry — site officiel (v0.1)

Portail institutionnel et technologique de **Z-industry** — *The Next Generation of Industry.*
Site bilingue (FR/EN) en React + TypeScript + Vite + Tailwind CSS, prêt à être versionné sur GitHub
et hébergé sur Netlify (domaine cible : `https://z-industry.tech`).

> **Honnêteté du contenu** — Z-industry est un projet en construction. Le site ne mentionne ni chiffre
> d'affaires, ni client, ni partenaire, ni investisseur. Les quatre produits (Z-Languages, Z-Drive, Z-AI,
> Z-Dev) sont présentés comme des **concepts** : aucun lien n'est affiché tant qu'une destination réelle
> n'est pas configurée.

---

## ⚠️ À lire d'abord : état de vérification

Cette archive a été préparée dans un environnement **sans accès au registre npm** (accès refusé par la
politique réseau de la session). Conséquences :

| Vérification | Statut |
|---|---|
| `npm install` | ❌ **non exécuté** — à faire chez vous (aucun `package-lock.json` n'est fourni ; il sera créé au premier install, **commitez-le**) |
| `vite build` (build de production) | ❌ **non exécuté** |
| `vitest` (vrai) | ❌ **non exécuté** |
| Tests dans un navigateur, axe/Lighthouse, déploiement Netlify | ❌ **non exécutés** |
| `npm run check:locales` (Node seul) | ✅ exécuté, réussi (fr/en : 7 fichiers, mêmes clés) |
| Cohérence des clés de traduction utilisées par le code (statiques + dynamiques) | ✅ script ponctuel exécuté, aucune clé manquante en fr/en |
| Typage TypeScript | ⚠️ **partiel** : `tsc` 6.0.3 sur une copie avec des types *de remplacement* pour React/Router/i18next → aucune erreur dans le code du projet (3 messages `implicit any` sur des `onChange`, causés uniquement par ces types de remplacement) |
| Tests unitaires (28) | ⚠️ exécutés avec un **mini-module `vitest` de remplacement** (describe/it/expect via `node:assert`), 28/28 réussis. Un vrai `npm test` reste à lancer |
| Scripts `generate-sitemap` et `prerender-head` | ✅ exécutés sur un `dist/` simulé : 10 URL, 10 pages `<head>` localisées, `robots.txt` |
| Versions des dépendances (`package.json`) | ⚠️ plages `^` choisies pour être mutuellement compatibles, mais **non revérifiées** auprès du registre pendant cette session |

**Première chose à faire sur votre machine :**

```bash
npm install
npm run check      # (voir ci-dessous) traductions + types + tests
npm run build
```

Si une étape échoue, c'est probablement un ajustement de version ou de typage mineur : le code a été
relu et vérifié statiquement, mais pas compilé par Vite.

---

## Prérequis

- **Node.js ≥ 20.19** (Vite 7). Le dépôt fournit `.nvmrc` (Node 22) ; `netlify.toml` fixe aussi `NODE_VERSION = "22"`.
- npm ≥ 10.
- VS Code recommandé (extensions suggérées dans `.vscode/extensions.json` : Tailwind CSS IntelliSense, Prettier, EditorConfig).

## Installation et commandes

```bash
npm install            # installe les dépendances (crée package-lock.json)
npm run dev            # serveur de développement → http://localhost:5173
npm run check:locales  # vérifie que fr et en ont les mêmes fichiers/clés/variables
npm run typecheck      # tsc --noEmit
npm run check          # check:locales + typecheck + test
npm test               # tests unitaires (Vitest)
npm run build          # check:locales → sitemap → tsc → vite build → pages <head> SEO
npm run preview        # sert le dossier dist/ en local (http://localhost:4173)
```

## Stack et choix techniques

| Choix | Pourquoi |
|---|---|
| **React 19 + TypeScript (strict)** | Composants typés, écosystème stable. `noUnusedLocals/Parameters` activés. |
| **Vite 7** | Build rapide, sortie statique idéale pour Netlify. |
| **Tailwind CSS 4** (`@tailwindcss/vite`, config CSS-first via `@theme` dans `src/styles/index.css`) | Design tokens centralisés (palette noir/gris + 1 accent citron), pas de fichier de config JS. |
| **React Router 7** (`react-router-dom`) | Routes préfixées par la langue (`/fr/…`, `/en/…`). Pages hors accueil chargées en *lazy*. |
| **i18next + react-i18next** | Traductions embarquées (aucune API de traduction, aucun service payant). Un JSON par page et par langue. |
| **@fontsource-variable/inter** | Police auto-hébergée (pas de Google Fonts : performance et conformité RGPD). |
| **Aucune autre dépendance runtime** | Icônes SVG internes, hook `useReveal` maison, pas de lib d'animation ni de gestion de formulaire. |
| **Vitest** | Tests des fonctions pures (langue, chemins, filtres, validation). |

Aucune base de données, aucun paiement, aucune authentification (hors périmètre de la mission 01).

## Arborescence

```
z-industry/
├── index.html                 # point d'entrée + bloc <head> SEO par défaut (marqueurs seo:start/seo:end)
├── netlify.toml               # build, publication, redirection SPA, en-têtes de sécurité, cache
├── package.json · tsconfig.json · vite.config.ts · .nvmrc · .editorconfig · .prettierrc
├── .env.example · .gitignore · .vscode/
├── public/                    # favicon.svg, og-image.png (1200×630), robots.txt, sitemap.xml (généré)
├── scripts/
│   ├── check-locales.mjs      # parité des traductions fr/en
│   ├── generate-sitemap.mjs   # sitemap.xml (hreflang) + robots.txt
│   └── prerender-head.mjs     # post-build : <head> SEO localisé pour chaque langue × page
└── src/
    ├── main.tsx · App.tsx
    ├── config/                # site.json (langues, pages, URL), brand.ts, contact.ts, languages.ts, pages.ts
    ├── i18n/                  # initialisation i18next
    ├── locales/{fr,en}/       # common, home, about, ecosystem, innovation, contact, notFound (.json)
    ├── data/                  # projects.ts (catalogue des produits), innovation.ts (domaines)
    ├── routes/                # table des routes, redirection "/", repli hors préfixe de langue
    ├── layouts/               # LocaleLayout (langue ↔ URL), MainLayout (en-tête, <main>, pied de page)
    ├── pages/                 # Home, About, Ecosystem, Innovation, Contact, NotFound
    ├── components/            # Header, Footer, LanguageSwitcher, ProjectCard, ContactForm, Seo, Icon…
    ├── hooks/                 # useLocale, useReveal, useTranslatedList
    ├── utils/                 # locale, paths, seo, projects (filtre), validation, submitContact (+ *.test.ts)
    ├── styles/index.css       # Tailwind + design tokens + composants (.btn, .card, .field-control…)
    └── assets/                # og-image.source.html (source du visuel Open Graph)
```

## Internationalisation

- **Langues** : `fr` (prioritaire) et `en`. Routes : `/fr/`, `/en/`, `/fr/ecosystem/`, `/en/ecosystem/`, `/fr/about/`, `/fr/innovation/`, `/fr/contact/`…
  (convention : **slash final** partout — liens, canonical, hreflang, sitemap).
- **Détection** (sur `/` uniquement) : choix manuel mémorisé (`localStorage`, clé `z-industry:locale`) → langue du
  navigateur (première langue supportée dans l'ordre de préférence) → anglais. Une URL `/fr/…` ou `/en/…`
  explicite est toujours respectée ; la langue n'est mémorisée **que** lorsque l'utilisateur clique sur FR/EN.
- **Sélecteur FR/EN** : de vrais liens vers *la même page* dans l'autre langue (conserve chemin, `?query` et `#hash`).
- **SEO localisé** : `<html lang>`, `<title>`, description, canonical, `hreflang` (fr, en, x-default → en), Open Graph, `og:locale`.
- **Noms de marque** (Z-industry, Z-Languages, Z-Drive, Z-AI, Z-Dev) : définis dans `config/` et `data/`, jamais traduits.
- `npm run check:locales` échoue si une clé manque, est en trop, est vide, ou si les variables `{{…}}` diffèrent.

### Ajouter une langue (ex. `es`)

1. `src/config/site.json` : ajouter `{ "code": "es", "label": "Español", "ogLocale": "es_ES" }` dans `locales`.
2. `src/config/languages.ts` : élargir le type `Locale` (`'fr' | 'en' | 'es'`).
3. Copier `src/locales/fr/` vers `src/locales/es/` et traduire.
4. Importer et enregistrer les fichiers dans `src/locales/index.ts`.
5. `npm run check:locales && npm run typecheck`.

### Ajouter une page

1. `site.json` → `pages` (`key`, `path`) ; `config/pages.ts` → type `PageKey`.
2. Créer `src/pages/XxxPage.tsx` (avec `<Seo pageKey="xxx" />`) et l'enregistrer dans `routes/index.tsx` (`PAGE_COMPONENTS`).
3. Créer `locales/{fr,en}/xxx.json` (avec un bloc `seo`) + `common.nav.xxx`, puis les enregistrer dans `locales/index.ts`.
   Le menu, le pied de page, le sitemap et la pré-génération du `<head>` se mettent à jour automatiquement.

## Écosystème : ajouter un produit

Le catalogue est centralisé dans **`src/data/projects.ts`** :

1. Ajouter une entrée (`id`, `name`, `icon`, `category`, `status`, `plannedHost` optionnel).
2. Ajouter ses textes dans `locales/fr/ecosystem.json` **et** `locales/en/ecosystem.json` sous `projects.<id>` (`tagline`, `description`, `features`).
3. Catégorie nouvelle ? Ajouter son libellé dans `common.json` → `categories`.

Statuts disponibles : `concept`, `planned`, `development`, `beta`, `live`.
**`url`** : à renseigner **uniquement** quand une destination publique réelle existe (HTTPS obligatoire, sinon ignoré).
Recherche (insensible à la casse et aux accents, tous les mots requis) et filtres par catégorie fonctionnent sans autre modification.

## Page Contact

- Coordonnées configurables dans `src/config/contact.ts` (`email`, `phone`, `address`, `social`). **Toutes sont vides** :
  aucune adresse n'est affichée, la page indique que les coordonnées arriveront.
- Formulaire accessible : labels, `aria-invalid`/`aria-describedby`, résumé d'erreurs, focus sur le premier champ en erreur,
  messages localisés, champ piège anti-robots, case de consentement.
- **Sans service configuré, rien n'est envoyé** et le message affiché le dit explicitement. Un message de succès n'apparaît
  que si le service répond avec un statut 2xx.
- Pour brancher un service (Formspree, Basin, fonction Netlify…) : définir `VITE_CONTACT_FORM_ENDPOINT` (URL HTTPS) —
  le formulaire envoie alors un `POST` JSON `{ name, email, subject, message, locale }`.
  Adaptez ensuite la directive `connect-src` de la CSP dans `netlify.toml` au domaine exact du service.

## Variables d'environnement

Copiez `.env.example` en `.env.local` (développement) ou saisissez-les dans Netlify (*Site configuration → Environment variables*).

| Variable | Rôle | Défaut |
|---|---|---|
| `VITE_SITE_URL` | URL publique (canonical, hreflang, Open Graph, sitemap) | `https://z-industry.tech` |
| `VITE_CONTACT_FORM_ENDPOINT` | URL HTTPS du service de formulaire | vide (aucun envoi) |

⚠️ Les variables `VITE_*` sont **publiques** (embarquées dans le JavaScript). Ne jamais y mettre de secret.
Les scripts de build lisent l'environnement du processus (Netlify) ; ils ne chargent pas `.env.local`.

## Déploiement : GitHub + Netlify

### 1. GitHub

```bash
git init
git add .
git commit -m "Z-industry v0.1"
git branch -M main
git remote add origin git@github.com:<votre-compte>/z-industry.git
git push -u origin main
```
Pensez à committer `package-lock.json` après le premier `npm install`.

### 2. Netlify

1. *Add new site → Import an existing project* → choisir le dépôt GitHub.
2. Les réglages viennent de `netlify.toml` : commande **`npm run build`**, dossier de publication **`dist`**, Node 22.
3. Ajouter les variables d'environnement si nécessaire (voir ci-dessus), puis déployer.
4. Routage SPA : la règle `/* → /index.html (200)` est dans `netlify.toml`. Les fichiers existants
   (pages pré-générées `dist/fr/…`, `dist/en/…`, `assets/`) gardent la priorité.
5. Les en-têtes de sécurité (CSP, `X-Frame-Options`, `Referrer-Policy`, `Permissions-Policy`…) et le cache long des
   `/assets/*` sont aussi définis dans `netlify.toml`.

### 3. Domaine `z-industry.tech` (non configuré par cette archive)

Dans Netlify : *Domain management → Add a domain* → `z-industry.tech`. Deux options (voir la
[documentation Netlify](https://docs.netlify.com/manage/domains/configure-domains/configure-external-dns/)) :

- **Netlify DNS** (le plus simple) : remplacer les *name servers* chez votre registrar par ceux que Netlify affiche.
- **DNS externe** (chez votre registrar) :
  - domaine racine (`z-industry.tech`) : enregistrement **ALIAS / ANAME / CNAME aplati** vers `apex-loadbalancer.netlify.com`
    si votre fournisseur le permet ; sinon enregistrement **A** vers `75.2.60.5` ;
  - `www` : enregistrement **CNAME** vers `<nom-du-site>.netlify.app`.
  - *Domain management → Production domains → Pending DNS verification* affiche les valeurs exactes pour votre site.
- La propagation DNS peut prendre plusieurs heures (jusqu'à ~24 h).
- **HTTPS** : Netlify fournit un certificat gratuit une fois le DNS vérifié ; contrôlez *Domain management → HTTPS*
  et activez la redirection HTTP → HTTPS. Choisissez un domaine principal (avec ou sans `www`) pour la redirection.
- **Sous-domaines futurs** (`languages.`, `drive.`, `ai.`, `dev.`) : un enregistrement CNAME par produit vers le site
  Netlify (ou l'hébergeur) correspondant. Rien n'est à modifier dans ce dépôt avant que les produits existent ;
  renseignez alors `url` dans `src/data/projects.ts`.

## SEO et limites du rendu côté client

- Fait : `title`, description, canonical, hreflang, Open Graph/Twitter, `lang`, `sitemap.xml` localisé avec alternates,
  `robots.txt`, favicon et image Open Graph temporaires originaux, polices auto-hébergées, pages secondaires en *lazy loading*.
- **Pré-génération du `<head>`** (`scripts/prerender-head.mjs`) : après le build, chaque langue × page reçoit son propre
  `dist/<langue>/<page>/index.html` avec les bonnes métadonnées. Robots, aperçus de liens (réseaux sociaux, messageries)
  et Google lisent donc les bons titres **sans exécuter JavaScript**.
- **Limite honnête** : le contenu du `<body>` reste rendu côté client (React). Les moteurs qui n'exécutent pas JavaScript ne
  voient pas le texte des pages. Amélioration recommandée à moyen terme : **pré-rendu complet** (ex. `vite-react-ssg`,
  Astro, ou migration vers un framework SSR/SSG).
- Les URL inconnues renvoient `index.html` avec un statut **200** (repli SPA) ; la page 404 ajoute `noindex` côté client.
  Pour de vrais statuts 404, il faudrait lister les routes valides dans `netlify.toml` et envoyer le reste vers `404.html` (statut 404).

## Accessibilité

Lien d'évitement, HTML sémantique (`header`, `nav`, `main`, `footer`, un seul `h1` par page), focus visible
(anneau citron, anneau sombre sur fond clair), navigation clavier complète (menu mobile avec `aria-expanded`, fermeture
par Échap), `aria-current` sur la navigation et la langue active, statuts exprimés en texte (pas seulement en couleur),
formulaire avec labels et erreurs liées aux champs, région `aria-live` pour les résultats de recherche et l'état du formulaire,
`prefers-reduced-motion` respecté (animations coupées). Non audité avec axe/Lighthouse (voir plus haut).

## Sécurité

Aucun secret dans le code client, aucun `dangerouslySetInnerHTML`, liens externes en `rel="noopener noreferrer"` et limités
à HTTPS, validation des champs côté client, CSP stricte (`script-src 'self'`), `X-Frame-Options: DENY`.
La validation côté client ne remplace pas celle du futur service de formulaire (validation, anti-spam, limitation de débit côté serveur).

## Ce qui est terminé / ce qui reste à faire

**Terminé (v0.1)** : 6 pages FR/EN, routes localisées, détection et mémorisation de la langue, sélecteur, SEO localisé,
catalogue filtrable piloté par la configuration, formulaire validé et honnête, 404 localisée, accessibilité de base,
configuration Netlify, scripts de sitemap/robots/`<head>`, tests unitaires.

**À faire / à décider (hors périmètre ou non vérifiable ici)** :

1. Exécuter `npm install`, `npm run build`, `npm test` et corriger d'éventuels écarts (voir « état de vérification »).
2. **Mentions légales et politique de confidentialité** : obligatoires en France pour un site professionnel, et nécessaires
   dès que le formulaire collecte des données. Non rédigées ici (ce ne sont pas des textes à inventer).
3. Créer une **adresse e-mail professionnelle** et choisir un **service de formulaire** ; renseigner `contact.ts` / `VITE_CONTACT_FORM_ENDPOINT`.
4. Relire les textes : la section « Origine » est volontairement générique — à remplacer par l'histoire réelle du projet.
5. Remplacer le favicon et l'image Open Graph temporaires par l'identité graphique définitive.
6. Audit d'accessibilité et de performance (axe, Lighthouse) sur le site déployé ; test sur appareils réels.
7. Pré-rendu complet pour le SEO du contenu (voir ci-dessus) ; vrais statuts 404.
8. Fonctionnalités préparées mais non développées : espace utilisateur, tableau de bord, blog/actualités, offres commerciales,
   pages produit détaillées, nouvelles langues.
