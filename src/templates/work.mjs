import { t, esc } from '../i18n.mjs';

const img = (name, cls) => `<img class="${cls}" src="/assets/img/work/${name}.webp" alt="" loading="lazy" decoding="async">`;

function media(m) {
  const [a, b] = m.items;
  if (m.kind === 'phones') return `<span class="dev phone m1">${img(a, 'shot')}</span><span class="dev phone m2">${img(b, 'shot')}</span>`;
  if (m.kind === 'desktop') return `<span class="dev browser m1"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(a, 'shot')}</span><span class="dev browser small m2"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(b, 'shot')}</span>`;
  if (m.kind === 'photos') return `<span class="dev photo m1">${img(a, 'shot')}</span><span class="dev photo m2">${img(b, 'shot')}</span>`;
  if (m.kind === 'art') return m.items.map((n, i) => `<span class="dev art a${i + 1}">${img(n, 'shot')}</span>`).join('');
  if (m.kind === 'brand') return `<span class="dev card card-night m1"><span class="card-logo"></span></span><span class="dev card card-rose m2"><span class="card-logo"></span></span>`;
  return `<span class="dev single m1">${img(a, 'shot')}</span>`;
}

export function work({ lang, dict, projects }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = lang === 'pl' ? '/projekty/' : '/en/projects/';
  const tiles = projects.map((p) => `
    <a class="tile" href="${base}${p.slug}/" style="--c:${p.color}" data-tile>
      <span class="tile-media">
        <span class="tile-word" aria-hidden="true">${esc(p.word[lang])}</span>
        ${media(p.media)}
        <span class="tile-meta" aria-hidden="true"><span>(${p.num})</span><span>${esc(p.year)}</span></span>
        <span class="tile-cta" aria-hidden="true">${T('home.work.cta')} →</span>
      </span>
      <span class="tile-caption">
        <span class="tile-title"><strong>${esc(p.client[lang])}</strong> · ${esc(p.title[lang])}</span>
        <span class="tile-tags">${p.tags[lang].map(esc).join(' · ')}</span>
      </span>
    </a>`).join('');
  return `<section class="work" id="projects" aria-labelledby="work-title">
  <div class="section-head">
    <h2 id="work-title">${T('home.work.title')}</h2>
    <p class="kicker">${T('home.work.kicker')}</p>
  </div>
  <div class="tiles">${tiles}
  </div>
</section>`;
}

const LOGOS = [['crafton', 'Crafton'], ['saip', 'Saudi Authority for Intellectual Property'], ['siepomaga', 'Siepomaga'], ['bsh', 'BSH'], ['swps', 'Uniwersytet SWPS', 'sq'], ['akademia', 'Akademia Lidera Przyszłości', 'sq'], ['your-way', 'Your Way'], ['gmaro', 'GMARO Magazine'], ['kids-code-fun', 'Kids Code Fun', 'sq']];

export function clients({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  const row = (hidden) => `<ul class="logo-row"${hidden ? ' aria-hidden="true"' : ''}>${LOGOS.map(([f, n, sq]) => `<li><img class="${sq ? 'sq' : ''}" src="/assets/img/logos/${f}.png" alt="${hidden ? '' : esc(n)}" loading="lazy"></li>`).join('')}</ul>`;
  return `<section class="clients" aria-labelledby="clients-title">
  <h2 class="label" id="clients-title">${T('home.clients.title')}</h2>
  <div class="marquee">${row(false)}${row(true)}</div>
</section>`;
}
