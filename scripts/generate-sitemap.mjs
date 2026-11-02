// Génère public/sitemap.xml à partir de src/config/site.json (langues × pages, avec hreflang).
// L'URL publique peut être surchargée avec VITE_SITE_URL (ou SITE_URL) — même règle que prerender-head.mjs.
import { readFileSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(readFileSync(path.join(root, 'src/config/site.json'), 'utf8'));
const baseUrl = (process.env.VITE_SITE_URL || process.env.SITE_URL || site.url).replace(/\/+$/, '');

const localizedUrl = (locale, pagePath) =>
  pagePath ? `${baseUrl}/${locale}/${pagePath}/` : `${baseUrl}/${locale}/`;

const entries = [];
for (const page of site.pages) {
  for (const { code } of site.locales) {
    const alternates = site.locales
      .map(
        (alt) =>
          `    <xhtml:link rel="alternate" hreflang="${alt.code}" href="${localizedUrl(alt.code, page.path)}" />`,
      )
      .concat(
        `    <xhtml:link rel="alternate" hreflang="x-default" href="${localizedUrl(site.fallbackLocale, page.path)}" />`,
      )
      .join('\n');
    entries.push(`  <url>\n    <loc>${localizedUrl(code, page.path)}</loc>\n${alternates}\n  </url>`);
  }
}

const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${entries.join('\n')}
</urlset>
`;

writeFileSync(path.join(root, 'public/sitemap.xml'), xml);

const robots = `User-agent: *
Allow: /

Sitemap: ${baseUrl}/sitemap.xml
`;
writeFileSync(path.join(root, 'public/robots.txt'), robots);

console.log(`sitemap.xml et robots.txt générés (${entries.length} URL, base ${baseUrl})`);
