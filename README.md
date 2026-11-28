# dzula.pl

Strona Sebastiana Dzuły, dietetyka klinicznego: współpraca dietetyczna 1:1 online. Główny cel strony
to zgłoszenie przez formularz na `/kontakt` (zapis na listę oczekujących).

Stack: React 19, Vite 8, Tailwind 4, Lenis (płynne przewijanie). Statyczny build bez backendu.

Kontekst biznesowy, decyzje klienta i otwarte sprawy: [`HANDOFF.md`](HANDOFF.md).

## Uruchomienie

Wymagany Node 22.

```bash
npm ci
npm run dev       # http://localhost:5174
npm run lint      # oxlint
npm run build     # -> dist/
npm run preview   # podgląd buildu
```

## Podstrony

| Adres | Co to |
|---|---|
| `/` | strona główna |
| `/oferta` | warianty współpracy, przebieg, ceny |
| `/o-mnie` | kwalifikacje, media, przemiany pacjentów |
| `/faq` | pytania i odpowiedzi |
| `/kontakt` | formularz zgłoszeniowy |
| `/regulamin` | regulamin strony i współpracy |
| `/polityka-prywatnosci` | polityka prywatności |

Routing działa w przeglądarce (History API). Stare adresy (`/wspolpraca`, `/media` i adresy z WordPressa:
`/omnie`, `/kontakt-2`, `/privacypolicy`) przekierowują na nowe.

## Gdzie co zmieniać

| Co | Plik |
|---|---|
| Treści strony | `src/data/content-brief.js` |
| Treści w stopce i sekcji „O mnie” na stronie głównej | `src/versions/dzula4/fb2/data/content-brief.js` (kopia pliku wyżej, zmieniaj oba) |
| Regulamin i polityka prywatności | `src/data/legal.js` |
| Strona główna, nawigacja, routing (`PAGES`) | `src/versions/Main133.jsx` |
| Podstrony i ich sekcje | `src/versions/dzula4/` |
| Powłoka: przewijanie (Lenis), pojawianie się sekcji | `src/App.jsx` |
| Ekran ładowania | `src/versions/dzula4/WordsLoader.jsx` |
| Kolory i fonty | `src/index.css` (`@theme`), `src/versions/dzula4/heroes/tokens.js` |
| Zdjęcia, logo, ikony | `public/` |

Strona przewija się w kontenerze `.overflow-auto`, nie w `window`. Kod reagujący na przewijanie musi
nasłuchiwać na tym kontenerze.

## SEO

- Metatagi strony głównej, Open Graph i JSON-LD: `index.html`.
- Tytuły, opisy i canonical podstron: `PAGE_META` w `vite.config.js`. Przy buildzie każda podstrona dostaje
  kopię `index.html` z własnymi metatagami (`oferta.html` i `oferta/index.html`).
- `public/robots.txt`, `public/sitemap.xml`.

**Nowa podstrona** wymaga wpisu w trzech miejscach: `PAGES` w `src/versions/Main133.jsx`, `PAGE_META`
w `vite.config.js` i `public/sitemap.xml`.

## Wdrożenie (Cloudflare Pages)

Strona jest na Cloudflare Pages podpiętym do tego repo:

- **merge do `main`** → Cloudflare buduje i wdraża produkcję (dzula.pl),
- **każdy pull request** → osobny podgląd pod adresem `*.pages.dev` (link pojawia się w PR),
- **GitHub Actions** (`.github/workflows/ci.yml`) uruchamia lint i build przy każdym PR i pushu do `main`.

Konfiguracja serwera jest w plikach w `public/`, które trafiają do buildu:

- `_redirects`: przekierowania 301 ze starych adresów,
- `_headers`: nagłówki bezpieczeństwa (w tym CSP) i cache plików z `assets/`.

Nieznane adresy Cloudflare kieruje na `index.html` (tryb SPA, bo w buildzie nie ma `404.html`).
Nowa domena zewnętrzna (fonty, skrypt, formularz) wymaga dopisania do `Content-Security-Policy` w `_headers`.

Ustawienia projektu w Cloudflare: build `npm run build`, katalog `dist`, branch produkcyjny `main`.
Wersję Node bierze z `.nvmrc`.

## Jak wprowadzić poprawkę

Nie pushuj bezpośrednio do `main`, bo każdy push to od razu wdrożenie na produkcję.

```bash
git switch main && git pull
git switch -c poprawka/krotki-opis
# zmiany, potem:
npm run lint && npm run build
git add -A && git commit -m "Krótki opis zmiany"
git push -u origin poprawka/krotki-opis
```

Potem na GitHubie: **Pull request** → poczekaj na zielone CI i podgląd Cloudflare → sprawdź podgląd →
**Merge**. Po merge'u produkcja aktualizuje się sama w ciągu ok. 1-2 minut.

Po pierwszym wdrożeniu: zgłosić `https://dzula.pl/sitemap.xml` w Google Search Console i sprawdzić
podgląd linku w Facebook Sharing Debugger.

## Przed publikacją

Formularz jeszcze nic nie wysyła, a część treści to przykłady do podmiany. Pełna lista jest w
[`HANDOFF.md`](HANDOFF.md), sekcja 3.
