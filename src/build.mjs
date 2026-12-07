// Builds static HTML pages into site/ from content/*.json. No dependencies.
import { readFileSync, writeFileSync, mkdirSync } from 'node:fs';
import { dirname, join, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { assertSameKeys } from './i18n.mjs';
import { layout } from './templates/layout.mjs';
import { home, brand, graphics, intro, about } from './templates/home.mjs';
import { work, clients } from './templates/work.mjs';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const contentDir = process.env.CONTENT_DIR ? resolve(process.env.CONTENT_DIR) : join(root, 'content');
const outDir = process.env.OUT_DIR ? resolve(process.env.OUT_DIR) : join(root, 'site');
const load = (name) => JSON.parse(readFileSync(join(contentDir, name), 'utf8'));

function write(rel, html) {
  const file = join(outDir, rel);
  mkdirSync(dirname(file), { recursive: true });
  writeFileSync(file, html);
}

try {
  const site = load('site.json');
  assertSameKeys(site.pl, site.en, 'pl', 'en');
  assertSameKeys(site.en, site.pl, 'en', 'pl');
  const homeCopy = load('home.json');
  const projects = load('projects.json');
  const frames = load('intro-frames.json');
  assertSameKeys(homeCopy.pl, homeCopy.en, 'pl', 'en');
  assertSameKeys(homeCopy.en, homeCopy.pl, 'en', 'pl');

  const variants = [
    { id: 'main', paths: { pl: '/', en: '/en/' }, projects },
    { id: 'selected', paths: { pl: '/wybrane/', en: '/en/selected/' }, projects: projects.filter((p) => !p.siepomaga), noindex: true },
  ];
  for (const v of variants) {
    for (const lang of ['pl', 'en']) {
      const dict = { ...site[lang], home: homeCopy[lang] };
      const path = v.paths[lang];
      const altPath = v.paths[lang === 'pl' ? 'en' : 'pl'];
      const html = layout({
        lang, dict, path, altPath, contact: site.contact, noindex: v.noindex,
        title: site[lang].meta.title, description: site[lang].meta.description,
        body: intro({ frames }) + home({ lang, dict }) + work({ lang, dict, projects: v.projects }) + clients({ lang, dict, variant: v.id }) + graphics({ lang, dict }) + about({ lang, dict, variant: v.id }) + brand({ lang, dict }),
      });
      write(path.slice(1) + 'index.html', html);
    }
  }
  console.log('built');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
