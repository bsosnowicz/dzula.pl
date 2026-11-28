import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'
import tailwindcss from '@tailwindcss/vite'
import fs from 'node:fs'
import path from 'node:path'

const SITE = "https://dzula.pl"
const SITE_NAME = "Sebastian Dzuła, dietetyk kliniczny"
const PAGE_META = {
  oferta: ["Oferta", "Indywidualna współpraca dietetyczna 1:1 online na 3 lub 6 miesięcy: analiza sytuacji, konsultacje, cotygodniowe raporty i plan dopasowany do Twojego życia."],
  "o-mnie": ["O mnie", "Sebastian Dzuła, mgr dietetyki i dietetyk kliniczny, absolwent PUM w Szczecinie. Jak pracuję, czym się zajmuję i gdzie mówię o zdrowiu i żywieniu."],
  faq: ["FAQ", "Najczęstsze pytania o współpracę: czy online działa, czy trzeba ważyć jedzenie, czy przed startem potrzebne są badania, jak wygląda kontakt i płatność."],
  kontakt: ["Kontakt", "Zarezerwuj miejsce we współpracy z dietetykiem klinicznym. Opisz swoją sytuację w formularzu, a odezwę się mailowo, gdy zwolni się miejsce."],
  regulamin: ["Regulamin", "Regulamin strony internetowej dzula.pl i regulamin współpracy dietetycznej z Sebastianem Dzułą."],
  "polityka-prywatnosci": ["Polityka prywatności", "Zasady przetwarzania danych osobowych użytkowników strony dzula.pl."],
}
// Old addresses get a copy too; their canonical points to the new page.
const SUBPAGES = { ...Object.fromEntries(Object.keys(PAGE_META).map((p) => [p, p])), wspolpraca: "oferta", media: "o-mnie" }

const esc = (t) => t.replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;")
const withMeta = (html, slug) => {
  const [name, description] = PAGE_META[slug]
  const title = esc(`${name} | ${SITE_NAME}`)
  const url = `${SITE}/${slug}`
  return html
    .replace(/<title>[^<]*<\/title>/, `<title>${title}</title>`)
    .replace(/(<meta (?:name="description"|property="og:description") content=")[^"]*/g, `$1${esc(description)}`)
    .replace(/(<meta property="og:title" content=")[^"]*/, `$1${title}`)
    .replace(/(<meta property="og:url" content=")[^"]*/, `$1${url}`)
    .replace(/(<link rel="canonical" href=")[^"]*/, `$1${url}`)
}

// Podstrony to prawdziwe ścieżki (History API). Po buildzie każda podstrona dostaje kopię index.html (faq.html
// i faq/index.html) z własnym tytułem, opisem i canonical, więc odświeżenie, bezpośredni link i podgląd linku działają.
const subpageCopies = () => ({
  name: "subpage-copies",
  apply: "build",
  writeBundle(options) {
    const dir = options.dir
    const html = fs.readFileSync(path.join(dir, "index.html"), "utf8")
    for (const [page, slug] of Object.entries(SUBPAGES)) {
      const out = withMeta(html, slug)
      fs.writeFileSync(path.join(dir, `${page}.html`), out)
      fs.mkdirSync(path.join(dir, page), { recursive: true })
      fs.writeFileSync(path.join(dir, page, "index.html"), out)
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
