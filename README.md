# dzula.pl - paczka do wdrożenia

Stan na 2026-11-28 (commit 017f208). Zatwierdzona przez klienta wersja: „Finalna Wersja”,
podgląd: https://prototypes.everyway.studio/dzula/665157/e/

## Co jest w środku

- `dist/` - gotowy build produkcyjny (statyczny, można wrzucić na dowolny hosting).
  Routing jest po stronie przeglądarki (/oferta, /o-mnie, /faq, /kontakt, /regulamin, /polityka-prywatnosci). Build tworzy kopie `index.html`
  dla każdej podstrony, a `.htaccess` kieruje pozostałe ścieżki na `index.html`.
- `src/`, `public/`, `index.html`, `package.json` - kod źródłowy (React 19, Vite 8, Tailwind 4).
- `node_modules` nie ma - przed startem `npm install`.

## Uruchomienie

```
npm install
npm run dev      # http://localhost:5174
npm run build    # -> dist/
```

## Gdzie jest strona

W paczce jest tylko wersja docelowa (wcześniejsze warianty z eksploracji usunięte).

- `src/App.jsx` - powłoka: płynne przewijanie (Lenis), pojawianie się sekcji przy przewijaniu, cień headera.
  Strona przewija się w kontenerze, nie w `window`.
- `src/versions/Main133.jsx` - strona główna, nawigacja, routing podstron.
- `src/versions/dzula4/` - podstrony (Oferta, O mnie, FAQ, Kontakt, strony prawne) i ich sekcje.
- `src/data/content-brief.js` - treści, `src/data/legal.js` - Regulamin i Polityka prywatności.
- `src/components/PlateLoader.jsx` - ekran ładowania.
- Kontekst projektu, decyzje klienta i otwarte sprawy: `HANDOFF.md`.

## Wdrożenie

1. `npm ci && npm run build`
2. Wgraj **zawartość** `dist/` (razem z ukrytym plikiem `.htaccess`) do katalogu głównego domeny (np. `public_html/`).
3. Apache: `.htaccess` z `public/` wystarczy (wymaga `mod_rewrite`).
   Nginx: zamiast `.htaccess` w bloku `server`:

   ```
   rewrite ^/omnie/?$ /o-mnie permanent;
   rewrite ^/kontakt-2/?$ /kontakt permanent;
   rewrite ^/privacypolicy/?$ /polityka-prywatnosci permanent;
   location / {
       try_files $uri $uri.html /index.html;
   }
   ```

## Do zrobienia przed publikacją

Patrz `HANDOFF.md`, sekcja 3.
# dzula.pl
