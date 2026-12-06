# Portfolio Aleksandry Stachowicz — projekt (design doc)

Data: 6 grudnia 2026 · Status: do akceptacji · Język strony: PL/EN

## 1. Po co i dla kogo

Nowe portfolio budowane od zera, które ma sprzedać Aleksandrę jako projektantkę-firmę: UX designerkę, która rozumie użytkowników i biznes, i graficzkę, która potrafi to pięknie pokazać.

- **Główny odbiorca:** firmy, które mogą ją zatrudnić do projektu (preferowana współpraca B2B).
- **Drugi odbiorca:** rekruterzy.
- **Co ma się stać po wejściu:** firma szybko widzi, czym się zajmuje i jakie ma efekty, i pisze do niej. Rekruter widzi jej rolę w projektach i pobiera CV.

## 2. Cele, nie-cele, anty-cele

**Cele**
- Nowoczesny wygląd, który zostaje w pamięci, w jej marce AS.
- Pokazanie aktualnej, komercyjnej pracy (Siepomaga 2026, SAIP), a nie tylko starych projektów kursowych.
- Każde case study da się przejrzeć w 1–2 minuty: problem, rola, decyzje, efekt.
- Kontakt dostępny z każdego miejsca.

**Nie-cele**
- Blog, sklep, panel CMS.
- Pełna dokumentacja procesów; case studies są skrótem, nie raportem.

**Anty-cele (porażka, nawet jeśli strona działa)**
- Efekty i animacje przyćmiewają projekty.
- Na stronie jest coś, czego nie wolno pokazać (wewnętrzne ekrany, dane, niewdrożone funkcje Siepomaga).
- Strona wygląda jak szablon AI albo jak agencja „we/our” bez konkretnej osoby.
- Przypisywanie sobie rzeczy, których nie zrobiła (np. stworzenia weryfikacji tożsamości w Siepomaga, która istniała wcześniej — pokazujemy przeprojektowanie w 2026).

## 3. Ograniczenia

- **Platforma (zmiana 6.12):** strona statyczna (HTML, CSS, JS, bez kroku budowania), hostowana za darmo na Cloudflare Pages (konto Aleksandry już założone). Kod w repozytorium GitHub od początku, Cloudflare Pages połączone z GitHubem (każda zmiana publikuje się sama). Nie używamy Direct Upload, bo takiego projektu nie da się później przełączyć na GitHub. Własna domena do podpięcia w Cloudflare po zakupie. Higgsfield tylko do generowania grafik / ewentualnej pętli wideo w hero. Powód: na darmowym koncie Higgsfield nie ma własnej domeny (od planu Plus), a Vercel Hobby nie pozwala na użytek komercyjny.
- **Dwujęzyczność:** PL/EN jako dwie wersje stron (/ i /en/), przełącznik w nawigacji.
- **Marka AS (bez zmian):** logo AS (wektory w Figmie: białe, czarne, różowe), Inter, kolory główne: Rose Red #CA005C, Rose #F60D78, Fairy Tale #FFCADE, White #FBFBFB, Silver #B8B8B8, Night #0F0F0F. Kolory dodatkowe (pastele) używane oszczędnie: Columbia Blue #D6E9FF, Jordy Blue #A0CCFF, Mindaro #E8FFAA / #C5ED5E, Thistle #E8D4FE, Mauve #BFA9FB. Nie pomarańczowy.
- **Poufność:** Siepomaga pokazujemy tylko w zakresie tego, co jest na produkcji i publicznie opisane; ekrany przerysowane/uproszczone, nie kopie z Figmy. Aleksandra rozważy potwierdzenie z przełożonym.
- **Źródła materiałów:** Figma „Our Super Figma Space” (marka AS, stare case studies, ilustracje, inspiracje), Figma „SAIP”, Figma „ilmi”, publiczna pomoc Siepomaga + opis od Aleksandry (później).

## 4. Rozważone podejścia

| | Podejście | Zalety | Wady |
|---|---|---|---|
| A | Spokojna strona edytorska | szybka, praca na pierwszym planie, zero kredytów | mniej „wow” na starcie |
| B | Animowana strona z filmem przy przewijaniu (szablon scroll-scrub) | największe wrażenie | kredyty, ciężka na telefonie, film konkuruje z case studies |
| **C** | **Hybryda: baza A + lekki ruch w kodzie, mocny animowany hero** | nowoczesna i zapamiętywalna, uwaga zostaje na pracy | trochę więcej pracy przy dopracowaniu ruchu |

**Wybrane: C** (decyzja Aleksandry). Opcjonalnie jedna krótka pętla wideo z Higgsfield tylko w hero — za zgodą, bo kosztuje kredyty.

## 5. Struktura strony

**Strona główna**
1. Nawigacja: logo AS · Projekty · Grafika · O mnie · [Kontakt]
2. Hero: imię, „UX & Visual Designer”, jedno zdanie wartości dla firm, przyciski „Zobacz projekty” i „Napisz do mnie”. Animacja z logo AS i grafik.
3. Wybrane projekty (karty z podglądem ożywającym po najechaniu):
   1. Siepomaga · Program Codzienne Wydatki
   2. Siepomaga · Weryfikacje (magic link, tożsamość, numer konta)
   3. Siepomaga · Pełnomocnictwa online i beneficjent
   4. SAIP (Crafton) · złożone procesy w systemie własności intelektualnej
   5. ilmi · wejście do aplikacji i onboarding (zakres Aleksandry)
4. Grafika: marka AS (case study identyfikacji) + ilustracje.
5. Wcześniej: Get \*\*IT Done, Projekt Zachmurzenie (małe karty, odświeżone, krótsze).
6. Jak pracuję (z dawnej strony Services, skrócone), O mnie, [Pobierz CV].
7. Kontakt.

**Podstrona case study (jeden szablon)**
Kontekst → Problem → Moja rola i zespół → Kluczowe decyzje (2–4, z ekranami) → Co wyszło na produkcję → Efekty / czego się nauczyłam → następny projekt.

## 6. Treść projektów (co wiemy)

- **PCW:** zastąpił Comiesięczne Wsparcie Siepomaga; wniosek w Moje Siepomaga (przychód, wydatki gospodarstwa), rozliczanie do 5000 zł miesięcznie, faktury / paragony / e-paragony, zgody, skanowanie paragonów AI (niepubliczne — z perspektywy Aleksandry).
- **Weryfikacje:** przeprojektowanie w 2026: magic link, weryfikacja tożsamości, weryfikacja numeru konta (przelew 0,01 zł; wymagana zweryfikowana tożsamość).
- **Pełnomocnictwa online + beneficjent:** „przed” = skan papierowego pełnomocnictwa i dokumentu; „po” = proces online.
- **SAIP:** Saudi Authority for Intellectual Property; zakres w Figmie: złożenie wniosku rejestracyjnego + badanie formalne, unieważnienie na podstawie orzeczenia sądu, statusy i powiadomienia, IP Search, mapy przepływów i lo-fi.
- **ilmi:** aplikacja mobilna (wydarzenia, bilety, kalendarz, płatności); zakres Aleksandry: logowanie, rejestracja, onboarding v2, reset hasła, dostęp gościa, szybkie logowanie. Projekt niedokończony, opisany uczciwie.
- **Marka AS, ilustracje, Get \*\*IT Done, Zachmurzenie:** z pliku „Our Super Figma Space”.

## 7. Kierunek wizualny i ruch

- Dużo czerni (Night) i bieli, róż jako energia i akcent, pastele tylko w grafikach/tłach case studies.
- Duża, odważna typografia Inter; krótkie hasła w stylu jej moodboardu („No Challenge Too Small”, „Nice? A bit.”) jako inspiracja tonu.
- Ruch: płynne wejścia sekcji, podglądy projektów po najechaniu, animowany hero. Szanuje `prefers-reduced-motion`.
- Teksty w pierwszej osobie („ja”), konkretnie, bez agencyjnego „we/our”.

## 8. Zostawione do decyzji przy budowie (moje decyzje, do korekty)

- Szczegóły animacji hero i kart, siatka, rozmiary typografii.
- Przerysowanie ekranów (uproszczone, w kolorach marki dla klarowności).
- Kolejność i długość sekcji „Jak pracuję”.
- Metadane strony (tytuł, opis, obrazek do udostępniania).

## 9. Decyzje Aleksandry (6.12.2026)

- **Język:** oba, z przełącznikiem PL/EN.
- **Ekrany SAIP i ilmi:** wolno pokazać oryginały z Figmy. Siepomaga nadal tylko produkcja, przerysowane.
- **Zdjęcie w „O mnie”:** tak, Aleksandra podeśle wybrane zdjęcie.
- **Domena:** chce własną, jeszcze jej nie ma. Na start adres *.pages.dev z Cloudflare, domena podpięta po zakupie.
- **Hosting:** Cloudflare Pages (konto założone).

## 10. Materiały do dosłania

- Opis projektów Siepomaga (z laptopa służbowego): patrz lista w rozmowie.
- E-mail kontaktowy, LinkedIn, plik CV (PL i EN), zdjęcie.

## 11. Decyzje wizualne (6.12.2026, po inspiracjach)

- **Tryb:** domyślnie ciemny (Night #0F0F0F), z przełącznikiem na jasny (White #FBFBFB). Wybór zapamiętywany w przeglądarce.
- **Hero:** „ALEKSANDRA / STACHOWICZ” w dwóch liniach na całą szerokość (Inter Black, ciasny tracking). Krótkie intro (do 1,5 s, z możliwością pominięcia): w miejscu liter pojawiają się obiekty 3D w kolorach marki, potem układa się napis. Kursor nad napisem zostawia obiekty 3D (inspiracja: noth.in). Bez miasta i zegara.
- **Obiekty 3D:** generowane w Higgsfield (6–8 sztuk, przezroczyste tło), po akceptacji kosztu kredytów.
- **Kafle projektów (wariant A+B):** ciemny kafel, nazwa projektu wielkimi literami wypełnionymi pastelowym kolorem projektu, na niej pływające ekrany i obiekt 3D; numer i rok/zakres na kaflu; podpis klient · projekt + tagi pod kaflem. Hover: ekrany się rozsuwają, napis przesuwa się w drugą stronę, kursor zmienia się w różową pigułkę „Zobacz →”. W trybie jasnym ten sam układ na jasnym tle.
- **Case studies z Figmy:** przerysowane do stylu portfolio (wykresy i diagramy od nowa, np. Zachmurzenie), zdjęcia bez zmian.
- **Bez:** długich ekranów ładowania, wyboru dźwięku na wejściu.
- **Do dosłania:** inspiracja podstrony case study, kolaże i grafiki w pełnej rozdzielczości, materiały Siepomaga, prawdziwe lata projektów SAIP i ilmi.

## 12. Materiały Siepomaga i zmiany (6.12.2026, popołudnie)

- Źródło treści: „Portfolio – projekty Moje Siepomaga 2026” (PDF, 17 s.) + paczka screenów z aplikacji (konta testowe, master z kodem produkcyjnym), folder `screeny-master-ccr` jest pełniejszy.
- **Zmiana vs §3:** Siepomaga pokazujemy na prawdziwych screenach z aplikacji (nie przerysowanych), zgodnie z dokumentem. Przed publikacją rozmyć: zdjęcie subkonta (twarze) i numer konta na `weryfikacje-03`.
- **Słownictwo:** zawsze „Odbiorca środków”, nigdy „beneficjent” (ustalenie z działem prawnym).
- Fragmenty oznaczone „[do potwierdzenia]” w PDF nie trafiają na stronę jako fakt, dopóki Aleksandra ich nie potwierdzi (podział pracy, liczba osób w zespole, flaga proxy_funds_recipient).
- Liczby PCW (np. 4277 wniosków do 23.11.2026, 16 018 dokumentów w tygodniu, 92% zgód na AI, 120 ze 133 sesji „Udostępnij do”) przed publikacją odświeżyć.
- **Kolejność:** Siepomaga nie na samym początku. Na start marka AS (z efektami: logo 3D, animowane grafiki).
- **SAIP i ilmi:** wolno podrasować projekty (także w Figmie); pokazujemy showcase, nie wszystko, z animacjami i 3D.

## 13. Odpowiedzi Aleksandry (6.12.2026, 14:30)

- Teksty marki (wizja, misja, wartości): przepisać na „ja”, krócej, z zachowaniem sensu.
- Logotypy SAIP i Siepomaga: pobieram sama i ujednolicam do białych/monochromatycznych jak reszta paska.
- Kontakt: aleksandra.stachowicz.ux@gmail.com, LinkedIn: https://www.linkedin.com/in/aleksandra-stachowicz/. **Brak CV** — link „Pobierz CV” nie pojawia się, dopóki nie będzie pliku.
- Lata: SAIP 2024, ilmi 2024, Zachmurzenie 2020/21, Get **IT Done 2021. Marka AS bez roku.
- Fragmenty „[do potwierdzenia]” z dokumentu Siepomaga pomijamy (bez liczby osób w zespołach, bez flagi proxy_funds_recipient).
- Domena: później. Na razie adres https://portfolio-aleksandra-stachoeicz.alesta0303.workers.dev (Cloudflare Workers, static assets, `wrangler.jsonc`).
