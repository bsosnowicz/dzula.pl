// Kopia fb2/Footer.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { briefContent as content } from "./data/content-brief";

// Main (2026-10-29): w stopce logo z nawigacji (brand/logo-kolo.webp, ten sam kadr) zamiast napisu „Dzuła” — na granacie
// w kolorze kremowym (filtr zamienia jasność logo na przezroczystość, kolor stały).
// Komentarz (2026-10-31): logo jak w pasku nawigacji („Dzuła.dietetyk” z Figmy), w jasnej wersji na granatowe tło.
function FooterWordmark({ className }) {
  return <img src={`${import.meta.env.BASE_URL}brand/logo-figma-light.svg`} alt="" className={className} />;
}

// Main - feedback (2026-10-21): podstrony z maila klienta — Oferta / O mnie / FAQ / Kontakt (bez osobnej strony Media).
const NAV = [
  { label: "Start", href: "/" },
  { label: "Oferta", href: "/oferta" },
  { label: "O mnie", href: "/o-mnie" },
  { label: "FAQ", href: "/faq" },
  { label: "Kontakt", href: "/kontakt" },
];
const LEGAL = content.footer.links.filter((l) => l !== "Instagram" && l !== "Kontakt");

const LINK = "transition-colors hover:text-[#F4A07F] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white";

// Logo Everyway 1:1 z everyway-portfolio/src/components/Logo.astro (Figma „Everyway Internal”, node 409:2102 — wersja
// na ciemne tło): znak z czterech zaokrąglonych belek, strzałka i napis „Everyway” w Inter Display (Inter, opsz 32, 400).
function EverywayLogo({ className }) {
  return (
    <svg className={className} viewBox="-2 0 185 48" role="img" aria-label="Everyway Studio" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <clipPath id="ew-credit-clip">
          <rect x="15.18" y="5.72" width="22.057" height="37.252" />
        </clipPath>
      </defs>
      <g clipPath="url(#ew-credit-clip)" fill="#b8b8b8">
        <g transform="translate(18.73 24.35)">
          <rect x="-3.5535" y="-18.626" width="7.107" height="37.252" rx="3.5535" />
          <rect x="-3.5535" y="-18.626" width="7.107" height="37.252" rx="3.5535" transform="rotate(45)" />
          <rect x="-3.5535" y="-18.626" width="7.107" height="37.252" rx="3.5535" transform="rotate(-45)" />
          <rect x="-3.5535" y="-18.626" width="7.107" height="37.252" rx="3.5535" transform="rotate(90)" />
        </g>
      </g>
      <path
        transform="translate(-1.485 10.247)"
        d="M3.55363 14.2145C3.55363 14.2145 12.0699 14.2145 18.6259 14.2145M7.84249 24.9979C12.7236 20.1168 13.7448 19.0957 18.6259 14.2145C13.984 9.57263 7.96503 3.55363 7.96503 3.55363"
        fill="none"
        stroke="#ffffff"
        strokeWidth="7.10725"
        strokeLinecap="round"
      />
      <text x="113.2" y="36.53" textAnchor="middle" fill="#ffffff" fontFamily="Inter, sans-serif" fontSize="33.576" letterSpacing="-0.6715" style={{ fontVariationSettings: "'opsz' 32", fontWeight: 400 }}>
        Everyway
      </text>
    </svg>
  );
}

// Komentarz (2026-10-31): pasek na całą szerokość pod stopką, w najciemniejszym kolorze palety (INK #0d2236).
// Komentarz (2026-11-03): po lewej prawa autorskie, po prawej „dzula.pl © by” z logo Everyway (nasze assety: znak + Inter
// Display); na telefonie jedno pod drugim, wyśrodkowane.
export function CreditBar() {
  return (
    // Komentarz (2026-11-03): czarne tło — najciemniejsze na stronie; wcześniejszy INK #0d2236 był jaśniejszy od samej stopki
    // (#061b2e), więc pasek wyglądał jak obcy element.
    <div className="px-6 py-5 md:px-10 lg:px-[var(--gx,2.5rem)]" style={{ backgroundColor: "#000000" }}>
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-3 text-center text-[12px] font-medium tracking-[0.02em] text-white/55 sm:flex-row sm:justify-between lg:max-w-[var(--gx-maxw,1400px)]">
        <p>
          © {new Date().getFullYear()} {content.footer.name}. Wszelkie prawa zastrzeżone.
        </p>
        <p className="flex items-center gap-2">
          dzula.pl © by
          <a href="https://everyway.studio" target="_blank" rel="noreferrer" className={`inline-flex opacity-80 hover:opacity-100 ${LINK}`}>
            <EverywayLogo className="h-[24px] w-auto" />
          </a>
        </p>
      </div>
    </div>
  );
}

const HEAD = "text-[12px] font-bold tracking-[0.14em] text-white/45 uppercase";
const ITEM = `text-[16px] font-medium text-white/85 ${LINK}`;

function InstagramIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.6" fill="currentColor" />
    </svg>
  );
}

// Komentarz (2026-11-03): nowy układ stopki, wspólny dla strony głównej i podstron (FooterBody):
// marka (logo, kim jest, obszary pracy, przycisk do formularza) | strony | Instagram i dokumenty; pod spodem cienka kreska
// i zastrzeżenie drobnym tekstem; na samym dole pasek z prawami autorskimi i logo Everyway.
// top — dodatkowy odstęp u góry (strona główna: nad stopką leżą dłonie ze zdjęcia z „Kilka słów ode mnie”).
export function FooterBody({ link: RouterLink, top = false }) {
  const { footer } = content;
  const go = (item, className) =>
    RouterLink ? (
      <RouterLink to={item.href} className={className}>
        {item.label}
      </RouterLink>
    ) : (
      <a href={import.meta.env.BASE_URL + item.href.slice(1)} className={className}>
        {item.label}
      </a>
    );
  return (
    <footer className="bg-navy font-urbanist text-white">
      <div className={`mx-auto max-w-[1400px] px-6 pb-14 md:px-10 lg:max-w-[var(--gx-maxw,1400px)] lg:px-[var(--gx,2.5rem)] lg:pb-16 ${top ? "pt-20 md:pt-36" : "pt-16 lg:pt-24"}`}>
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-[1.4fr_1fr_1fr] lg:gap-16">
          <div className="col-span-2 lg:col-span-1">
            <a href={import.meta.env.BASE_URL} aria-label="Dzuła — strona główna" className={`inline-block leading-none ${LINK}`}>
              {/* Logo z marginesem 1 px w viewBox (2026-11-03, krawędzie liter się ucinały) — wysokość większa, żeby litery miały ten sam rozmiar. */}
              <FooterWordmark className="h-[32px] w-auto sm:h-9" />
            </a>
            <p className="mt-5 text-[16px] text-white/70">
              {footer.name}, {footer.title}
            </p>
            <p className="mt-2 text-[16px] text-white/45">{footer.tagline.split(" | ").join(" · ")}</p>
            {RouterLink && (
              <RouterLink
                to="/kontakt#formularz"
                className="mt-8 inline-flex h-12 items-center justify-center rounded-full px-6 text-[16px] font-semibold transition hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
                style={{ boxShadow: "inset 0 0 0 1.5px rgba(250,248,244,0.35)", color: "#faf8f4" }}
              >
                Zarezerwuj miejsce
              </RouterLink>
            )}
          </div>
          <nav aria-label="Stopka — strony">
            <p className={HEAD}>Strony</p>
            <ul className="mt-5 grid gap-3">
              {NAV.map((item) => (
                <li key={item.href}>{go(item, ITEM)}</li>
              ))}
            </ul>
          </nav>
          <div>
            <p className={HEAD}>Obserwuj</p>
            <a href={content.instagram.url} target="_blank" rel="noreferrer" className={`mt-5 inline-flex items-center gap-2 ${ITEM}`}>
              <InstagramIcon className="h-5 w-5" />@{content.instagram.handle}
            </a>
            <p className={`${HEAD} mt-10`}>Dokumenty</p>
            <ul className="mt-5 grid gap-3">
              {LEGAL.map((label) => (
                <li key={label}>
                  {/* TYMCZASOWE — regulamin i politykę prywatności klient doślę. */}
                  <a href="#" className={ITEM}>
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        {/* TYMCZASOWE zastrzeżenie — brak w briefie, do potwierdzenia z klientem. */}
        <div className="mt-14 border-t pt-8 lg:mt-20" style={{ borderColor: "rgba(250,248,244,0.12)" }}>
        <p className="max-w-[90ch] text-[12px] leading-[1.7] text-white/50">
          Informacje zamieszczone na tej stronie, w tym teksty, grafiki i inne materiały, mają charakter wyłącznie informacyjny i
          edukacyjny. Nie stanowią porady medycznej ani dietetycznej i nie zastępują konsultacji ze specjalistą. Każda współpraca
          zaczyna się od analizy Twojej indywidualnej sytuacji: wyników badań, objawów, leków i stylu życia. W przypadku problemów
          zdrowotnych skonsultuj się z lekarzem.
        </p>
        </div>
      </div>
      <CreditBar />
    </footer>
  );
}

// mainType (MAIN, 2026-10-14): logotyp w Urbanist zamiast Cormorant, drobne teksty min. 13 px.
// link: komponent linku wersji (Link z routerem Main74) — przejście na podstronę bez przeładowania; bez niego zwykłe <a>.
export default function Footer({ link }) {
  return <FooterBody link={link} top />;
}
