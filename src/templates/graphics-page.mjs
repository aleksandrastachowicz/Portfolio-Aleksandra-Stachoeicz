import { esc } from '../i18n.mjs';

// Graphics gallery: three chapters (drawing, drawing → AI, collages), each with its own colour zone.
const DRAW = ['rd29', 'd89', 'rd24', 'od48c', 'd98', 'o24c1', 'rd25', 'd104', 'od80cc', 'o41c2', 'rd26', 'd108', 'od38c1', 'rd30', 'd116', 'rd31', 'o51k4', 'd123', 'rd23', 'o41c4', 'd128', 'rd28', 'od75c', 'd130', 'rd22', 'd134', 'rd27', 'd135', 'd138'];
const PAIRS = [['rd25', 'nb25'], ['od106', 'na2'], ['rd29', 'nb29'], ['na1'], ['rd23', 'nb23'], ['od137', 'na5'], ['nb21'], ['od48c', 'na6'], ['rd24', 'nb24'], ['od120', 'na4'], ['rd28', 'nb28'], ['od75c', 'na7'], ['rd26', 'nb26'], ['od38c1', 'na8'], ['rd30', 'nb30'], ['od41c3', 'pa3'], ['rd31', 'nb31'], ['od80cc', 'pa10'], [null, 'na3']];
const AR = { na1: '528/1000', na2: '646/1000', na3: '674/1000', na4: '598/1000', na5: '778/1000', na6: '778/1000', na7: '778/1000', na8: '778/1000', pa3: '778/1000', pa10: '778/1000', nb21: '727/1300', nb23: '727/1300', nb24: '727/1300', nb25: '727/1300', nb26: '727/1300', nb28: '727/1300', nb29: '727/1300', nb30: '727/1300', nb31: '727/1300' };
// in the order she posted them on @st.aleksandra.collage
const COLL = ['k15', 'i16', 'k17', 'k18', 'c62', 'c86', 'i37', 'c57', 'k40', 'i43', 'i45', 'i47', 'i48', 'k49', 'c53', 'k54', 'c65', 'i60', 'i62', 'k63', 'i69', 'i73', 'k76', 'k81', 'k86', 'i89', 'c74', 'i94'];
const T = {
  pl: { title: 'Kolaże, grafiki AI i świrki', lead: 'Rysuję świrki, przerabiam je przez AI i wycinam kolaże. Tu nie ma briefu, jest kolor i zabawa.', ch: ['Rysunek', 'Kolaże', 'Rysunek → AI'], c1: 'Świrki to postaci, które rysuję od lat. Złap którąś i rzuć.', c2: 'Te same postaci przepuszczone przez AI. Najedź na rysunek, a rozpuści się w swoją wersję AI. Na telefonie stuknij.', c3: 'Wycinki ze starych rycin, zdjęć i atlasów, sklejone na nowo.', slider: 'Rysunek albo wersja AI', next: 'Następny projekt' },
  en: { title: 'Collages, AI art and the quirks', lead: 'I draw quirky characters, run them through AI and cut collages. No brief here, just colour and play.', ch: ['Drawing', 'Collages', 'Drawing → AI'], c1: 'The quirks are characters I have been drawing for years. Grab one and throw it.', c2: 'The same characters run through AI. Hover a drawing and it melts into its AI version. On a phone, tap it.', c3: 'Cut-outs from old engravings, photos and atlases, glued back together.', slider: 'Drawing or AI version', next: 'Next project' },
};

export function graphicsPage({ lang, project, next, nextHref }) {
  const t = T[lang];
  const g = (n) => `/assets/img/grafika/${n}`;
  const pos = (i) => { const a = (i * 137.5) % 360; return { x: 4 + ((i * 37) % 80), y: 4 + ((i * 53) % 70), r: Math.round(Math.sin(a) * 12) }; };
  const head = (i, id) => `<header class="gx-head"><h2 class="gx-word" id="${id}" data-slide>${esc(t.ch[i])}</h2></header>`;
  return `
<article class="gx" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  <header class="gx-hero">
    <p class="cs-kicker">${esc(project.client[lang])} · ${esc(project.year)}</p>
    <h1 class="cs-title">${esc(t.title)}</h1>
    <p class="gx-lead">${esc(t.lead)}</p>
    <nav class="gx-chapters" aria-label="${esc(project.client[lang])}">${t.ch.map((c, i) => `<a href="#ch${[1, 3, 2][i]}">${esc(c)}</a>`).join('')}</nav>
    <span class="cs-word" aria-hidden="true">${esc(project.word[lang])}</span>
  </header>

  <section class="gx-zone" data-zone="paper" aria-labelledby="ch1">
    ${head(0, 'ch1')}
    <p class="gx-intro">${esc(t.c1)}</p>
    <div class="gx-desk" data-throw-area>
      ${DRAW.map((n, i) => { const p = pos(i); return `<figure class="gx-paper" data-throw style="left:${p.x}%;top:${p.y}%;--r:${p.r}deg"><img src="${g(n + '.webp')}" alt="" loading="lazy" draggable="false"></figure>`; }).join('')}
    </div>
  </section>

  <section class="gx-zone" data-zone="pink" aria-labelledby="ch3">
    ${head(1, 'ch3')}
    <p class="gx-intro">${esc(t.c3)}</p>
    <div class="gx-track" data-track><div class="gx-collages">
      ${COLL.map((n, i) => `<figure class="gx-cut" data-cut style="--r:${(i % 5) - 2}deg"><img src="${g(n + '.webp')}" alt="" loading="lazy"></figure>`).join('')}
    </div></div>
  </section>

  <section class="gx-zone" data-zone="night" aria-labelledby="ch2">
    ${head(2, 'ch2')}
    <p class="gx-intro">${esc(t.c2)}</p>
    <div class="gx-pairs">
      ${PAIRS.map(([d, a], i) => d === null ? `
      <div class="gx-pair" data-reveal><div class="gx-morph solo" style="aspect-ratio:${AR[a]}"><img class="gx-fallback" src="${g(a + '.webp')}" alt="" loading="lazy"></div></div>` : `
      <div class="gx-pair" data-reveal>
        <div class="gx-morph" data-morph style="aspect-ratio:${AR[a]}">
          <canvas class="gx-depth" data-depth="${g(a + '.webp')}" data-map="${g(a + '.webp')}" data-draw="${g(d + '.webp')}" role="img" aria-label="${esc(t.ch[2])}"></canvas>
          <img class="gx-fallback" src="${g(d + '.webp')}" alt="" loading="lazy">
          <input type="range" min="0" max="100" value="0" aria-label="${esc(t.slider)}">
        </div>
      </div>`).join('')}
    </div>
  </section>

  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(t.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
