# dzula.pl

Strona Sebastiana Dzuły, dietetyka klinicznego: współpraca dietetyczna 1:1 online. Główny cel strony
to zgłoszenie przez formularz na `/kontakt` (zapis na listę oczekujących).

Stack: React 19, Vite 8, Tailwind 4, Lenis (płynne przewijanie). Statyczny build bez backendu.

Kontekst biznesowy, decyzje klienta i otwarte sprawy: [`HANDOFF.md`](HANDOFF.md).

## Uruchomienie

Wymagany Node 22.

```bash
npm ci
cp .env.local.example .env.local   # wpisz SANITY_READ_TOKEN (patrz „Panel CMS”)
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
| Ceny, FAQ, opinie, przemiany pacjentów, liczby, zdjęcia | **panel CMS** (`/admin`, patrz niżej) |
| Pozostałe treści strony | `src/data/content-brief.js` |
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

## Panel CMS (Sanity)

Część treści edytuje się w panelu **https://dzula.sanity.studio** (`dzula.pl/admin` przekierowuje tam): ceny wariantów,
FAQ (z krótkimi odpowiedziami), opinie na stronie głównej, ocena i liczba opinii Google, przemiany pacjentów, liczby
na stronie głównej i O mnie, portrety i galeria „Media i wystąpienia”. Reszta jest w kodzie.

Jak to działa: cała treść to jeden dokument `strona` w projekcie Sanity `07aze2ue` (dataset `production`). Przed
`dev` i `build` skrypt `scripts/fetch-content.mjs` pobiera **opublikowaną** wersję do `src/data/cms.json` (plik
w `.gitignore`), a `src/data/cms.js` zamienia ją na dane dla komponentów. Strona zostaje statyczna: przeglądarka
odwiedzającego nie łączy się z Sanity, a zdjęcia idą z `cdn.sanity.io`. Brak tokena, brak dokumentu albo pustego pola
przerywa build, więc pusta strona nie trafi na produkcję. Po publikacji w panelu webhook uruchamia nowy build w
Cloudflare (ok. 1–2 min).

| Co | Gdzie |
|---|---|
| Schemat pól panelu | `studio/schemaTypes/strona.js` |
| Konfiguracja panelu | `studio/sanity.config.js`, `studio/sanity.cli.js` |
| Pobieranie treści | `scripts/fetch-content.mjs` → `src/data/cms.json` → `src/data/cms.js` |
| Jednorazowa migracja treści | `scripts/migrate-to-sanity.mjs` + `scripts/cms-seed.json` |

```bash
npm run studio          # panel lokalnie: http://localhost:3333 (najpierw: cd studio && npm ci && npx sanity login)
npm run studio:deploy   # publikuje panel na dzula.sanity.studio
npm run content         # samo pobranie treści z Sanity
```

**Nowe pole w panelu** wymaga zmiany w trzech miejscach: schemat (`studio/schemaTypes/strona.js`, potem
`npm run studio:deploy`), zapytanie w `scripts/fetch-content.mjs` i `src/data/cms.js`.

### Bezpieczeństwo

- Na dzula.pl nie ma logowania ani backendu. Logowanie do panelu obsługuje Sanity (konto Google z włączonym 2FA),
  a dostęp mają tylko osoby zaproszone do projektu.
- Dataset jest **prywatny**: bez tokena nie da się odczytać treści ani wersji roboczych.
- Build używa tokena **tylko do odczytu** (rola Viewer) `SANITY_READ_TOKEN`: zmienna w Cloudflare Pages, sekret
  w GitHub Actions, lokalnie w `.env.local`. Nigdy w repo.
- Token z prawem zapisu jest potrzebny tylko do `npm run migrate` i trzeba go usunąć zaraz po migracji.
- CORS w Sanity dopuszcza tylko `https://dzula.sanity.studio` (i `http://localhost:3333` do pracy lokalnej).
- Treść z CMS-a React wstawia jako tekst (żadnego `dangerouslySetInnerHTML`). Linki w panelu przyjmują tylko `https:`.
- Panel nie pozwala usunąć ani cofnąć publikacji dokumentu `strona`.

### Kopia zapasowa

```bash
cd studio && npx sanity dataset export production ../backup-$(date +%F).tar.gz
```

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

### Formularz kontaktowy

Formularz wysyła `POST /api/contact` → Pages Function `functions/api/contact.js` → Worker `workers/mailer`
(service binding `MAILER`) → Cloudflare Email Service → e-mail do `kontakt@dzula.pl` (nadawca
`formularz@dzula.pl`), z „Odpowiedz do” ustawionym na osobę z formularza. Pages Functions nie mają bindingu
e-mail, stąd osobny Worker. Ten sam układ co w residencia-oasis.

- Treść i temat maila: `workers/mailer/src/index.js` (tablica `text`, pole `subject`). Odbiorca: `TO` w tym
  pliku i `destination_address` w `workers/mailer/wrangler.jsonc`.
- Wdrożenie Workera po zmianach (Worker nie wdraża się z gita razem ze stroną):

      npx wrangler@4.154.0 deploy --config workers/mailer/wrangler.jsonc

- Test lokalny (maile zapisują się do plików w `workers/mailer/.wrangler/`, nic nie wychodzi):

      npm run build
      (cd workers/mailer && npx wrangler@4.154.0 dev --port 8787)
      npx wrangler@4.154.0 pages dev dist --service MAILER=dzula-mailer --port 8788

- W Cloudflare (raz): domena `dzula.pl` w Email Service → Email Sending (rekordy na subdomenie `cf-bounce`
  i `_dmarc`, rekordy MX poczty w JDM zostają bez zmian), `kontakt@dzula.pl` zweryfikowany jako adres
  docelowy (wymagane na planie Workers Free), binding usługi `MAILER` → `dzula-mailer` w ustawieniach
  projektu Pages (Production i Preview).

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

Część treści to przykłady do podmiany. Pełna lista jest w
[`HANDOFF.md`](HANDOFF.md), sekcja 3.
