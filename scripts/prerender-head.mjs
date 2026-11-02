// Post-build : génère une copie de dist/index.html pour chaque langue × page
// (dist/fr/index.html, dist/fr/about/index.html, …) avec un <head> SEO complet et localisé :
// title, description, canonical, hreflang, Open Graph et attribut <html lang>.
//
// ⚠️ Ce n'est PAS un rendu côté serveur : le <body> reste rendu côté client par React.
// Cela permet toutefois aux robots, aux aperçus de liens (réseaux sociaux, messageries) et
// à Google de lire les bonnes métadonnées sans exécuter JavaScript.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');
const site = JSON.parse(readFileSync(path.join(root, 'src/config/site.json'), 'utf8'));
const baseUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || site.url).replace(/\/+$/, '');

const template = readFileSync(path.join(dist, 'index.html'), 'utf8');
const START = '<!-- seo:start -->';
const END = '<!-- seo:end -->';
if (!template.includes(START) || !template.includes(END)) {
  throw new Error('Marqueurs <!-- seo:start --> / <!-- seo:end --> introuvables dans dist/index.html');
}

const escapeHtml = (value) =>
  String(value).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

const url = (locale, pagePath) => (pagePath ? `${baseUrl}/${locale}/${pagePath}/` : `${baseUrl}/${locale}/`);

const readSeo = (locale, page) => {
  const file = path.join(root, 'src/locales', locale, `${page}.json`);
  const { seo } = JSON.parse(readFileSync(file, 'utf8'));
  if (!seo?.title || !seo?.description) throw new Error(`SEO manquant : ${locale}/${page}.json`);
  return seo;
};

let count = 0;
for (const page of site.pages) {
  for (const locale of site.locales) {
    const seo = readSeo(locale.code, page.key);
    const canonical = url(locale.code, page.path);
    const alternates = [
      ...site.locales.map((alt) => [alt.code, url(alt.code, page.path)]),
      ['x-default', url(site.fallbackLocale, page.path)],
    ]
      .map(([hreflang, href]) => `    <link rel="alternate" hreflang="${hreflang}" href="${href}" />`)
      .join('\n');
    const ogAlternates = site.locales
      .filter((alt) => alt.code !== locale.code)
      .map((alt) => `    <meta property="og:locale:alternate" content="${alt.ogLocale}" />`)
      .join('\n');

    const head = `${START}
    <title>${escapeHtml(seo.title)}</title>
    <meta name="description" content="${escapeHtml(seo.description)}" />
    <link rel="canonical" href="${canonical}" />
${alternates}
    <meta property="og:type" content="website" />
    <meta property="og:site_name" content="${escapeHtml(site.name)}" />
    <meta property="og:title" content="${escapeHtml(seo.title)}" />
    <meta property="og:description" content="${escapeHtml(seo.description)}" />
    <meta property="og:url" content="${canonical}" />
    <meta property="og:image" content="${baseUrl}/og-image.png" />
    <meta property="og:locale" content="${locale.ogLocale}" />
${ogAlternates}
    <meta name="twitter:card" content="summary_large_image" />
    ${END}`;

    const html = template
      .replace(/<html lang="[^"]*"/, `<html lang="${locale.code}"`)
      .replace(new RegExp(`${START}[\\s\\S]*?${END}`), () => head);

    const outDir = page.path ? path.join(dist, locale.code, page.path) : path.join(dist, locale.code);
    mkdirSync(outDir, { recursive: true });
    writeFileSync(path.join(outDir, 'index.html'), html);
    count += 1;
  }
}

for (const asset of ['sitemap.xml', 'robots.txt', 'og-image.png', 'favicon.svg']) {
  if (!existsSync(path.join(dist, asset))) console.warn(`⚠ ${asset} absent de dist/`);
}
console.log(`✔ ${count} pages avec <head> SEO localisé générées dans dist/`);
