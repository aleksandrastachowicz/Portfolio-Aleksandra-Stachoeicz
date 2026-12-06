import { t, esc } from '../i18n.mjs';

export function home({ lang, dict }) {
  const T = (k) => esc(t(dict, k, lang));
  return `<section class="hero" id="hero" aria-labelledby="hero-title">
  <h1 class="hero-name" id="hero-title"><span class="hero-line">${T('home.hero.first')}</span><span class="hero-line">${T('home.hero.last')}</span></h1>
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
