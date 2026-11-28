# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Dorośli, którzy chcą poprawić zdrowie, sposób odżywiania lub masę ciała i mają za sobą skrajne diety,
przypadkowe eliminacje albo rozwiązania, których nie dało się utrzymać w normalnym życiu. Przychodzą
z konkretnym problemem:

- zdrowie i wyniki badań: niedobory (żelazo, ferrytyna, B12), nieprawidłowe wyniki, przewlekłe zmęczenie,
  problemy metaboliczne;
- przewód pokarmowy: wzdęcia, bóle brzucha, biegunki, zaparcia, refluks, IBS, nietolerancje;
- masa ciała i redukcja, także większa, długoterminowa;
- codzienny sposób odżywiania: nieregularność, podjadanie, jedzenie przy intensywnej pracy i aktywności.

Ich zadanie na stronie: ocenić, czy to jest ktoś, kto przeanalizuje całą ich sytuację i poprowadzi ich
przez zmianę (a nie da kolejną rozpiskę), i czy ta forma współpracy pasuje do ich problemu.

## Product Purpose

Indywidualna współpraca 1:1 online z dietetykiem klinicznym (Sebastian Dzuła). Landing page ma
doprowadzić właściwe osoby do **wysłania zgłoszenia przez formularz** — to jest główna akcja. Liczba miejsc
jest ograniczona, więc zgłoszenie działa też jako zapis na listę oczekujących: Sebastian odzywa się, gdy
pojawi się możliwość rozpoczęcia współpracy.

Sukces: zgłoszenia od osób, dla których ta współpraca jest przeznaczona. Strona ma też świadomie
odsiewać osoby, które szukają czegoś innego (sekcja „Ta współpraca nie jest dla każdego”).

## Positioning

Dietetyka bez zgadywania: najpierw analiza całości (sposób odżywiania, objawy, historia zdrowotna, wyniki
badań, leki i suplementy, aktywność, sen, styl życia), potem kilka najważniejszych priorytetów zamiast
dziesięciu zmian naraz, a plan zmienia się razem z pacjentem na podstawie cotygodniowych raportów.

Celem jest samodzielność pacjenta — współpraca ma się skończyć, gdy nie wnosi już wartości. Stąd
zatwierdzone hasło: **„Ostatni dietetyk kliniczny, którego będziesz potrzebować”**.

Wyróżniki, których sąsiedni gabinet nie skopiuje zgodnie z prawdą:

- Sebastian prowadzi każdego pacjenta osobiście (stąd ograniczona liczba miejsc);
- sam doświadczył otyłości i trudnej relacji z jedzeniem;
- mgr dietetyki, dietetyk kliniczny, absolwent Pomorskiego Uniwersytetu Medycznego w Szczecinie;
- edukuje poza gabinetem: konferencje, programy, podcasty, materiały internetowe.

## Operating Context

- Współpraca w całości online: wywiad, analiza wyników, konsultacje online, cotygodniowe raporty,
  bieżący kontakt (odpowiedź w dni robocze, standardowo w ciągu 24 h).
- Dwa warianty (stan wg briefu klienta):
  - Indywidualna współpraca 1:1 — 3 miesiące, 1400 zł, płatność jednorazowa lub w 2 ratach, 2 konsultacje;
  - Rozszerzona współpraca 1:1 — 6 miesięcy, 2500 zł (dwa okresy po 3 miesiące kosztowałyby 2800 zł),
    płatność jednorazowa lub w 2–3 ratach, 4 konsultacje, praca wieloetapowa.
- Minimum współpracy to 3 miesiące (pełny cykl: analiza → wdrożenie → ocena → korekta).
- Narzędzie dobierane do sytuacji: jadłospis, elastyczny schemat, zasady komponowania posiłków lub
  połączenie kilku metod — jadłospis nie jest obowiązkowy.
- Badania przed startem nie są wymagane; nie zleca się przypadkowych pakietów „na wszelki wypadek”.
- Formularz zgłoszeniowy (wg briefu): imię i nazwisko, wiek, e-mail, interesujący wariant (3 mies., 6 mies.,
  „nie wiem”), z czym się zgłaszasz, cele i oczekiwania.

## Capabilities and Constraints

- Strona główna (landing) + podstrony z briefu pod własnymi adresami: Współpraca, O mnie, Media i wystąpienia, FAQ,
  Kontakt (z formularzem zgłoszeniowym). Na razie po dwie sekcje na podstronę (wariant Main).
- Treści pochodzą z briefu klienta (`src/data/content-brief.js`). Copy można skracać i przeredagowywać dla lepszego
  efektu (potwierdzone przez klienta 2026-09-28), trzymając się sensu. Nowych twierdzeń, obietnic i treści spoza
  briefu nie dodajemy bez uzgodnienia.
- Tematyka zdrowotna: żadnych obietnic efektów, liczb, „gwarancji” ani twierdzeń medycznych wykraczających
  poza brief. Brief sam stawia granice („Nie każdy nieprawidłowy wynik da się poprawić dietą”, „Jeśli coś
  wymaga diagnostyki lekarskiej, mówię o tym wprost”).
- Projekt jest w fazie eksploracji: kilka wariantów strony porównywanych przełącznikiem (React 19 + Vite).
- Otwarte decyzje:
  - gdzie trafia zgłoszenie z formularza (formularz nie ma jeszcze obsługi);
  - treść regulaminu i polityki prywatności;
  - opinie: sekcja opinii Google pojawi się, gdy zbiorą się pierwsze recenzje.

## Brand Commitments

- Nazwa i tytuł: „Sebastian Dzuła”, „mgr dietetyki, dietetyk kliniczny”.
- Hasło hero „Ostatni dietetyk kliniczny, którego będziesz potrzebować” — zatwierdzone, nie zmieniamy.
- Logo: `public/brand/logo-kolo.webp`.
- Głos: bezpośredni, spokojny, rzeczowy, zwracanie się do czytelnika na „Ty”. Przeciw skrajnościom
  i modom, bez straszenia i bez obiecywania cudów. Szczerość co do tego, czego dieta nie załatwi.
  Normalne życie zamiast ascezy („Lubię dobrze zjeść, podróżować i korzystać z życia”).

## Evidence on Hand

- Pełne treści briefu: `src/data/content-brief.js`.
- Zdjęcia (`public/photos/`): portret studyjny, zdjęcie do hero, konferencja na scenie, panel dyskusyjny,
  podcast CityFit, gala, studio.
- Obecność w mediach: konferencje, programy, podcasty (bez listy konkretnych tytułów poza podcastem CityFit
  widocznym na zdjęciu).
- Instagram: @dzula.dietetyk (https://www.instagram.com/dzula.dietetyk/) — wg zrzutu z 2026-09-28 ok. 225 postów
  i 31,5 tys. obserwujących; bio: „Ostatni dietetyk, którego będziesz potrzebować”. Treści edukacyjne: rolki
  (Sebastian mówi do kamery) i karuzele z grafikami. Okładki w `public/photos/instagram/` są tymczasowe (wycięte
  ze zrzutu, niska rozdzielczość) — do podmiany na eksporty; adresy pojedynczych postów nieznane.
- **Brak** opinii pacjentów, studiów przypadków, liczb pacjentów, wyników i logotypów mediów. Nie wolno ich
  wymyślać ani udawać (także jako „przykładowych”).

## Product Principles

1. **Analiza przed zaleceniem.** Strona pokazuje sposób myślenia, a nie obiecuje szybkich efektów.
2. **Mniej, ale ważniejsze.** Kilka priorytetów zamiast długich list — dotyczy też tego, jak strona
   komunikuje.
3. **Uczciwość zamiast obietnic.** Jasno o tym, dla kogo współpraca nie jest i czego dieta nie naprawi.
4. **Samodzielność jako cel.** Współpraca jest skończonym procesem, a nie abonamentem.
5. **Plan na normalne życie.** Skuteczność poza idealnymi warunkami ważniejsza niż perfekcja.
