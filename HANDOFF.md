# dzula.pl: handoff

Kontekst projektu, decyzje klienta i otwarte sprawy. Uruchomienie i wdrożenie: `README.md`.

## 1. Produkt

**Klient:** Sebastian Dzuła, mgr dietetyki, dietetyk kliniczny (absolwent PUM w Szczecinie).
Instagram @dzula.dietetyk.

**Cel strony:** doprowadzić właściwe osoby do wysłania zgłoszenia przez formularz na `/kontakt`.
Liczba miejsc jest ograniczona, więc zgłoszenie to zapis na listę oczekujących. Strona ma też świadomie
odsiewać osoby, dla których ta współpraca nie jest (sekcja „Ta współpraca nie jest dla każdego”).

**Dla kogo:** dorośli po skrajnych dietach i przypadkowych eliminacjach, z konkretnym problemem:
- wyniki badań i niedobory (żelazo, ferrytyna, B12), przewlekłe zmęczenie, problemy metaboliczne,
- przewód pokarmowy (wzdęcia, refluks, IBS, nietolerancje),
- masa ciała i redukcja,
- codzienny sposób odżywiania (nieregularność, podjadanie, intensywna praca).

**Oferta (wg briefu):**
- 3 miesiące: 1400 zł, 2 konsultacje, płatność jednorazowa lub w 2 ratach.
- 6 miesięcy: 2500 zł, 4 konsultacje, płatność jednorazowa lub w 2-3 ratach.

Współpraca w całości online: raporty co tydzień, odpowiedź w dni robocze, zwykle w 24 h.

**Pozycjonowanie:** najpierw analiza całości, potem kilka priorytetów zamiast dziesięciu zmian naraz.
Celem jest samodzielność pacjenta. Hasło hero jest zatwierdzone i nie zmieniamy go:
„Ostatni dietetyk kliniczny, którego będziesz potrzebować”.

**Głos marki:** bezpośredni, spokojny, rzeczowy, na „Ty”. Bez obiecywania efektów, bez straszenia,
bez twierdzeń medycznych spoza briefu. Nie wymyślamy opinii, liczb ani historii pacjentów.

## 2. Stan akceptacji

- 2026-11-26: Sebastian zaakceptował „Finalną Wersję” („strona wygląda świetnie, nie mam uwag
  dodatkowych”). Wszystkie komentarze z prototypu są zamknięte.
- Wprowadzone przed akceptacją: prawdziwe przemiany pacjentów (Lucyna, Monika, Paweł), linki do nagrań
  (TVN24+, CityFit, Health Labs, Kanał Zero), liczby na O mnie (5000+ konsultacji, 55 tys.+ obserwujących).
- 2026-11-28: Regulamin i Polityka prywatności skopiowane 1:1 z obecnej strony
  (dzula.pl/regulamin, dzula.pl/privacypolicy) do `src/data/legal.js`.

## 3. Otwarte przed publikacją

Do ustalenia z Sebastianem po przejęciu domeny z JDM:

1. **Domena i poczta.** Hosting: Cloudflare Pages. Domenę z JDM trzeba podpiąć do Cloudflare; przy przenoszeniu DNS
   zachować rekordy MX (`kontakt@dzula.pl`).
2. **Wysyłka formularza.** Formularz tylko pokazuje komunikat „wysłano”
   (`useContactForm` w `src/versions/dzula4/x16/hooks.js`). Trzeba ustalić, na jaki adres mają trafiać
   zgłoszenia i czym je wysyłać (Cloudflare Pages Function z usługą e-mail albo zewnętrzny formularz;
   nowa domena wymaga wpisu w CSP w `public/_headers`). Po podpięciu wysyłki usunąć
   dopisek o wersji demonstracyjnej pod formularzem.
3. **Plakietka „4,9 · średnia ze 120 opinii w Google”** na O mnie (`src/versions/dzula4/OMnie.jsx`)
   to makieta. Trzeba ją podmienić na prawdziwe dane albo usunąć.
4. **Opinie na stronie głównej** (Magda, Anna, Marek, Katarzyna, Tomasz). Sprawdzić, czy są
   prawdziwe i czy jest zgoda na publikację.
5. **Polityka prywatności do aktualizacji** (najlepiej z prawnikiem). Tekst pochodzi ze starej strony,
   na której kontakt szedł przez Google Form:
   - nowy formularz zbiera dane o zdrowiu (art. 9 RODO), a polityka o nich nie wspomina,
   - polityka odsyła do „Polityki Cookies dostępnej na stronie”, której nie ma,
   - punkt „dane nie są przekazywane poza EOG” trzeba sprawdzić, jeśli zostaną Google Fonts
     albo dojdzie analityka.
6. **Zastrzeżenie w stopce** („Informacje… mają charakter wyłącznie informacyjny…”) nie było w briefie.
   Potrzebne potwierdzenie albo własne brzmienie.
7. **Stare adresy WordPressa** mają przekierowania 301 w `public/_redirects`:
   `/omnie/` → `/o-mnie`, `/kontakt-2/` → `/kontakt`, `/privacypolicy` → `/polityka-prywatnosci`.
   Po wdrożeniu sprawdzić w Google Search Console, czy nie ma innych zaindeksowanych adresów.
