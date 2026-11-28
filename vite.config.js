import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

// Podstrony to prawdziwe ścieżki (History API). Hosting prototypów serwuje tylko istniejące pliki, więc po buildzie
// każda podstrona dostaje kopię index.html (faq.html i faq/index.html) — odświeżenie i bezpośredni link działają.
const SUBPAGES = ["oferta", "o-mnie", "faq", "kontakt", "regulamin", "polityka-prywatnosci", "wspolpraca", "media"]
const subpageCopies = () => ({
  name: "subpage-copies",
  apply: "build",
  writeBundle(options) {
    const dir = options.dir
    const html = fs.readFileSync(path.join(dir, "index.html"))
    for (const page of SUBPAGES) {
      fs.writeFileSync(path.join(dir, `${page}.html`), html)
      fs.mkdirSync(path.join(dir, page), { recursive: true })
      fs.writeFileSync(path.join(dir, page, "index.html"), html)
    }
  },
})

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), subpageCopies()],
  server: {
    port: Number(process.env.PORT) || 5174,
    strictPort: true,
    // Na tym dysku (Windows, D:) zdarzenia zmian plików bywają gubione i dev server podaje starą wersję modułu.
    // Polling sprawdza pliki sam co chwilę — tylko w trybie dev, bez wpływu na build.
    watch: { usePolling: true, interval: 300 },
  },
})
