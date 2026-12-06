import { t, esc } from '../i18n.mjs';

export function home({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="hero" id="hero" aria-labelledby="hero-title">
  <div class="hero-stage"><div class="hero-3d" data-hero3d aria-hidden="true"></div>
  <h1 class="hero-name" id="hero-title"><span class="hero-line">${T('home.hero.first')}</span><span class="hero-line">${T('home.hero.last')}</span></h1></div>
  <div class="hero-meta">
    <p class="hero-role">${T('home.hero.role')}</p>
    <p class="hero-lead">${T('home.hero.lead')}</p>
    <div class="hero-ctas">
      <a class="pill pill--accent" href="#projects">${T('home.hero.cta_work')}</a>
      <a class="pill" href="#contact">${T('home.hero.cta_contact')}</a>
    </div>
  </div>
</section>`;
}

const PALETTE = [['Rose Red', '#CA005C'], ['Rose', '#F60D78'], ['Fairy Tale', '#FFCADE'], ['White', '#FBFBFB'], ['Silver', '#B8B8B8'], ['Night', '#0F0F0F']];

export function brand({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="brand" id="brand" aria-labelledby="brand-title">
  <div class="section-head">
    <span class="num">${T('home.brand.num')}</span>
    <h2 id="brand-title">${T('home.brand.title')}</h2>
    <p class="kicker">${T('home.brand.kicker')}</p>
  </div>
  <div class="brand-grid">
    <div class="logo-stage" data-logo3d>
      <span class="logo-fallback" role="img" aria-label="${T('home.brand.logo_alt')}"></span>
      <p class="stage-hint">${T('home.brand.drag')}</p>
    </div>
    <div class="brand-side">
      <p class="brand-lead">${T('home.brand.lead')}</p>
      <dl class="pillars">${['strategy', 'identity', 'applications'].map((k) => `<div><dt>${T(`home.brand.pillars.${k}.title`)}</dt><dd>${T(`home.brand.pillars.${k}.body`)}</dd></div>`).join('')}</dl>
      <a class="pill pill--accent" href="${lang === 'pl' ? '/projekty/marka-as/' : '/en/projects/marka-as/'}">${T('home.brand.cta')} →</a>
      <h3 class="label">${T('home.brand.variants')}</h3>
      <div class="variants">
        <span class="variant v-night"></span><span class="variant v-white"></span><span class="variant v-rose"></span>
      </div>
      <h3 class="label">${T('home.brand.palette')}</h3>
      <ul class="swatches">${PALETTE.map(([n, h]) => `<li><span class="sw" style="--c:${h}"></span><span class="sw-name">${n}</span><span class="sw-hex">${h}</span></li>`).join('')}</ul>
      <h3 class="label">${T('home.brand.scale')}</h3>
      <div class="scale">${[16, 32, 64, 128].map((s) => `<span class="scale-item"><span class="logo-mask" style="--s:${s}px"></span><small>${s}px</small></span>`).join('')}</div>
    </div>
  </div>
</section>`;
}
