import { readFileSync } from 'node:fs';
import { esc } from '../i18n.mjs';

// Zachmurzenie case study. Opens on a loader that flips through the cloud sketches from the symbol
// process and lands on the three logo clouds; the clouds are neon and clickable; research charts are
// rebuilt from the PDF data in the site's own components; campaign photos come from the project PDF.

const CLOUDS = ['agresja', 'zmiennosc', 'apatia'].map((n) => {
  const svg = readFileSync(new URL(`../../site/assets/img/zach/${n}.svg`, import.meta.url), 'utf8');
  return { n, vb: svg.match(/viewBox="([^"]+)"/)[1], d: svg.match(/ d="([^"]+)"/)[1] };
});
const cloudSvg = (c) => { const h = +c.vb.split(' ')[3]; return `<svg viewBox="${c.vb}" overflow="visible" aria-hidden="true"><path class="tube" fill-rule="evenodd" stroke-width="${(h * 0.022).toFixed(1)}" stroke-linejoin="round" d="${c.d}"/></svg>`; };

// AS IS vs TO BE, read off the radar on page 6 of the project PDF (scale 0–10)
const AXES = [['użyteczny', 'useful', 8, 8], ['unikalny', 'unique', 6, 4], ['dyskretny', 'discreet', 4, 8], ['ogólnodostępny', 'widely available', 8, 2], ['autentyczny', 'authentic', 4, 10], ['niestygmatyzujący', 'non-stigmatising', 6, 10]];

// words people associated with each mood in the qualitative survey (page 17)
const WORDS = {
  pl: {
    agresja: ['gniew', 'irytacja', 'napięcie', 'panika', 'strach', 'frustracja', 'furia', 'szał', 'stres', 'natłok myśli', 'chaos', 'impulsywność'],
    zmiennosc: ['niestabilność', 'chwiejność', 'huśtawka', 'karuzela', 'kapryśność', 'niepewność', 'rozterka', 'wahanie', 'ulotność', 'drżenie', 'zawieszenie', 'szarpanina'],
    apatia: ['pustka', 'zobojętnienie', 'letarg', 'zmęczenie', 'odrętwienie', 'niemoc', 'zastój', 'bezruch', 'tęsknota', 'przygnębienie', 'melancholia', 'smutek'],
  },
  en: {
    agresja: ['anger', 'irritation', 'tension', 'panic', 'fear', 'frustration', 'fury', 'frenzy', 'stress', 'racing thoughts', 'chaos', 'impulsiveness'],
    zmiennosc: ['instability', 'wavering', 'seesaw', 'carousel', 'fickleness', 'uncertainty', 'dilemma', 'hesitation', 'fleetingness', 'trembling', 'suspension', 'tugging'],
    apatia: ['emptiness', 'indifference', 'lethargy', 'tiredness', 'numbness', 'helplessness', 'standstill', 'stillness', 'longing', 'gloom', 'melancholy', 'sadness'],
  },
};

const T = {
  pl: {
    cta: 'Wznieś się ponad swoje chmury', click: 'klik', skip: 'Pomiń',
    kicker: 'Projekt Zachmurzenie · 2020/21', title: 'Zachmurzenie', names: { agresja: 'Agresja', zmiennosc: 'Zmienność', apatia: 'Apatia' },
    pick: 'Kliknij chmurę', pickHint: 'Każda chmura to inny nastrój. Słowa wokół niej to skojarzenia z ankiety. Możesz je złapać i rzucić.',
    lead: 'Projekt i kampania, które mają ułatwić pierwszą rozmowę o zaburzeniach nastroju. Zrobiłam badania, symbol, identyfikację, kampanię na Instagramie, sesję zdjęciową, filtry i sitodruk.',
    meta: [['Rok', '2020/21'], ['Rola', 'Research, symbol, identyfikacja, kampania'], ['Obszar', 'Service design, zdrowie psychiczne'], ['Kanały', 'Instagram, film, druk']],
    problem: ['Problem', 'Najtrudniej jest zacząć rozmowę.', 'Zaburzenia afektywne, czyli zaburzenia nastroju, dotyczą nie tylko osób chorujących, ale też ich bliskich. Obie strony często nie wiedzą, jak zacząć o tym mówić, więc nie mówią wcale.'],
    research: 'Research', researchText: 'Zaczęłam od wywiadów pogłębionych i obserwacji. Pytałam o to, co pomaga zacząć rozmowę. Te słowa wracały najczęściej:',
    conclusions: ['zaufanie', 'bezpieczeństwo', 'wsparcie', 'zrozumienie', 'doświadczenie', 'brak oceniania', 'swoboda'],
    throwHint: 'Wnioski też można rzucać.',
    radarTitle: 'Jaki ma być symbol', radarText: 'Porównałam symbole, które już działają (AS IS), z tym, czego potrzebuje ta grupa (TO BE). Nowy znak ma być przede wszystkim autentyczny, niestygmatyzujący i dyskretny, a nie ogólnodostępny i rzucający się w oczy.',
    asis: 'AS IS', tobe: 'TO BE',
    survey: 'Ankieta jakościowa', surveyText: 'Ponad połowa badanych sama doświadczyła zaburzeń nastroju albo ma kogoś takiego w bliskim otoczeniu. Chcą pomóc, ale nie wiedzą jak, a sama rozmowa budzi w nich stres i niepokój.',
    symbol: 'Symbol', eq: ['pogoda', 'obłe kształty', 'chmura'], symbolText: 'Symbol miał być niestygmatyzujący, nienarzucający się i użyteczny. Pogoda to coś, o czym każdy umie rozmawiać, a obłe kształty są łagodne. Tak powstała chmura.',
    process: 'Szkice z procesu. Najedź, żeby je podświetlić.',
    name: 'Nazwa', nameOld: 'Rozchmurz się', nameNew: 'Zachmurzenie', nameText: 'Nazwa odwraca często powtarzane „rozchmurz się”, które nie pomaga i bagatelizuje zaburzenia nastroju.',
    slogan: 'Wznieś się ponad swoje chmury', sloganText: 'Hasło nie mówi, że trzeba pozbyć się chmur. Chodzi o to, żeby je zauważyć i zaakceptować, a rozmowa pomaga spojrzeć na nie z góry.',
    campaign: 'Kampania', campaignText: 'Na profilu @projektzachmurzenie pierwsze osoby opowiadały o swoich doświadczeniach, a posty z merytorycznym wsparciem tłumaczyły, czym są zaburzenia afektywne. Do tego film i sesja zdjęciowa w czerwieni i błękicie.',
    filters: 'Filtry na Instagramie', filtersText: 'Trzy filtry, po jednym na nastrój. Chmura świeci nad głową w kolorze emocji, więc o nastroju można powiedzieć bez słów.',
    print: 'Patterny i sitodruk', printText: 'Z chmur powstały wzory, które sama drukowałam sitodrukiem na koszulkach i plakatach.',
    poster: 'Plakat, nowa odsłona', posterText: 'Wizualizacja z 2026 roku: te same trzy chmury jako neon i szkło.',
    next: 'Następny projekt',
  },
  en: {
    cta: 'Rise above your clouds', click: 'click', skip: 'Skip',
    kicker: 'Projekt Zachmurzenie · 2020/21', title: 'Zachmurzenie', names: { agresja: 'Aggression', zmiennosc: 'Changeability', apatia: 'Apathy' },
    pick: 'Click a cloud', pickHint: 'Each cloud is a different mood. The words around it are associations from the survey. You can grab and throw them.',
    lead: 'A project and campaign that make the first conversation about mood disorders easier. I did the research, the symbol, the identity, the Instagram campaign, the photo shoot, the filters and the screen printing.',
    meta: [['Year', '2020/21'], ['Role', 'Research, symbol, identity, campaign'], ['Field', 'Service design, mental health'], ['Channels', 'Instagram, film, print']],
    problem: ['Problem', 'The hardest part is starting the conversation.', 'Affective disorders, or mood disorders, affect not only the people who have them but also those close to them. Both sides often do not know how to start talking about it, so they do not talk at all.'],
    research: 'Research', researchText: 'I started with in-depth interviews and observation, asking what helps start a conversation. These words came back most often:',
    conclusions: ['trust', 'safety', 'support', 'understanding', 'experience', 'no judgement', 'ease'],
    throwHint: 'You can throw the findings too.',
    radarTitle: 'What the symbol needs to be', radarText: 'I compared symbols that already exist (AS IS) with what this group needs (TO BE). The new sign has to be authentic, non-stigmatising and discreet above all, not widely available and loud.',
    asis: 'AS IS', tobe: 'TO BE',
    survey: 'Qualitative survey', surveyText: 'More than half of the respondents had experienced a mood disorder or had someone close who had. They want to help but do not know how, and the conversation itself makes them stressed and anxious.',
    symbol: 'Symbol', eq: ['weather', 'soft shapes', 'cloud'], symbolText: 'The symbol had to be non-stigmatising, unobtrusive and useful. Weather is something everyone can talk about, and soft rounded shapes feel gentle. That is how the cloud came about.',
    process: 'Sketches from the process. Hover to light them up.',
    name: 'Name', nameOld: 'Rozchmurz się', nameNew: 'Zachmurzenie', nameText: 'The name turns around the common Polish “rozchmurz się” (cheer up, literally “uncloud yourself”), which does not help and belittles mood disorders.',
    slogan: 'Rise above your clouds', sloganText: 'The slogan does not say you have to get rid of your clouds. It is about noticing and accepting them, and talking helps you see them from above.',
    campaign: 'Campaign', campaignText: 'On the @projektzachmurzenie profile the first people shared their experiences, and posts with expert support explained what affective disorders are. Plus a film and a photo shoot in red and blue.',
    filters: 'Instagram filters', filtersText: 'Three filters, one per mood. A cloud glows above your head in the colour of the emotion, so you can share your mood without words.',
    print: 'Patterns and screen printing', printText: 'The clouds became patterns that I screen printed myself on T-shirts and posters.',
    poster: 'Poster, a new take', posterText: 'A 2026 visualisation: the same three clouds as neon and glass.',
    next: 'Next project',
  },
};

export function zachPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/cases/zachmurzenie/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const sketches = Array.from({ length: 48 }, (_, i) => `/assets/img/cases/zachmurzenie/sk/s${String(i).padStart(2, '0')}.png`);

  const loader = `
  <div class="zl" id="zl" data-sketches='${JSON.stringify(sketches)}'>
    <div class="zl-stage"><img class="zl-sketch" alt=""><div class="zl-final">${CLOUDS.map((c) => `<span class="zc neon n-${c.n}">${cloudSvg(c)}</span>`).join('')}</div></div>
    <button type="button" class="zl-cta"><span class="zl-click" aria-hidden="true">${esc(L.click)}</span>${esc(L.cta)} <span aria-hidden="true">↑</span></button>
    <button type="button" class="zl-skip">${esc(L.skip)}</button>
  </div>`;

  const hero = `
  <header class="zh" data-throw-area>
    <div class="zh-text"><p class="cs-kicker">${esc(L.kicker)}</p><h1 class="zh-title">${esc(L.title)}</h1></div>
    <div class="zh-clouds" role="group" aria-label="${esc(L.pick)}">
      ${CLOUDS.map((c, i) => `<button type="button" class="zh-cloud neon n-${c.n}" data-cloud="${c.n}" aria-pressed="${i === 1}">${cloudSvg(c)}<span class="zh-name">${esc(L.names[c.n])}</span></button>`).join('')}
    </div>
    <div class="zh-words" aria-live="polite">${CLOUDS.map((c) => `<div class="zh-set" data-set="${c.n}"${c.n === 'zmiennosc' ? '' : ' hidden'}>${WORDS[lang][c.n].map((w, i) => `<span class="zh-w" data-throw style="--i:${i}">${esc(w)}</span>`).join('')}</div>`).join('')}</div>
    <p class="zh-hint">${esc(L.pickHint)}</p>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const problem = sec(L.problem[0], `<p class="cs-statement" data-reveal>${esc(L.problem[1])}</p><p class="cs-text" data-reveal>${esc(L.problem[2])}</p>`);

  // radar: 6 axes, 0–10, drawn as two polygons that grow in on scroll
  const R = 150, C = 190;
  const pt = (i, v) => { const a = -Math.PI / 2 + (i * 2 * Math.PI) / AXES.length; return [C + Math.cos(a) * R * v / 10, C + Math.sin(a) * R * v / 10]; };
  const poly = (k) => AXES.map((ax, i) => pt(i, ax[k]).map((n) => n.toFixed(1)).join(',')).join(' ');
  const radar = `
  <figure class="zr" data-radar>
    <svg viewBox="0 0 380 380" role="img" aria-label="${esc(L.radarTitle)}">
      ${[2, 4, 6, 8, 10].map((v) => `<polygon class="zr-grid" points="${AXES.map((_, i) => pt(i, v).join(',')).join(' ')}"/>`).join('')}
      ${AXES.map((_, i) => `<line class="zr-axis" x1="${C}" y1="${C}" x2="${pt(i, 10)[0]}" y2="${pt(i, 10)[1]}"/>`).join('')}
      <polygon class="zr-p asis" points="${poly(2)}"/><polygon class="zr-p tobe" points="${poly(3)}"/>
      ${AXES.map((ax, i) => { const [x, y] = pt(i, 12.4); return `<text class="zr-l" x="${x.toFixed(0)}" y="${y.toFixed(0)}" text-anchor="middle" dominant-baseline="middle">${esc(lang === 'pl' ? ax[0] : ax[1])}</text>`; }).join('')}
    </svg>
    <figcaption class="zr-key"><button type="button" class="zr-b asis" aria-pressed="true">${esc(L.asis)}</button><button type="button" class="zr-b tobe" aria-pressed="true">${esc(L.tobe)}</button></figcaption>
  </figure>`;

  const research = sec(L.research, `
    <p class="cs-text" data-reveal>${esc(L.researchText)}</p>
    <div class="zq" data-throw-area>${L.conclusions.map((w, i) => `<span class="zq-w" data-throw style="--i:${i}">${esc(w)}</span>`).join('')}</div>
    <p class="cs-hint">${esc(L.throwHint)}</p>
    <h3 class="cs-h3" data-reveal>${esc(L.radarTitle)}</h3>
    <div class="zr-wrap">${radar}<p class="cs-text" data-reveal>${esc(L.radarText)}</p></div>
    <h3 class="cs-h3" data-reveal>${esc(L.survey)}</h3>
    <p class="cs-text" data-reveal>${esc(L.surveyText)}</p>`, 'cs-wide');

  const symbol = sec(L.symbol, `
    <p class="ze" data-reveal><span>${esc(L.eq[0])}</span><i>+</i><span>${esc(L.eq[1])}</span><i>=</i><b>${esc(L.eq[2])}</b></p>
    <p class="cs-text" data-reveal>${esc(L.symbolText)}</p>
    <div class="zs" aria-label="${esc(L.process)}">${sketches.map((s, i) => `<img src="${s}" alt="" loading="lazy" decoding="async" style="--c:${['#FF1E3C', '#9B3BFF', '#2F6BFF'][i % 3]}">`).join('')}</div>
    <p class="cs-hint">${esc(L.process)}</p>`, 'cs-wide');

  const name = sec(L.name, `
    <p class="zn" data-reveal><s>${esc(L.nameOld)}</s> <span>${esc(L.nameNew)}</span></p>
    <p class="cs-text" data-reveal>${esc(L.nameText)}</p>
    <p class="zsl" data-reveal>„${esc(L.slogan)}”</p>
    <p class="cs-text" data-reveal>${esc(L.sloganText)}</p>`);

  const photos = ['photo-red1', 'photo-red2', 'photo-mix1', 'photo-mix2', 'photo-blue1', 'photo-blue2'];
  const campaign = sec(L.campaign, `
    <p class="cs-text" data-reveal>${esc(L.campaignText)}</p>
    <div class="zp" data-throw-area>${photos.map((p, i) => `<span class="zp-ph p${i + 1}" data-throw><img src="${img(p)}" alt="" loading="lazy" decoding="async" draggable="false"></span>`).join('')}</div>
    <div class="zg"><img src="${img('ig-grid')}" alt="Instagram @projektzachmurzenie" loading="lazy" decoding="async"></div>
    <h3 class="cs-h3" data-reveal>${esc(L.filters)}</h3>
    <p class="cs-text" data-reveal>${esc(L.filtersText)}</p>
    <div class="zf">${['filter-red', 'filter-violet', 'filter-blue'].map((f) => `<span class="zf-ph"><img src="${img(f)}" alt="" loading="lazy" decoding="async"></span>`).join('')}</div>
    <h3 class="cs-h3" data-reveal>${esc(L.print)}</h3>
    <p class="cs-text" data-reveal>${esc(L.printText)}</p>
    <div class="zt">${['screen', 'prints', 'poster-tee', 'two-shirts', 'tee-black', 'shirt'].map((f) => `<img src="${img(f)}" alt="" loading="lazy" decoding="async">`).join('')}</div>
    <h3 class="cs-h3" data-reveal>${esc(L.poster)}</h3>
    <p class="cs-text" data-reveal>${esc(L.posterText)}</p>
    <div class="zpo" data-tilt-group>${['h62', 'h41'].map((f) => `<span class="zpo-p" data-tilt><img src="/assets/img/gen/${f}.webp" alt="" loading="lazy" decoding="async"></span>`).join('')}</div>`, 'cs-wide');

  return `
${loader}
<article class="case zach" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${problem}${research}${symbol}${name}${campaign}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
