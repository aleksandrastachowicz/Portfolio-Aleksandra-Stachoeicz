import { esc } from '../i18n.mjs';

// Graphics gallery: three chapters (drawing, drawing → AI, collages), each with its own colour zone.
const DRAW = [89, 93, 96, 97, 98, 100, 103, 108, 117, 118, 124, 125, 129, 130];
const PAIRS = [[137, 18], [140, 3], [138, 1], [135, 13], [126, 9]];
const COLL = [52, 53, 55, 57, 58, 62, 63, 65, 67, 69, 73, 74, 75, 78, 79, 83, 85, 86];
const T = {
  pl: { title: 'Kolaże, grafiki AI i świrki', lead: 'Rysuję świrki, przerabiam je przez AI i wycinam kolaże. Tu nie ma briefu, jest kolor i zabawa.', ch: ['Rysunek', 'Rysunek → AI', 'Kolaże'], c1: 'Świrki to postaci, które rysuję od lat. Złap którąś i rzuć.', c2: 'Te same postaci przepuszczone przez AI. Przesuń suwak, żeby zobaczyć rysunek, i porusz myszką, żeby zajrzeć w głąb.', c3: 'Wycinki ze starych rycin, zdjęć i atlasów, sklejone na nowo.', slider: 'Rysunek albo wersja AI', next: 'Następny projekt' },
  en: { title: 'Collages, AI art and the quirks', lead: 'I draw quirky characters, run them through AI and cut collages. No brief here, just colour and play.', ch: ['Drawing', 'Drawing → AI', 'Collages'], c1: 'The quirks are characters I have been drawing for years. Grab one and throw it.', c2: 'The same characters run through AI. Move the slider to see the drawing, move your mouse to look inside.', c3: 'Cut-outs from old engravings, photos and atlases, glued back together.', slider: 'Drawing or AI version', next: 'Next project' },
};

export function graphicsPage({ lang, project, next, nextHref }) {
  const t = T[lang];
  const g = (n) => `/assets/img/grafika/${n}`;
  const pos = (i) => { const a = (i * 137.5) % 360; return { x: 4 + ((i * 37) % 80), y: 4 + ((i * 53) % 70), r: Math.round(Math.sin(a) * 12) }; };
  const head = (i, id) => `<header class="gx-head"><span class="gx-n">0${i + 1}</span><h2 class="gx-word" id="${id}" data-slide>${esc(t.ch[i])}</h2></header>`;
  return `
<article class="gx" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  <header class="gx-hero">
    <p class="cs-kicker">${esc(project.client[lang])} · ${esc(project.year)}</p>
    <h1 class="cs-title">${esc(t.title)}</h1>
    <p class="gx-lead">${esc(t.lead)}</p>
    <nav class="gx-chapters" aria-label="${esc(project.client[lang])}">${t.ch.map((c, i) => `<a href="#ch${i + 1}">${esc(c)}</a>`).join('')}</nav>
    <span class="cs-word" aria-hidden="true">${esc(project.word[lang])}</span>
  </header>

  <section class="gx-zone" data-zone="paper" aria-labelledby="ch1">
    ${head(0, 'ch1')}
    <p class="gx-intro">${esc(t.c1)}</p>
    <div class="gx-desk" data-throw-area>
      ${DRAW.map((n, i) => { const p = pos(i); return `<figure class="gx-paper" data-throw style="left:${p.x}%;top:${p.y}%;--r:${p.r}deg"><img src="${g('d' + n + '.webp')}" alt="" loading="lazy" draggable="false"></figure>`; }).join('')}
    </div>
  </section>

  <section class="gx-zone" data-zone="night" aria-labelledby="ch2">
    ${head(1, 'ch2')}
    <p class="gx-intro">${esc(t.c2)}</p>
    <div class="gx-pairs">
      ${PAIRS.map(([d, a], i) => `
      <div class="gx-pair${i % 2 ? ' flip' : ''}" data-reveal>
        <div class="gx-morph" data-morph style="--pos:30%">
          <canvas class="gx-depth" data-depth="${g('pa' + a + '.webp')}" data-map="${g('pa' + a + '-depth.png')}" role="img" aria-label="${esc(t.ch[1])}"></canvas>
          <img class="gx-fallback" src="${g('pa' + a + '.webp')}" alt="" loading="lazy">
          <div class="gx-drawing"><img src="${g('pd' + d + '.webp')}" alt="" loading="lazy" draggable="false"></div>
          <input type="range" min="0" max="100" value="30" aria-label="${esc(t.slider)}">
          <span class="gx-handle" aria-hidden="true"></span>
        </div>
      </div>`).join('')}
    </div>
  </section>

  <section class="gx-zone" data-zone="pink" aria-labelledby="ch3">
    ${head(2, 'ch3')}
    <p class="gx-intro">${esc(t.c3)}</p>
    <div class="gx-collages">
      ${COLL.map((n, i) => `<figure class="gx-cut" data-cut style="--r:${(i % 5) - 2}deg"><img src="${g('c' + n + '.webp')}" alt="" loading="lazy"></figure>`).join('')}
    </div>
  </section>

  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(t.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
