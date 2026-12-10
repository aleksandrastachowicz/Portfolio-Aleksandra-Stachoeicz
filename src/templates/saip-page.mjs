import { esc } from '../i18n.mjs';

// SAIP: trademark registration in the Saudi Authority for Intellectual Property portal. Four real screens with design notes as hotspots.
const SCREENS = ['saip-terms', 'saip-mark-info', 'saip-priority', 'saip-confirmation'];
const SPOTS = [
  [[13, 50], [93, 28], [3, 86], [90, 94]],
  [[9, 40], [83, 14], [64, 62], [55, 84]],
  [[49, 37], [49, 73], [10, 45], [67, 94]],
  [[50, 58], [50, 71]],
];

const ROLES = {
  pl: [
    ['Wnioskodawca', 'Składa wniosek w sześciu krokach, po arabsku albo po angielsku, opłaca go, a potem odpowiada ekspertowi, jeśli ten poprosi o poprawki.', [['arabic', 'Dane znaku po arabsku'], ['classif', 'Wybór klas i towarów'], ['payment', 'Płatność kartą lub przez SADAD']]],
    ['Pełnomocnik', 'Składa wniosek w czyimś imieniu. Najpierw zgłasza się jako pełnomocnik jednego z czterech typów, a potem wyszukuje klienta po numerze.', [['agent-represent', 'Zgłoszenie pełnomocnika'], ['agent-client', 'Kto wypełnia wniosek']]],
    ['Admin', 'Widzi wnioski, które nie zostały opłacone albo dokończone, zanim trafią do ekspertów.', [['admin-pending', 'Wniosek czekający na płatność']]],
    ['Ekspert formalny', 'Sprawdza wniosek, nadaje klasyfikację wiedeńską sam albo przez stronę WIPO i decyduje, dokąd wniosek idzie dalej.', [['fe-review', 'Przegląd wniosku'], ['fe-vienna', 'Klasyfikacja wiedeńska'], ['fe-return', 'Zwrot do wnioskodawcy'], ['fe-priority', 'Wysłane do eksperta ds. pierwszeństwa']]],
  ],
  en: [
    ['Applicant', 'Files the application in six steps, in Arabic or English, pays for it and then responds to the examiner if they ask for changes.', [['arabic', 'Mark details in Arabic'], ['classif', 'Choosing classes and goods'], ['payment', 'Paying by card or via SADAD']]],
    ['Agent', 'Files on someone else’s behalf. First applies as one of four agent types, then finds the client by their number.', [['agent-represent', 'Agent application'], ['agent-client', 'Who fills in the application']]],
    ['Admin', 'Sees applications that weren’t paid for or finished before they reach the examiners.', [['admin-pending', 'Application awaiting payment']]],
    ['Formal examiner', 'Reviews the application, assigns the Vienna classification directly or through the WIPO site, and decides where it goes next.', [['fe-review', 'Application review'], ['fe-vienna', 'Vienna classification'], ['fe-return', 'Returned to the applicant'], ['fe-priority', 'Sent to the priority examiner']]],
  ],
};
const FLOW = {
  pl: { nodes: ['Wnioskodawca lub pełnomocnik', 'Opłacony wniosek', 'Ekspert formalny', 'Ekspert ds. pierwszeństwa', 'Badanie merytoryczne', 'Do wnioskodawcy: edycja lub prośba o zmiany'], back: 'Wnioskodawca odpowiada i wniosek wraca do eksperta formalnego. Jeśli nie odpowie, proces ma osobną ścieżkę.', admin: 'Admin widzi wnioski nieopłacone i niedokończone' },
  en: { nodes: ['Applicant or agent', 'Paid application', 'Formal examiner', 'Priority examiner', 'Substantive examination', 'Back to applicant: edit or request changes'], back: 'The applicant responds and the application returns to the formal examiner. If they don’t respond, the process has its own path.', admin: 'Admin sees unpaid and unfinished applications' },
};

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
    rolesL: 'Role',
    rolesT: 'Jeden wniosek, wiele ról',
    rolesX: 'Wniosek nie kończy się na płatności. Zaprojektowałam też to, co dzieje się dalej: kto go przegląda, gdzie trafia i jak wraca do wnioskodawcy. Wybierz rolę.',
    flowT2: 'Dokąd idzie wniosek',
    mapL: 'Skala',
    mapX: 'Cała mapa procesu rejestracji z ekranami wszystkich ról, pokazana z daleka.',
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
    rolesL: 'Roles',
    rolesT: 'One application, many roles',
    rolesX: 'The application doesn’t end at payment. I also designed what happens next: who reviews it, where it goes and how it comes back to the applicant. Pick a role.',
    flowT2: 'Where the application goes',
    mapL: 'Scale',
    mapX: 'The whole registration map with every role’s screens, shown from a distance.',
    next: 'Next project',
  },
};

export function saipPage({ lang, project, next, nextHref }) {
  const L = T[lang];
  const img = (n) => `/assets/img/work/${n}.webp`;
  const sec = (label, inner, cls = '') => `<section class="cs cs-wide ${cls}"><h2 class="cs-label">${esc(label)}</h2><div class="cs-body">${inner}</div></section>`;
  const browser = (n, cls = '', c = false) => `<span class="sp-br ${cls}"><span class="bar" aria-hidden="true"><i></i><i></i><i></i></span><img src="${c ? `/assets/img/cases/saip/${n}.webp` : img(n)}" alt="" loading="lazy" decoding="async"></span>`;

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

  const R = ROLES[lang], F = FLOW[lang];
  const roles = sec(L.rolesL, `
    <h3 class="cs-h3" data-reveal>${esc(L.rolesT)}</h3>
    <p class="cs-text" data-reveal>${esc(L.rolesX)}</p>
    <div class="sr" data-sr>
      <div class="sp-tabs" role="tablist">${R.map(([n], i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-r="${i}">${esc(n)}</button>`).join('')}</div>
      ${R.map(([n, d, shots], i) => `<div class="sr-p" data-rp="${i}"${i ? ' hidden' : ''}>
        <p class="sr-d">${esc(d)}</p>
        <div class="sr-shots">${shots.map(([f, c]) => `<figure>${browser(f, '', true)}<figcaption>${esc(c)}</figcaption></figure>`).join('')}</div>
      </div>`).join('')}
    </div>
    <h3 class="cs-h3 vm-mlh" data-reveal>${esc(L.flowT2)}</h3>
    <div class="sf" data-reveal>
      <div class="sf-row"><span class="sf-n r0">${esc(F.nodes[0])}</span><i></i><span class="sf-n">${esc(F.nodes[1])}</span><i></i><span class="sf-n r3 hub">${esc(F.nodes[2])}</span></div>
      <p class="sf-admin r2">${esc(F.admin)}</p>
      <div class="sf-out">${F.nodes.slice(3).map((n, i) => `<span class="sf-n o${i}">${esc(n)}</span>`).join('')}</div>
      <p class="sf-back">↺ ${esc(F.back)}</p>
    </div>`);
  const map = sec(L.mapL, `<p class="cs-text" data-reveal>${esc(L.mapX)}</p><img class="sm" src="/assets/img/cases/saip/map.webp" alt="" loading="lazy" decoding="async" data-reveal>`);

  return `
<article class="case saip" style="--tb:${project.tileBg};--tw:${project.tileWord}">
  ${hero}${intro}${flow}${tour}${roles}${map}
  <a class="case-next" href="${nextHref}" style="--ntb:${next.tileBg};--ntw:${next.tileWord}">
    <span class="case-next-label">${esc(L.next)}</span>
    <span class="case-next-word"${next.fit ? ' data-fit' : ''}>${esc(next.word[lang])}</span>
  </a>
</article>`;
}
