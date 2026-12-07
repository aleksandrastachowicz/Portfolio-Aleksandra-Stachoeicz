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

  for (const lang of ['pl', 'en']) {
    const dict = { ...site[lang], home: homeCopy[lang] };
    const path = lang === 'pl' ? '/' : '/en/';
    const altPath = lang === 'pl' ? '/en/' : '/';
    const html = layout({
      lang, dict, path, altPath, contact: site.contact,
      title: site[lang].meta.title, description: site[lang].meta.description,
      body: intro({ frames }) + home({ lang, dict }) + work({ lang, dict, projects }) + clients({ lang, dict }) + graphics({ lang, dict }) + about({ lang, dict }) + brand({ lang, dict }),
    });
    write(lang === 'pl' ? 'index.html' : 'en/index.html', html);
  }
  console.log('built');
} catch (err) {
  console.error(err.message);
  process.exit(1);
}
