import { esc } from '../i18n.mjs';

// One case study page: colour-world hero, facts, context, a clickable prototype narrated by a świrek, decisions, next project.
export function casePage({ lang, project, c, next, nextHref }) {
  const L = c[lang];
  const img = (n) => `/assets/img/cases/${c.slug}/${n}.webp`;
  const flows = L.flows.map((f, fi) => `
      <div class="flow" data-flow="${fi}"${fi ? ' hidden' : ''}>
        <ol class="flow-steps">${f.steps.map(([n, title], si) => `
          <li><button type="button" class="flow-step" data-step="${si}" aria-pressed="${si === 0}"><span class="n">${String(si + 1).padStart(2, '0')}</span>${esc(title)}</button></li>`).join('')}
        </ol>
        <script type="application/json" class="flow-data">${JSON.stringify(f.steps.map(([n, title, note]) => ({ src: img(n), title, note }))).replace(/</g, '\\u003c')}</script>
      </div>`).join('');
  return `
<article class="case" style="--bg:${project.bg};--ink:${project.ink};--pw:${project.pastel};--sf:${project.swirlFill}">
  <header class="case-hero">
    <p class="case-kicker">${esc(project.client[lang])} · ${esc(project.year)}</p>
    <h1 class="case-title">${esc(project.title[lang])}</h1>
    <span class="case-word" aria-hidden="true">${esc(project.word[lang])}</span>
    <div class="case-hero-media" aria-hidden="true">
      ${L.flows[0].steps.slice(0, 3).map(([n], i) => `<span class="dev phone p${i + 1}"><img class="shot" src="${img(n)}" alt="" decoding="async"></span>`).join('')}
    </div>
  </header>

  <section class="case-intro">
    <p class="case-lead">${esc(L.lead)}</p>
    <dl class="case-facts">${L.facts.map(([k, v]) => `<div><dt>${esc(k)}</dt><dd>${esc(v)}</dd></div>`).join('')}</dl>
  </section>

  <section class="case-cols">
    <div><h2>${esc(L.context_title)}</h2><p>${esc(L.context)}</p></div>
    <div><h2>${esc(L.goal_title)}</h2><ul class="case-goals">${L.goals.map((g) => `<li>${esc(g)}</li>`).join('')}</ul></div>
  </section>

  <section class="proto" aria-labelledby="proto-title" data-proto>
    <div class="proto-head">
      <h2 id="proto-title">${esc(L.flows_title)}</h2>
      <p>${esc(L.flows_hint)}</p>
      ${L.flows.length > 1 ? `<div class="proto-tabs" role="tablist">${L.flows.map((f, i) => `<button type="button" role="tab" aria-selected="${i === 0}" data-tab="${i}">${esc(f.name)}</button>`).join('')}</div>` : ''}
    </div>
    <div class="proto-stage">
      ${flows}
      <button type="button" class="proto-phone" aria-label="${lang === 'pl' ? 'Następny ekran' : 'Next screen'}">
        <img class="proto-screen" src="${img(L.flows[0].steps[0][0])}" alt="${esc(L.flows[0].steps[0][1])}">
        <span class="tap" aria-hidden="true"></span>
      </button>
      <div class="proto-guide">
        <span class="peek-static" data-swirl="${project.swirl}" aria-hidden="true"></span>
        <p class="bubble" aria-live="polite">${esc(L.flows[0].steps[0][2])}</p>
      </div>
    </div>
  </section>

  <section class="case-decisions">
    <h2>${esc(L.decisions_title)}</h2>
    <ol>${L.decisions.map(([h, p], i) => `<li><span class="n">${String(i + 1).padStart(2, '0')}</span><h3>${esc(h)}</h3><p>${esc(p)}</p></li>`).join('')}</ol>
  </section>

  <a class="case-next" href="${nextHref}" style="--npw:${next.pastel}">
    <span class="case-next-label">${esc(L.next)}</span>
    <span class="case-next-word">${esc(next.word[lang])}</span>
  </a>
</article>`;
}
