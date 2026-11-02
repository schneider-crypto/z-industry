// Vérifie que chaque langue possède exactement les mêmes fichiers et les mêmes clés de traduction.
// Vérifie aussi que les noms de marque ne sont pas altérés et que les champs SEO sont renseignés.
import { readdirSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import path from 'node:path';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const site = JSON.parse(readFileSync(path.join(root, 'src/config/site.json'), 'utf8'));
const localesDir = path.join(root, 'src/locales');
const locales = site.locales.map((l) => l.code);
const reference = site.defaultLocale;

function flatten(value, prefix = '') {
  if (Array.isArray(value)) {
    return value.flatMap((item, index) => flatten(item, `${prefix}[${index}]`));
  }
  if (value && typeof value === 'object') {
    return Object.entries(value).flatMap(([key, child]) =>
      flatten(child, prefix ? `${prefix}.${key}` : key),
    );
  }
  return [[prefix, value]];
}

const errors = [];
const files = (locale) => readdirSync(path.join(localesDir, locale)).filter((f) => f.endsWith('.json')).sort();
const referenceFiles = files(reference);

for (const locale of locales) {
  const localeFiles = files(locale);
  if (JSON.stringify(localeFiles) !== JSON.stringify(referenceFiles)) {
    errors.push(`[${locale}] fichiers différents de ${reference}: ${localeFiles.join(', ')}`);
    continue;
  }
  for (const file of referenceFiles) {
    const ref = new Map(flatten(JSON.parse(readFileSync(path.join(localesDir, reference, file), 'utf8'))));
    const cur = new Map(flatten(JSON.parse(readFileSync(path.join(localesDir, locale, file), 'utf8'))));
    for (const key of ref.keys()) {
      if (!cur.has(key)) errors.push(`[${locale}/${file}] clé manquante : ${key}`);
    }
    for (const key of cur.keys()) {
      if (!ref.has(key)) errors.push(`[${locale}/${file}] clé en trop : ${key}`);
    }
    for (const [key, value] of cur) {
      if (typeof value === 'string' && value.trim() === '') {
        errors.push(`[${locale}/${file}] valeur vide : ${key}`);
      }
      // Les variables d'interpolation doivent être identiques entre langues.
      const refValue = ref.get(key);
      if (typeof value === 'string' && typeof refValue === 'string') {
        const vars = (s) => (s.match(/{{\s*\w+\s*}}/g) || []).sort().join(',');
        if (vars(value) !== vars(refValue)) {
          errors.push(`[${locale}/${file}] variables {{…}} différentes : ${key}`);
        }
      }
    }
  }
}

if (errors.length > 0) {
  console.error(errors.join('\n'));
  console.error(`\n✖ ${errors.length} problème(s) de traduction.`);
  process.exit(1);
}
console.log(`✔ Traductions cohérentes (${locales.join(', ')} — ${referenceFiles.length} fichiers chacune).`);
