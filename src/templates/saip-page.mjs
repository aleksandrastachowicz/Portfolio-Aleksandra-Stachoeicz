import { esc } from '../i18n.mjs';

// SAIP: trademark registration in the Saudi Authority for Intellectual Property portal. Four real screens with design notes as hotspots.
const SCREENS = ['saip-terms', 'saip-mark-info', 'saip-priority', 'saip-confirmation'];
const SPOTS = [
  [[13, 50], [93, 28], [3, 86], [90, 94]],
  [[9, 40], [83, 14], [64, 62], [55, 84]],
  [[49, 37], [49, 73], [10, 45], [67, 94]],
  [[50, 58], [50, 71]],
];

const T = {
  pl: {
    lead: 'Rejestracja znaku towarowego w portalu Saudyjskiego Urzędu Własności Intelektualnej (SAIP). Projektowałam formularz wniosku dla Crafton: od regulaminu, przez dane znaku i prawo pierwszeństwa, po potwierdzenie płatności.',
    meta: [['Klient', 'SAIP, przez Crafton'], ['Rok', '2024'], ['Rola', 'UX designerka'], ['Platforma', 'Portal w przeglądarce']],
    flowL: 'Proces',
    flowT: 'Sześć kroków zamiast jednego długiego formularza',
    flowX: 'Wniosek jest podzielony na sześć kroków widocznych cały czas po lewej stronie. Ukończone kroki dostają znacznik, a bieżący pokazuje swoje podkroki, więc wiadomo, gdzie się jest i ile zostało.',
    steps: ['Dane wnioskodawcy', 'Informacje o znaku', 'Pierwszeństwo', 'Klasyfikacja nicejska', 'Weryfikacja', 'Płatność'],
    tourL: 'Ekrany',
    tourT: 'Przejdź przez wniosek',
    tourX: 'Wybierz ekran i kliknij numery, żeby zobaczyć decyzje projektowe.',
    tabs: ['Regulamin', 'Informacje o znaku', 'Pierwszeństwo', 'Potwierdzenie'],
    notes: [
      ['Spis treści obok tekstu. Długi regulamin można przeglądać po punktach zamiast przewijać.', 'Szukaj, pobierz, drukuj. Do dokumentu prawnego wraca się później, więc musi dać się zabrać.', 'Zgoda to osobne pole z jasną treścią: co akceptujesz i co dzieje się z Twoimi danymi.', 'Dwie wyraźne decyzje, Odrzuć i Akceptuj, zamiast jednego przycisku Dalej.'],
      ['Kroki wniosku zawsze widoczne z boku. Ukończone mają znacznik.', 'Pomoc w wypełnianiu formularza jest zawsze w tym samym miejscu, przy każdym kroku.', 'Licznik znaków przy opisie. Limit widać przed wysłaniem, a nie dopiero w błędzie.', 'Pole na plik od razu mówi, jaki format i rozmiar są akceptowane.'],
      ['Najpierw jedno proste pytanie: tak albo nie. Reszta pól zależy od odpowiedzi.', 'Data i kraj pojawiają się tylko wtedy, gdy ktoś zgłasza prawo pierwszeństwa.', 'Bieżący krok rozwija się w podkroki, więc dłuższy etap też ma swoją mapę.', 'Wstecz i Dalej zawsze w tym samym miejscu na dole formularza.'],
      ['Potwierdzenie zawiera numer wniosku, którego ktoś będzie potrzebował w kontakcie z urzędem.', 'Dwa następne kroki: powrót na stronę główną i faktura do pobrania.'],
    ],
    note: 'Uwaga',
    next: 'Następny projekt',
  },
  en: {
    lead: 'Trademark registration in the portal of the Saudi Authority for Intellectual Property (SAIP). I designed the application form for Crafton: from the terms, through the mark details and the priority claim, to the payment confirmation.',
    meta: [['Client', 'SAIP, via Crafton'], ['Year', '2024'], ['Role', 'UX designer'], ['Platform', 'Web portal']],
    flowL: 'Process',
    flowT: 'Six steps instead of one long form',
    flowX: 'The application is split into six steps that stay visible on the left. Finished steps get a tick and the current one shows its sub-steps, so you always know where you are and how much is left.',
    steps: ['Applicant information', 'Mark information', 'Priority', 'NICE classification', 'Revision', 'Payment'],
    tourL: 'Screens',
    tourT: 'Walk through the application',
    tourX: 'Pick a screen and click the numbers to see the design decisions.',
    tabs: ['Terms', 'Mark information', 'Priority', 'Confirmation'],
    notes: [
      ['A table of contents beside the text. Long terms can be read point by point instead of scrolled.', 'Search, download, print. People come back to a legal document, so it has to travel.', 'Consent is its own field with plain wording: what you accept and what happens to your data.', 'Two clear decisions, Refuse and Accept, instead of a single Next.'],
      ['The steps stay visible at the side. Finished ones get a tick.', 'Help with the form always sits in the same place on every step.', 'A character counter on the description. You see the limit before sending, not in an error.', 'The upload field says up front which format and size are accepted.'],
      ['First one simple question: yes or no. The other fields depend on the answer.', 'Date and country only appear when someone claims priority.', 'The current step opens into sub-steps, so a longer stage has its own map too.', 'Back and Next always in the same place under the form.'],
      ['The confirmation carries the application number people will need when contacting the authority.', 'Two next steps: back to the homepage, or download the invoice.'],
    ],
    note: 'Note',
    next: 'Next project',
  },
};

export function saipPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/work/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const browser = (n, cls = '') => `<span class="sp-br ${cls}"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="${img(n)}" alt="" decoding="async"></span>`;

  const hero = `
  <header class="cs-hero sp-hero">
    <div class="cs-hero-text">
      <p class="cs-kicker">${esc(project.client[lang])} · ${esc(project.year)}</p>
      <h1 class="cs-title">${esc(project.title[lang])}</h1>
    </div>
    <div class="sp-stack" aria-hidden="true">${browser('saip-priority', 's1')}${browser('saip-mark-info', 's2')}${browser('saip-confirmation', 's3')}</div>
    <span class="cs-word" aria-hidden="true">SAIP</span>
  </header>`;

  const intro = `
  <section class="cs-intro">
    <p class="cs-lead" data-reveal>${esc(L.lead)}</p>
    <dl class="cs-meta" data-reveal>${L.meta.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>`;

  const flow = sec(L.flowL, `
    <h3 class="cs-h3" data-reveal>${esc(L.flowT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.flowX)}</p>
    <ol class="sp-steps">${L.steps.map((s, i) => `<li data-reveal style="--d:${i * 70}ms"><span>${i + 1}</span>${esc(s)}</li>`).join('')}</ol>`);

  const tour = sec(L.tourL, `
    <h3 class="cs-h3" data-reveal>${esc(L.tourT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.tourX)}</p>
    <div class="sp-tour" data-sp>
      <div class="sp-tabs" role="tablist">${L.tabs.map((t, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-s="${i}">${esc(t)}</button>`).join('')}</div>
      ${SCREENS.map((n, i) => `<div class="sp-panel" data-p="${i}"${i ? ' hidden' : ''}>
        <div class="sp-frame">${browser(n)}${SPOTS[i].map(([x, y], j) => `<button type="button" class="sp-dot" style="left:${x}%;top:${y}%" data-n="${j}" aria-expanded="${j === 0}" aria-label="${esc(L.note)} ${j + 1}">${j + 1}</button>`).join('')}</div>
        <ol class="sp-notes">${L.notes[i].map((t, j) => `<li data-n="${j}"${j === 0 ? ' class="on"' : ''}><span>${j + 1}</span>${esc(t)}</li>`).join('')}</ol>
      </div>`).join('')}
    </div>`);

  return `
<article class="case saip" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${flow}${tour}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
