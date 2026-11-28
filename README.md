# dzula.pl - paczka do wdrożenia

Stan na 2026-11-28 (commit 017f208). Zatwierdzona przez klienta wersja: „Finalna Wersja”,
podgląd: https://prototypes.everyway.studio/dzula/665157/e/

## Co jest w środku

- `dist/` - gotowy build produkcyjny (statyczny, można wrzucić na dowolny hosting).
  Routing jest po stronie przeglądarki (/oferta, /o-mnie, /faq, /kontakt). Build tworzy kopie `index.html`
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
- `src/versions/dzula4/` - podstrony (Oferta, O mnie, FAQ, Kontakt) i ich sekcje.
- `src/data/content-brief.js` - treści.
- `src/components/PlateLoader.jsx` - ekran ładowania.
- Otwarte kwestie z klientem: `PYTANIA-DO-SEBASTIANA.md`, komentarze: `KOMENTARZE-SEBASTIANA-2026-11-11.md`.

## Wdrożenie

1. `npm ci && npm run build`
2. Wgraj **zawartość** `dist/` (razem z ukrytym plikiem `.htaccess`) do katalogu głównego domeny (np. `public_html/`).
3. Apache: `.htaccess` z `public/` wystarczy (wymaga `mod_rewrite`).
   Nginx: zamiast `.htaccess` w bloku `server`:

   ```
   location / {
       try_files $uri $uri.html /index.html;
   }
   ```

## Do zrobienia przy wdrożeniu

- Formularz kontaktowy nic nie wysyła (prototyp) - trzeba podpiąć wysyłkę.
- Regulamin i Polityka prywatności - treść od klienta.
- Ocena „4,9 · 120 opinii w Google” na O mnie to makieta - podmienić albo usunąć.
