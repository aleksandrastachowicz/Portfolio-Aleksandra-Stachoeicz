import { esc } from '../i18n.mjs';

// ilmi: the account area of a science-centre app (registration, login, onboarding, guest access), wireframes to UI.
const P = (n) => `/assets/img/cases/ilmi/${n}.webp`;
const PAIRS = [['wf-2_9930', 'login-2_155425'], ['wf-2_9982', 'login-2_156179'], ['wf-2_10061', 'login-2_156564'], ['wf-2_10301', 'login-2_153886']];
const FLOWS = [
  ['login', ['2_155425', '2_156179', '2_156564', '2_155482', '2_155545', '2_153886']],
  ['registration', ['2_164369', '2_171520', '2_172353', '2_172408', '2_171612', '2_171938', '2_173191', '2_173619']],
  ['onboarding', ['2_164216', '2_164411', '2_164946', '2_165223', '2_165612', '2_166271']],
  ['guest', ['2_170649', '2_169238', '2_169826', '2_169965', '2_170452']],
  ['quick', ['2_168604', '2_168654', '2_168714', '2_168773']],
  ['reset', ['2_168219', '2_168800', '2_169118', '2_169176']],
];

const WF = [
  ['book', ['2_116819', '2_117047', '2_117435', '2_117660', '2_118046', '2_118495', '2_119133', '2_119485']],
  ['ticket', ['2_113071', '2_113682', '2_116060', '2_116005']],
  ['explore', ['11_92370', '11_95380', '11_94817', '11_103919', '11_102204']],
];

const T = {
  pl: {
    lead: 'Aplikacja centrum nauki ilmi. Projektowałam w niej część związaną z kontem: rejestrację, logowanie, onboarding, dostęp dla gości i szybkie logowanie, od makiet po gotowy interfejs. Projekt nie został ukończony.',
    meta: [['Klient', 'ilmi'], ['Współpraca', 'Crafton'], ['Rola', 'UX/UI designerka, część projektu'], ['Zakres', 'Konto i pierwsze kroki w aplikacji'], ['Platforma', 'iOS i Android']],
    wfL: 'Od makiety do UI',
    wfT: 'Najpierw szkielet, potem charakter',
    wfX: 'Każdy ekran powstawał najpierw jako szara makieta. Przesuń suwak, żeby porównać makietę z gotowym interfejsem.',
    wfNames: ['Ekran startowy', 'Logowanie', 'Wypełnione pola', 'Strona główna'],
    flowsL: 'Ścieżki',
    flowsT: 'Sześć ścieżek wejścia do aplikacji',
    flowsX: 'Każda ścieżka ma też swoje błędy i stany brzegowe: nieudane logowanie, zablokowane konto, nierozpoznana twarz.',
    flows: { login: 'Logowanie', registration: 'Rejestracja', onboarding: 'Onboarding', guest: 'Gość', quick: 'Szybkie logowanie', reset: 'Reset hasła' },
    accL: 'Dostępność',
    accT: 'Ustawienia dostępności już przy zakładaniu konta',
    accX: 'Pytanie o potrzeby dostępności pada w trakcie rejestracji, a nie gdzieś w ustawieniach. Gość też może zmienić rozmiar tekstu, kontrast, czcionkę dla osób z dysleksją i język, arabski albo angielski.',
    wf2L: 'Dalej w aplikacji',
    wf2T: 'Bilety, kalendarz i odkrywanie',
    wf2X: 'Makiety kolejnych części aplikacji. Zakup biletu ma trzy kroki, a już w pierwszym można zaznaczyć potrzebę wsparcia na miejscu i dodać rodzinę albo znajomych.',
    wf2: { book: 'Zakup biletu', ticket: 'Moje bilety', explore: 'Odkrywanie i kalendarz' },
    mapL: 'Skala',
    mapX: 'Makiety reszty aplikacji: konto, rodzina i znajomi, powiadomienia, bilety, kalendarz, odkrywanie i płatności. Pokazane z daleka.',
    drag: 'Przesuń, żeby porównać makietę z UI',
    next: 'Następny projekt',
  },
  en: {
    lead: 'An app for the ilmi science centre. I designed the account part: registration, login, onboarding, guest access and quick login, from wireframes to finished UI. The project was not completed.',
    meta: [['Client', 'ilmi'], ['In collaboration with', 'Crafton'], ['Role', 'UX/UI designer, part of the project'], ['Scope', 'Account and first steps in the app'], ['Platform', 'iOS and Android']],
    wfL: 'Wireframe to UI',
    wfT: 'Skeleton first, character second',
    wfX: 'Every screen started as a grey wireframe. Drag the slider to compare the wireframe with the finished UI.',
    wfNames: ['Start screen', 'Login', 'Filled fields', 'Home'],
    flowsL: 'Paths',
    flowsT: 'Six ways into the app',
    flowsX: 'Every path also has its errors and edge cases: a failed login, a locked account, a face that isn’t recognised.',
    flows: { login: 'Login', registration: 'Registration', onboarding: 'Onboarding', guest: 'Guest', quick: 'Quick login', reset: 'Password reset' },
    accL: 'Accessibility',
    accT: 'Accessibility settings while creating the account',
    accX: 'The question about accessibility needs comes up during registration, not hidden in settings. Guests can also change text size, contrast, a dyslexia-friendly font and the language, Arabic or English.',
    wf2L: 'Further in the app',
    wf2T: 'Tickets, calendar and explore',
    wf2X: 'Wireframes for the next parts of the app. Buying a ticket takes three steps, and already in the first one you can ask for on-site support and add family or friends.',
    wf2: { book: 'Buying a ticket', ticket: 'My tickets', explore: 'Explore and calendar' },
    mapL: 'Scale',
    mapX: 'Wireframes for the rest of the app: account, family and friends, notifications, tickets, calendar, explore and payments. Shown from a distance.',
    drag: 'Drag to compare the wireframe with the UI',
    next: 'Next project',
  },
};

export function ilmiPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const ph = (n, cls = '') => `<span class="il-ph ${cls}"><img src="${P(n)}" alt="" loading="lazy" decoding="async"></span>`;

  const hero = `
  <header class="cs-hero il-hero">
    <div class="cs-hero-text">
      <p class="cs-kicker">${esc(project.client[lang])} · ${esc(project.year)}</p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <div class="il-fan" aria-hidden="true">${ph('guest-2_170649', 'f1')}${ph('login-2_153886', 'f2')}${ph('login-2_155425', 'f3')}</div>
    <span class="cs-word" aria-hidden="true">ilmi</span>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const wf = sec(L.wfL, `
    <h3 class="cs-h3" data-reveal>${esc(L.wfT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.wfX)}</p>
    <ul class="il-pairs">${PAIRS.map(([a, b], i) => `<li data-reveal>
      <div class="il-cmp" style="--x:50%">
        <img src="${P(b)}" alt="" loading="lazy" decoding="async">
        <img class="il-wf" src="${P(a)}" alt="" loading="lazy" decoding="async">
        <span class="il-line" aria-hidden="true"></span>
        <input type="range" min="0" max="100" value="50" aria-label="${esc(L.drag)}: ${esc(L.wfNames[i])}">
      </div>
      <p>${esc(L.wfNames[i])}</p></li>`).join('')}</ul>`);

  const flows = sec(L.flowsL, `
    <h3 class="cs-h3" data-reveal>${esc(L.flowsT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.flowsX)}</p>
    <div class="il-flows" data-il>
      <div class="sp-tabs" role="tablist">${FLOWS.map(([k], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-f="${k}">${esc(L.flows[k])}</button>`).join('')}</div>
      ${FLOWS.map(([k, ids], i) => `<div class="il-strip" data-fp="${k}"${i ? ' hidden' : ''}>${ids.map((id, j) => `<figure style="--d:${j * 60}ms">${ph(`${k}-${id}`)}<figcaption>${String(j + 1).padStart(2, '0')}</figcaption></figure>`).join('')}</div>`).join('')}
    </div>`);

  const wf2 = sec(L.wf2L, `
    <h3 class="cs-h3" data-reveal>${esc(L.wf2T)}</h3>
    <p class="cs-text" data-reveal>${esc(L.wf2X)}</p>
    <div class="il-flows" data-il>
      <div class="sp-tabs" role="tablist">${WF.map(([k], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-f="${k}">${esc(L.wf2[k])}</button>`).join('')}</div>
      ${WF.map(([k, ids], i) => `<div class="il-strip" data-fp="${k}"${i ? ' hidden' : ''}>${ids.map((id, j) => `<figure style="--d:${j * 60}ms">${ph(`${k}-${id}`, 'wf')}<figcaption>${String(j + 1).padStart(2, '0')}</figcaption></figure>`).join('')}</div>`).join('')}
    </div>`);

  const acc = sec(L.accL, `
    <h3 class="cs-h3" data-reveal>${esc(L.accT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.accX)}</p>
    <div class="il-acc">${['registration-2_172353', 'registration-2_172408', 'guest-2_169965', 'guest-2_170452'].map((n, i) => `<div data-reveal style="--r:${[-3, 2, -1.5, 3][i]}deg">${ph(n)}</div>`).join('')}</div>`);

  const map = sec(L.mapL, `<p class="cs-text" data-reveal>${esc(L.mapX)}</p>
    <div class="il-maps"><img src="${P('map-account')}" alt="" loading="lazy" decoding="async" data-reveal><img src="${P('map-tickets')}" alt="" loading="lazy" decoding="async" data-reveal></div>`);

  return `
<article class="case ilmi" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${wf}${flows}${acc}${wf2}${map}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
