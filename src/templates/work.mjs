import { t, esc } from '../i18n.mjs';

const img = (name, cls) => `<img class="${cls}" src="/assets/img/work/${name}.webp" alt="" loading="lazy" decoding="async">`;

function media(m) {
  const [a, b, c] = m.items;
  const phone = (n, i) => `<span data-throw class="dev phone p${i}">${img(n, 'shot')}</span>`;
  if (m.kind === 'phones') return m.items.map((n, i) => phone(n, i + 1)).join('') + (c ? '' : '');
  if (m.kind === 'desktop') return (c ? `<span data-throw class="dev browser b3"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(c, 'shot')}</span>` : '') + `<span data-throw class="dev browser b1"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(a, 'shot')}</span><span data-throw class="dev browser b2"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span>${img(b, 'shot')}</span>`;
  if (m.kind === 'photos' || m.kind === 'art') return m.items.map((n, i) => `<span data-throw class="dev sticker s${i + 1}">${img(n, 'shot')}</span>`).join('');
  if (m.kind === 'wide') return `<span data-throw class="dev wideshot">${img(a, 'shot')}</span>`;
  if (m.kind === 'brand') return `<span data-throw class="dev card card-night c1"><span class="card-logo"></span></span><span data-throw class="dev card card-rose c2"><span class="card-logo"></span></span><span data-throw class="dev card card-light c3"><span class="card-logo"></span></span>`;
  return `<span data-throw class="dev sticker solo">${img(a, 'shot')}</span>`;
}

export function work({ lang, dict, projects, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const base = (variant === 'selected' ? (lang === 'pl' ? '/wybrane' : '/en/selected') : (lang === 'pl' ? '' : '/en')) + (lang === 'pl' ? '/projekty/' : '/projects/');
  const tiles = projects.map((p, i) => `
    <a class="tile " href="${base}${p.slug}/" style="--bg:${p.bg};--ink:${p.ink};--pw:${p.pastel};--tb:${p.tileBg};--tw:${p.tileWord};--sf:${p.swirlFill}" data-tile>
      <span class="tile-media kind-${p.media.kind}" data-throw-area>
        <span class="tile-word" aria-hidden="true"${p.fit ? ' data-fit' : ''}>${esc(p.word[lang])}</span>
        ${media(p.media)}
        <span class="peek" data-swirl="${p.swirl}" aria-hidden="true"></span>
        <span class="tile-meta" aria-hidden="true"><span>${p.num}</span><span>${esc(p.year)}</span></span>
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

export function clients({ lang, dict, variant }) {
  const T = (k) => esc(t(dict, k, lang));
  const row = (hidden) => `<ul class="logo-row"${hidden ? ' aria-hidden="true"' : ''}>${LOGOS.filter(([f]) => !(variant === 'selected' && f === 'siepomaga')).map(([f, n, sq]) => `<li><img class="${sq ? 'sq' : ''}" src="/assets/img/logos/${f}.png" alt="${hidden ? '' : esc(n)}" loading="lazy"></li>`).join('')}</ul>`;
  return `<section class="clients" aria-labelledby="clients-title">
  <h2 class="label" id="clients-title">${T('home.clients.title')}</h2>
  <div class="marquee">${row(false)}${row(true)}</div>
</section>`;
}
