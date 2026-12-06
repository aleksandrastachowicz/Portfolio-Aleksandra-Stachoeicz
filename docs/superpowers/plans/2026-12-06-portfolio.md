# Portfolio Aleksandry Stachowicz: plan wdrożenia

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Dwujęzyczne (PL/EN) portfolio w marce AS: strona główna, 5 case studies, sekcja grafiki, hostowane na Cloudflare Pages z GitHuba.

**Architecture:** Treść w plikach JSON (`content/`), mały generator w Node bez zależności (`src/build.mjs`) składa z szablonów gotowe pliki HTML do `site/`. Folder `site/` jest commitowany i serwowany przez Cloudflare Pages bez kroku budowania (build command: pusty, output: `site`). Ruch w czystym JS (IntersectionObserver + CSS), bez bibliotek z CDN.

**Tech Stack:** HTML, CSS (custom properties), vanilla JS, Node 22 (tylko generator, bez npm install), testy: pytest + Playwright (Python) na lokalnym `python3 -m http.server`.

**Spec:** `docs/superpowers/specs/2026-12-06-portfolio-design.md`

## Global Constraints

- Kolory marki: Rose Red `#CA005C`, Rose `#F60D78`, Fairy Tale `#FFCADE`, White `#FBFBFB`, Silver `#B8B8B8`, Night `#0F0F0F`; pastele tylko w grafikach/tłach case studies: `#D6E9FF`, `#A0CCFF`, `#E8FFAA`, `#C5ED5E`, `#E8D4FE`, `#BFA9FB`. Żadnego pomarańczu.
- Font: Inter (self-hosted woff2 w `site/assets/fonts/`, nie Google Fonts CDN).
- Logo: wektor „Logo AS” z Figmy `2RwRaRPKeAVmmxVdgmoRmi` (node `160:110` białe, `160:116` czarne, `160:122` różowe).
- Teksty w 1. osobie („ja”), bez „we/our”.
- Siepomaga: tylko funkcje z produkcji, ekrany przerysowane; weryfikacja tożsamości opisana jako przeprojektowanie w 2026, nie stworzenie. SAIP i ilmi: wolno oryginalne ekrany z Figmy.
- Adresy: PL pod `/`, EN pod `/en/`. Slugi case studies identyczne w obu językach (`/projekty/<slug>/` i `/en/projects/<slug>/`).
- Ruch respektuje `prefers-reduced-motion: reduce` (brak animacji, treść widoczna od razu).
- Odstępstwo od spec świadome: generator lokalny zamiast ręcznego HTML, bo 2 języki × 6+ stron; Cloudflare nadal nie buduje niczego.

## Review Focus

1. **Brak tłumaczenia:** klucz obecny w `pl` a brakujący w `en` (lub odwrotnie) ma przerwać budowanie z nazwą klucza, nigdy nie wypisać „undefined” na stronie.
2. **Przełącznik języka na podstronie:** z `/projekty/pcw/` prowadzi do `/en/projects/pcw/`, nie na stronę główną EN.
3. **Telefon 375 px:** brak poziomego przewijania na żadnej stronie.
4. **Placeholdery przed publikacją:** brak e-maila/CV/zdjęcia nie może trafić na stronę jako fałszywe dane; generator oznacza je `TODO` i test publikacyjny je wykrywa.
5. **Obrazy bez opisu:** każdy `<img>` ma niepusty `alt` (albo `alt=""` + `aria-hidden` dla dekoracji).

---

### Task 1: Generator, layout i tokeny marki

**Files:**
- Create: `src/build.mjs`, `src/i18n.mjs`, `src/templates/layout.mjs`, `content/site.json`, `site/assets/css/tokens.css`, `site/assets/css/base.css`, `site/assets/fonts/` (Inter), `tests/conftest.py`, `tests/test_build.py`, `README.md`

**Interfaces:**
- Produces: `t(dict, key: string) -> string` (rzuca `Error("Missing translation: <lang>.<key>")`); `layout({lang, title, description, path, altPath, body}) -> string`; CLI `node src/build.mjs` zapisuje `site/**/index.html`; `content/site.json` = `{ "pl": {...}, "en": {...} }` z kluczami nawigacji i stopki.
- Fixture `site_url` w `tests/conftest.py` (serwer `http.server` na `site/`, port losowy).

- [ ] **Step 1: Testy:** `test_home_pl_lang` (`/` → `<html lang="pl">`), `test_home_en_lang` (`/en/` → `lang="en"`), `test_missing_key_fails` (uruchom build z content bez klucza `en.nav.contact` → kod wyjścia ≠ 0, stderr zawiera `Missing translation: en.nav.contact`), `test_lang_switch_href` (link przełącznika na `/` ma `href="/en/"`).
- [ ] **Step 2:** `pytest tests/test_build.py -v` → FAIL.
- [ ] **Step 3:** Implementacja: tokeny kolorów i skala typografii w `tokens.css`; reset + typografia w `base.css`; layout z `<nav>` (logo, Projekty, Grafika, O mnie, Kontakt, przełącznik PL/EN) i stopką z kontaktem.
- [ ] **Step 4:** `node src/build.mjs && pytest tests/test_build.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: generator, layout i tokeny marki AS`.

### Task 2: Strona główna

**Files:**
- Create: `src/templates/home.mjs`, `content/home.json`, `content/projects.json`, `site/assets/css/home.css`, `site/assets/img/logo-as-*.svg`, `tests/test_home.py`

**Interfaces:**
- Consumes: `layout`, `t`.
- Produces: `content/projects.json` = lista `{slug, group: "featured"|"earlier", order, client, title{pl,en}, summary{pl,en}, cover, draft?: bool}`; `home(lang) -> string`.

- [ ] **Step 1: Testy:** `test_sections_order` (sekcje `#hero, #projects, #graphics, #earlier, #process, #about, #contact` w tej kolejności; `#about` zawiera link „Pobierz CV” do `/cv/` z PL/EN plikiem, na razie `TODO`), `test_featured_order` (karty: `pcw, weryfikacje, pelnomocnictwa, saip, ilmi`), `test_earlier` (`get-it-done, zachmurzenie`), `test_hero_ctas` (2 przyciski: do `#projects` i do `#contact`), `test_cards_link_to_case_study` (każda karta featured → `/projekty/<slug>/`, EN → `/en/projects/<slug>/`).
- [ ] **Step 2:** `pytest tests/test_home.py -v` → FAIL.
- [ ] **Step 3:** Implementacja sekcji wg spec §5; logo wyeksportowane z Figmy (`get_screenshot`/`download_assets` na node’ach z Global Constraints) jako SVG; teksty PL i EN w `content/home.json`.
- [ ] **Step 4:** build + `pytest tests/test_home.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: strona główna PL/EN`.

### Task 3: Szablon case study + SAIP i ilmi

**Files:**
- Create: `src/templates/case-study.mjs`, `content/cases/saip.json`, `content/cases/ilmi.json`, `site/assets/css/case-study.css`, `site/assets/img/saip/*`, `site/assets/img/ilmi/*`, `tests/test_case_study.py`

**Interfaces:**
- Consumes: `layout`, `t`, `projects.json`.
- Produces: `content/cases/<slug>.json` = `{slug, meta{role, team, year, platform}, sections: [{id: "context"|"problem"|"role"|"decisions"|"shipped"|"outcome", title{pl,en}, body{pl,en}, images?: [{src, alt{pl,en}}]}]}`; `caseStudy(lang, slug) -> string` z linkiem „następny projekt” wg `order`.

- [ ] **Step 1: Testy:** `test_section_ids_order` (kolejność jak w spec §5), `test_next_project` (`saip` → `ilmi`, ostatni → pierwszy), `test_lang_switch_on_case` (`/projekty/saip/` → `/en/projects/saip/`), `test_images_have_alt` (każdy `img` w `main` ma `alt` niepusty).
- [ ] **Step 2:** `pytest tests/test_case_study.py -v` → FAIL.
- [ ] **Step 3:** Implementacja szablonu; treść SAIP (Saudi Authority for Intellectual Property; wniosek + badanie formalne, unieważnienie wg orzeczenia sądu, statusy i powiadomienia, IP Search) i ilmi (logowanie, rejestracja, onboarding v2, reset hasła, gość, szybkie logowanie; projekt niedokończony, zakres Aleksandry) z ekranami eksportowanymi z Figm `xxMtorPKpvAd0PNHH2bGu8` i `39ylCa8D76L6dWgibt7nsQ` (WebP, max 1600 px szerokości przez `sharp`).
- [ ] **Step 4:** build + `pytest tests/test_case_study.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: case studies SAIP i ilmi`.

### Task 4: Trzy case studies Siepomaga (wersja z informacji publicznych)

**Files:**
- Create: `content/cases/pcw.json`, `content/cases/weryfikacje.json`, `content/cases/pelnomocnictwa.json`, `site/assets/img/siepomaga/*.svg`, `tests/test_siepomaga.py`

**Interfaces:**
- Consumes: szablon z Task 3.
- Produces: pole `draft: true` w `projects.json` dla każdego z trzech, dopóki Aleksandra nie dośle opisu; generator renderuje draft, ale dodaje `<meta name="robots" content="noindex">` i baner „wersja robocza” widoczny tylko gdy `?preview` w URL.

- [ ] **Step 1: Testy:** `test_identity_wording` (strona `weryfikacje` nie zawiera fraz „stworzyłam weryfikację” / „created identity verification”; zawiera „przeprojektowa” / „redesign”), `test_draft_noindex` (draft → meta robots noindex), `test_no_figma_screens` (obrazy w `siepomaga/` to tylko pliki `.svg` z repo).
- [ ] **Step 2:** `pytest tests/test_siepomaga.py -v` → FAIL.
- [ ] **Step 3:** Treść wyłącznie z publicznej pomocy Siepomaga (PCW zastąpił CWS, wniosek z przychodem/wydatkami, rozliczanie do 5000 zł/mies., faktury/paragony/e-paragony; weryfikacja numeru konta po tożsamości, przelew 0,01 zł; pełnomocnictwo: „przed” = skan papieru). Ekrany jako uproszczone schematy SVG w kolorach marki.
- [ ] **Step 4:** build + `pytest tests/test_siepomaga.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: case studies Siepomaga (draft)`.

### Task 5: Grafika i wcześniejsze projekty

**Files:**
- Create: `content/cases/marka-as.json`, `content/cases/get-it-done.json`, `content/cases/zachmurzenie.json`, `content/graphics.json`, `site/assets/img/graphics/*`, `tests/test_graphics.py`

**Interfaces:**
- Consumes: szablon z Task 3, sekcja `#graphics` i `#earlier` z Task 2.
- Produces: `graphics.json` = lista `{src, alt{pl,en}, series}`.

- [ ] **Step 1: Testy:** `test_brand_case_exists` (`/projekty/marka-as/` zwraca 200 i pokazuje 6 kolorów głównych z hexami), `test_graphics_grid` (≥ 6 obrazów w `#graphics`, każdy z `alt`), `test_earlier_short` (case studies `get-it-done` i `zachmurzenie` mają ≤ 4 sekcje).
- [ ] **Step 2:** `pytest tests/test_graphics.py -v` → FAIL.
- [ ] **Step 3:** Eksport z Figmy `2RwRaRPKeAVmmxVdgmoRmi` (strony „Brand AS” i „Content”); Get **IT Done: rola z Niką Hase podana uczciwie.
- [ ] **Step 4:** build + `pytest tests/test_graphics.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: grafika, marka AS, wcześniejsze projekty`.

### Task 6: Ruch

**Files:**
- Create: `site/assets/js/motion.js`, `site/assets/css/motion.css`, `tests/test_motion.py`
- Modify: `src/templates/layout.mjs` (dołączenie skryptu z `defer`)

**Interfaces:**
- Produces: atrybut `data-reveal` na sekcjach (klasa `is-visible` po wejściu w viewport); `data-preview` na kartach projektów (podgląd na hover/focus); animowany hero z logo AS w CSS.

- [ ] **Step 1: Testy:** `test_reduced_motion` (emulacja `reduce`: wszystkie `[data-reveal]` mają opacity 1 od razu, brak `animation-name` w hero), `test_reveal_on_scroll` (po przewinięciu do `#graphics` ma klasę `is-visible`), `test_card_focus_preview` (focus klawiaturą na karcie pokazuje podgląd jak hover).
- [ ] **Step 2:** `pytest tests/test_motion.py -v` → FAIL.
- [ ] **Step 3:** Implementacja; bez JS treść jest widoczna (klasa ukrywająca dodawana dopiero przez skrypt).
- [ ] **Step 4:** `pytest tests/test_motion.py -v` → PASS.
- [ ] **Step 5:** Commit `feat: ruch i animowany hero`.

### Task 7: Responsywność, dostępność, metadane, gotowość do publikacji

**Files:**
- Create: `site/404.html` (z generatora), `site/_headers`, `site/assets/img/og-*.png`, `tests/test_quality.py`, `tests/test_release.py`
- Modify: `src/templates/layout.mjs` (OG, favicon, `hreflang`)

- [ ] **Step 1: Testy:** `test_no_horizontal_overflow` (każda strona przy 375 px: `scrollWidth <= clientWidth`), `test_all_internal_links_resolve` (crawler od `/` i `/en/`: każdy link wewnętrzny 200), `test_hreflang` (każda strona ma `hreflang` pl i en wskazujące pary), `test_og_tags` (`og:title`, `og:description`, `og:image` niepuste), `test_release_no_todo` (w `test_release.py`: żaden HTML w `site/` nie zawiera `TODO`; ten test może failować, dopóki brakuje e-maila/CV/zdjęcia, i blokuje tylko publikację, nie pracę).
- [ ] **Step 2:** `pytest tests/test_quality.py -v` → FAIL.
- [ ] **Step 3:** Poprawki CSS/HTML; `_headers` z cache dla `/assets/*`.
- [ ] **Step 4:** `pytest tests/test_quality.py -v` → PASS; `pytest tests/test_release.py -v` → lista brakujących materiałów.
- [ ] **Step 5:** Commit `chore: jakość, metadane, 404`; push na `main`.

### Task 8: Publikacja na Cloudflare

- [ ] **Step 1:** Aleksandra łączy repo w Cloudflare: Workers & Pages → Create → Pages → Connect to Git → `portfolio-aleksandra-stachoeicz`; Build command: pusty; Output directory: `site`.
- [ ] **Step 2:** Sprawdzenie adresu `*.pages.dev`: strona główna PL i EN, jedno case study, przełącznik języka, telefon.
- [ ] **Step 3:** Po zakupie domeny: Custom domains → dodanie domeny (krok Aleksandry, konfiguracja wg instrukcji ode mnie).

## Skille do użycia przy budowie (prośba Aleksandry, 6.12.2026)

- Zawsze: cost-optimizer.
- Task 1–2 (layout, hero, kafle): frontend-design, ui-ux-pro-max, ui-typography, unslop.
- Hero 3D i ruch (Task 2, 6): threejs, apple-design; obiekty 3D w Higgsfield: image.
- Teksty PL/EN: brand-voice-enforcement.
- Odniesienia wizualne: brand-search.
- Przed publikacją (Task 7): accessibility-audit, design-critique.
