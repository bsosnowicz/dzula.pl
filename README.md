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

## Wdrożenie

1. `npm ci && npm run build`
2. Wgraj **zawartość** `dist/` razem z ukrytym plikiem `.htaccess` do katalogu głównego domeny
   (np. `public_html/`).
3. Konfiguracja serwera:
   - **Apache:** wystarczy `.htaccess` z buildu (wymaga `mod_rewrite`). Zawiera przekierowania 301 i fallback
     na `index.html`.
   - **Nginx:** w bloku `server`:

     ```nginx
     rewrite ^/omnie/?$ /o-mnie permanent;
     rewrite ^/kontakt-2/?$ /kontakt permanent;
     rewrite ^/privacypolicy/?$ /polityka-prywatnosci permanent;
     rewrite ^/wspolpraca/?$ /oferta permanent;
     rewrite ^/media/?$ /o-mnie permanent;
     location / {
         try_files $uri $uri.html /index.html;
     }
     ```

4. Po wdrożeniu: zgłosić `https://dzula.pl/sitemap.xml` w Google Search Console i sprawdzić podgląd linku
   w Facebook Sharing Debugger.

## Przed publikacją

Formularz jeszcze nic nie wysyła, a część treści to przykłady do podmiany. Pełna lista jest w
[`HANDOFF.md`](HANDOFF.md), sekcja 3.
