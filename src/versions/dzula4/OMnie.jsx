// Komentarz (2026-11-02): nowa podstrona „O mnie” przeniesiona ze szkicu scratch/o-mnie/r05.html i dopasowana do obecnej
// strony: przyciski „Zarezerwuj miejsce” (pomarańcz) i „Szczegóły współpracy” (obrys), plakietki bez linków i hovera,
// granat z pomarańczowymi akcentami (węzły osi jak na drodze „Jak pomagam?”, jednostki liczb, znaczniki), subtelne plamy
// błękitu i pomarańczu w tle hero i osi. Poprzednia wersja strony zostaje w OMnieNakladka.jsx.
// Treści oznaczone TYMCZASOWE są przykładowe ze szkicu — do podmiany na dane od Sebastiana.
import { useEffect, useRef, useState } from "react";
import { ACCENT, ANCHOR, CREAM, CTA_BG, FLOOD, HERO_CTA, INK, MUTED, SOFT_LINE, WRAP_X, nbsp, scrollParent, useEntered } from "./heroes/tokens";
import { PageTop } from "./heroes/PageTop";
import { ABOUT, asset } from "./x16/data";
import { briefContent } from "../../data/content-brief";
import { ABOUT_STATS, GOOGLE } from "../../data/cms";
import { Btn, Rise } from "./x16/shared";
import { BODY, H2, H3, HERO_H1, HERO_H1_SIZE } from "./x16/styles";

const SECTION = `${WRAP_X} ${ANCHOR} py-24 lg:py-32 xl:py-40`;
// Jasny pomarańcz na granacie (jak w karcie 6 mies. na stronie głównej).
const HOT_ON_DARK = "#F4A07F";

// Plakietka nad nagłówkiem — jak „Jak pomagam?” na stronie głównej (bez linku i hovera).
const Chip = ({ children, className = "" }) => (
  <span className={`inline-flex rounded-full border bg-white/80 px-4 py-2 text-[16px] font-medium whitespace-nowrap ${className}`} style={{ borderColor: SOFT_LINE, color: INK }}>
    {children}
  </span>
);

function Head({ chip, title, id, lead, center = false }) {
  return (
    <Rise className={`grid max-w-[56rem] gap-6 ${center ? "mx-auto justify-items-center text-center" : "justify-items-start"}`}>
      <Chip>{chip}</Chip>
      <h2 id={id} tabIndex={-1} data-anchor-focus="" className={`${H2} outline-none`}>
        {nbsp(title)}
      </h2>
      {lead && (
        <p className={BODY} style={{ color: MUTED }}>
          {typeof lead === "string" ? nbsp(lead) : lead}
        </p>
      )}
    </Rise>
  );
}

// ── 1. Hero ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Komentarz (2026-11-03): sam tytuł „O mnie”, bez zdjęcia, w stylu h1 jak na pozostałych podstronach (HERO_H1, HERO_H1_SIZE).
function Hero({ delay }) {
  const on = useEntered(delay + 0.1);
  return (
    // Komentarz (2026-11-03): w szarym pasie PageTop z ilustracjami w tle — wspólny początek wszystkich podstron.
    // Komentarz (2026-11-03): układ lewo-prawo jak na Ofercie i FAQ — tytuł po lewej, po prawej zdanie z briefu (lead + tytuł strony).
    <PageTop tall>
      <div
        className={`${WRAP_X} grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-[5vw]`}
        style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(28px)", transition: "opacity 1s, transform 1.1s cubic-bezier(0.22,1,0.36,1)" }}
      >
        <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE}`}>
          O mnie
        </h1>
        <p className={`${BODY} max-w-[38rem] lg:pb-2`} style={{ color: MUTED }}>
          {nbsp("Dyplomowany dietetyk kliniczny, absolwent Pomorskiego Uniwersytetu Medycznego w Szczecinie. W pracy łączę aktualną wiedzę naukową, doświadczenie kliniczne i realne życie człowieka.")}
        </p>
      </div>
    </PageTop>
  );
}

// ── 2. Liczby ────────────────────────────────────────────────────────────────────────────────────────────────────────
// TYMCZASOWE liczby ze szkicu. Komentarz (2026-11-03): jednostka wyszarzona (jak druga linijka nagłówka opinii), nie pomarańczowa.
// Komentarz (2026-11-03, audyt P1): bez „8/10 osób działa samodzielnie” — Sebastian kazał usunąć tę liczbę ze strony głównej
// (komentarze do Wersji 3). Zostają trzy liczby, w jednym rzędzie od sm.
// Komentarz (2026-11-16, komentarze Sebastiana do zakładki E): 5000+ konsultacji 1:1 zamiast „1200+ pacjentów”,
// 55 tys.+ obserwujących (FB, IG, TikTok, YT) zamiast „85 tyś”.
// Od 2026-12: liczby z CMS-a (Sanity).
const STATS = ABOUT_STATS;
function Stats() {
  return (
    <section aria-label="W liczbach" className={`${WRAP_X} pb-20 lg:pb-32`}>
      <Rise as="dl" className="grid gap-y-10 py-6 sm:grid-cols-3 lg:py-12">
        {STATS.map(([n, unit, label], i) => (
          <div key={label} className={`flex flex-col-reverse gap-3 pr-4 ${i ? "sm:border-l sm:pl-6 lg:pl-8" : ""}`} style={{ borderColor: SOFT_LINE }}>
            <dt className="max-w-[22ch] text-[16px] leading-snug" style={{ color: MUTED }}>
              {nbsp(label)}
            </dt>
            <dd className="text-[clamp(2.5rem,1.8rem+2.4vw,4.5rem)] leading-none font-bold tracking-[-0.04em] whitespace-nowrap tabular-nums" style={{ color: ACCENT }}>
              {n}
              {/* Komentarz (2026-11-03): dopiski w pomarańczu (duży tekst, 3,1:1 wystarcza). */}
              <span style={{ color: HERO_CTA }}>{unit}</span>
            </dd>
          </div>
        ))}
      </Rise>
    </section>
  );
}

// ── 3. Historia ──────────────────────────────────────────────────────────────────────────────────────────────────────
// Komentarz (2026-11-03): w dymku na zdjęciu kilka myśli Sebastiana z briefu (aboutPage) zmieniających się co kilka sekund —
// inne niż zasady w dymku hero strony głównej i inne niż napis w finale tej strony.
const QUOTES = [
  "Nie zależy mi na tym, żeby pacjent przez lata był „na diecie”. Chcę, żeby jedzenie znów stało się normalną częścią życia.",
  "Celem nie jest perfekcyjny jadłospis. Celem jest poprawa zdrowia i sposób odżywiania, który można utrzymać.",
  "Nawet najlepiej uzasadnione zalecenie nie będzie skuteczne, jeśli nie da się go wprowadzić w codziennym życiu.",
  "Liczy się to, co rzeczywiście ma znaczenie dla konkretnego człowieka.",
];
const QUOTE_MS = 5500;

function Story() {
  const [q, setQ] = useState(0);
  const [paused, setPaused] = useState(false);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (paused || reduced) return undefined;
    const t = setTimeout(() => setQ((i) => (i + 1) % QUOTES.length), QUOTE_MS);
    return () => clearTimeout(t);
  }, [q, paused, reduced]);
  return (
    <section id="historia" aria-labelledby="om-historia" className={SECTION}>
      <div className="grid gap-12 lg:grid-cols-2 lg:items-center lg:gap-24">
        <Rise className="relative max-w-[560px]">
          <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ backgroundColor: FLOOD }}>
            {/* Komentarz (2026-11-16): aktualne zdjęcie w kolorze, bez plakietki „Kiedyś” (Sebastian: mniej biografii). */}
            <img src={asset("photos/portret-studio.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 20%" }} />
          </div>
          {/* Komentarz (2026-11-03): puenta w dymku 1:1 jak dymek z zasadami w hero strony głównej (biały, obrys #d5dde6, cień,
              imię u góry, cypelek) — nachodzi na zdjęcie od prawej. Cypelek (2026-11-04) na górnej krawędzi, wskazuje twarz Sebastiana. Telefon: pod zdjęciem,
              lekko na nie nachodzi. */}
          <figure
            className="relative z-10 -mt-16 mr-4 ml-auto w-[min(400px,88%)] lg:absolute lg:right-[-14%] lg:bottom-[12%] lg:mt-0 lg:mr-0"
            onMouseEnter={() => setPaused(true)}
            onMouseLeave={() => setPaused(false)}
            onFocus={() => setPaused(true)}
            onBlur={() => setPaused(false)}
          >
            <div className="relative rounded-2xl px-6 py-6" style={{ backgroundColor: "#ffffff", boxShadow: "inset 0 0 0 1px #d5dde6, 0 14px 34px -18px rgba(2,24,48,0.28)" }}>
              <figcaption className="mb-4 flex items-center justify-between text-[16px] font-medium" style={{ color: MUTED }}>
                Sebastian Dzuła
                {/* Kropki jak w dymku hero: aktywna dłuższa, w granacie; cel kliknięcia 24 px. */}
                <span className="flex">
                  {QUOTES.map((text, i) => (
                    <button
                      key={text}
                      type="button"
                      aria-label={`Cytat ${i + 1}`}
                      aria-pressed={i === q}
                      onClick={() => setQ(i)}
                      className="grid h-6 min-w-6 place-items-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#023055]"
                    >
                      <span className="block h-2 rounded-full transition-all" style={{ width: i === q ? 16 : 6, backgroundColor: i === q ? ACCENT : "#9fb0c2" }} />
                    </button>
                  ))}
                </span>
              </figcaption>
              <blockquote key={q} className="bubble-text-in min-h-[4.2em] text-[16px] leading-snug font-medium text-pretty" style={{ color: INK }}>
                {nbsp(QUOTES[q])}
              </blockquote>
              <svg aria-hidden="true" width="23" height="20.7" viewBox="0 0 20 18" className="absolute left-8 -top-[19px] rotate-[170deg]">
                <path d="M4.5 3 L15.5 3 L10 12.5 Z" fill="#d5dde6" stroke="#d5dde6" strokeWidth="4" strokeLinejoin="round" />
                <path d="M5.4 3.6 L14.6 3.6 L10 11.4 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
              </svg>
            </div>
          </figure>
        </Rise>
        <Rise className="grid justify-items-start gap-6">
          {/* Komentarz (2026-11-16): zamiast biografii („Zanim zostałem dietetykiem…”) to, jak Sebastian pracuje dziś.
              Treść z briefu (aboutPage: why „Doświadczenie kliniczne”, science), skrócona. */}
          <Chip>Jak pracuję</Chip>
          <h2 id="om-historia" className={H2}>
            {nbsp("Nauka, praktyka i zdrowy rozsądek.")}
          </h2>
          <p className={`${BODY} max-w-[40rem]`} style={{ color: MUTED }}>
            {nbsp("Praca z pacjentami nauczyła mnie, że podobne objawy mogą mieć bardzo różne przyczyny. Dlatego nie upraszczam problemów bardziej, niż pozwalają na to dostępne informacje.")}
            <br />
            {nbsp("Regularnie analizuję nowe publikacje i przekładam je na rozwiązania, które da się zastosować. Najlepsze zalecenia to te, które działają również wtedy, gdy życie nie przebiega idealnie.")}
          </p>
        </Rise>
      </div>
    </section>
  );
}

// ── 5. Kwalifikacje (bento) ──────────────────────────────────────────────────────────────────────────────────────────
const Ico = ({ d, className = "h-6 w-6", stroke = 1.8 }) => (
  <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={stroke} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    {d.map((p) => (
      <path key={p} d={p} />
    ))}
  </svg>
);
// TYMCZASOWE listy ze szkicu.
// Komentarz (2026-11-03): bez kart „Kursy i szkolenia” i „Członkostwa i certyfikaty” — uczelnia i dwie karty w jednym rzędzie.
// Komentarz (2026-11-16, komentarze Sebastiana): przy specjalistach zdanie kontekstu (jego propozycja); nowa lista obszarów
// (SIBO to problem jelitowy, więc bez „i”).
const QUALS = [
  ["Współpraca ze specjalistami", ["M9 5a3 3 0 1 1 0 6a3 3 0 1 1 0-6", "M17 6.5a2.5 2.5 0 1 1 0 5a2.5 2.5 0 1 1 0-5", "M3 20c0-3 3-5 6-5s6 2 6 5M15 15c3 0 6 1.5 6 4.5"], ["Gastroenterolodzy", "Endokrynolodzy", "Psycholodzy"], "Wiem, że dietetyka nie daje odpowiedzi na wszystkie pytania, dlatego niektóre przypadki konsultuję z innymi specjalistami."],
  ["Najczęstsze obszary pracy", ["M4 19V5M4 19h16", "M8 15l4-4 3 3 5-6"], ["Redukcja masy ciała bez efektu jo-jo", "Przewlekłe zmęczenie i problemy metaboliczne", "Problemy jelitowe o niejasnej przyczynie"]],
];
function Quals() {
  return (
    <section id="kwalifikacje" aria-labelledby="om-kwalifikacje" className={SECTION}>
      <Head chip="Wykształcenie i kwalifikacje" id="om-kwalifikacje" title="Wiedza, która nie kończy się na dyplomie." />
      <div className="mt-16 grid gap-4 md:grid-cols-2 xl:grid-cols-3">
        <Rise as="article" className="grid content-start gap-4 rounded-[32px] p-8 md:col-span-2 lg:p-10 xl:col-span-1" style={{ backgroundColor: ACCENT, color: CREAM }}>
          {/* Komentarz (2026-11-03): ikony jak w polach „…abyśmy mogli ustalić:” na stronie głównej — sama kreska w kolorze
              tekstu karty, 40 px, bez kółka pod spodem. */}
          <span style={{ color: CREAM }}>
            <Ico d={["M2 9l10-5 10 5-10 5z", "M6 11v5c3 2 9 2 12 0v-5"]} className="h-10 w-10" stroke={1.3} />
          </span>
          <h3 className={H3}>{nbsp("Pomorski Uniwersytet Medyczny w Szczecinie")}</h3>
          {/* Komentarz (2026-11-16): bez lat studiów, same tytuły (Sebastian). */}
          <p className="text-[16px] leading-relaxed" style={{ color: "rgba(250,248,244,0.75)" }}>
            {nbsp("Magister dietetyki, dietetyk kliniczny.")}
          </p>
          <p className="text-[16px] leading-relaxed text-pretty" style={{ color: "rgba(250,248,244,0.75)" }}>
            {nbsp("Studia dały mi solidne podstawy, ale wiedza medyczna i żywieniowa nie stoi w miejscu, dlatego regularnie analizuję nowe publikacje i zalecenia.")}
          </p>
        </Rise>
        {/* Komentarz (2026-11-03): środkowa karta w ciemnym granacie (INK) — razem z granatem uczelni i pomarańczem trzy pełne
            kolory jak pola „…abyśmy mogli ustalić:” na stronie głównej, bez białej karty z obrysem. */}
        {QUALS.map(([title, icon, items, intro], i) => {
          const hot = i === QUALS.length - 1;
          return (
          <Rise as="article" key={title} className="grid content-start gap-4 rounded-[32px] p-8" style={{ backgroundColor: hot ? CTA_BG : INK, color: "#ffffff" }}>
            <span style={{ color: hot ? "#ffffff" : CREAM }}>
              <Ico d={icon} className="h-10 w-10" stroke={1.3} />
            </span>
            <h3 className={H3}>{nbsp(title)}</h3>
            {intro && (
              <p className="text-[16px] leading-relaxed text-pretty" style={{ color: "rgba(250,248,244,0.75)" }}>
                {nbsp(intro)}
              </p>
            )}
            <ul className="grid gap-2 text-[16px]" style={{ color: hot ? "#ffffff" : "rgba(250,248,244,0.8)" }}>
              {items.map((x) => (
                <li key={x} className="flex gap-2">
                  <span aria-hidden="true" className="font-bold" style={{ color: hot ? "#ffffff" : HOT_ON_DARK }}>
                    ✓
                  </span>
                  {nbsp(x)}
                </li>
              ))}
            </ul>
          </Rise>
          );
        })}
      </div>
    </section>
  );
}

// ── 6. Jak pracuję ───────────────────────────────────────────────────────────────────────────────────────────────────
const RULES = ["Nie każda dolegliwość wymaga suplementu.", "Nie eliminuję produktów bez powodu.", "Nie zmieniamy dziesięciu rzeczy naraz.", "Jeśli trzeba wsparcia lekarza, mówię o tym wprost."];
// Komentarz (2026-11-03, audyt P2): same zasady — cztery bloki „Teoria / Doświadczenie / Własne doświadczenia / Edukacja”
// usunięte, bo powtarzały „W pracy łączę trzy rzeczy” ze strony głównej. Nagłówek po lewej, zasady po prawej.
function How() {
  return (
    <section id="jak-pracuje" aria-labelledby="om-jak" className={`${SECTION} pt-0! lg:pt-0!`}>
      <div className="grid gap-10 lg:grid-cols-2 lg:items-end lg:gap-[5vw]">
        <Head chip="Jak pracuję" id="om-jak" title="Zasady, których się trzymam." />
        <ul className="grid gap-3">
          {RULES.map((r) => (
            <li key={r} className="flex items-baseline gap-4 text-[clamp(20px,16px+0.4vw,24px)] leading-[1.3] font-bold">
              <span aria-hidden="true" className="h-3 w-3 shrink-0 -translate-y-0.5 rounded-full" style={{ backgroundColor: HERO_CTA }} />
              {nbsp(r)}
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

// ── 7. Media ─────────────────────────────────────────────────────────────────────────────────────────────────────────
// Karty z linkiem: cała karta otwiera nagranie w nowej karcie (plakietka z napisem tylko po najechaniu, od lg).
// Komentarz (2026-11-17, propozycja Sebastiana z komentarza): bez podpisów pod zdjęciami — rodzaje wystąpień jako podtytuł
// pod nagłówkiem, zmieniający się co kilka sekund (MEDIA_KINDS), niezależnie od zdjęć. Nazwy z MEDIA zostają tylko
// w opisach dla czytników ekranu i linku.
const MEDIA_KINDS = ["Konferencje naukowe", "Podcasty", "Wywiady"];
const KIND_MS = 2600;
const KINDS_TEXT = "Konferencje naukowe, podcasty i wywiady.";
function MediaKinds() {
  const [i, setI] = useState(0);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  useEffect(() => {
    if (reduced) return undefined;
    const t = setTimeout(() => setI((n) => (n + 1) % MEDIA_KINDS.length), KIND_MS);
    return () => clearTimeout(t);
  }, [i, reduced]);
  if (reduced) return <span>{KINDS_TEXT}</span>;
  return (
    <>
      <span className="sr-only">{KINDS_TEXT}</span>
      <span aria-hidden="true" key={i} className="bubble-text-in inline-block font-semibold" style={{ color: INK }}>
        {MEDIA_KINDS[i]}
        <span style={{ color: HERO_CTA }}>.</span>
      </span>
    </>
  );
}
// Komentarz (2026-11-26, mail Sebastiana): linki do nagrań; podcast z czarnym tłem był dla marki suplementów (Health Labs),
// więc bez nazwy, tylko link; studio ZERO potwierdzone (Kanał Zero); doszedł „Wywiad medyczny” w TVN24+ z jego zdjęciem.
// Pola: zdjęcie, kadr, nazwa i opis (dla czytników ekranu), link, napis na plakietce po najechaniu.
const MEDIA = [
  ["photos/stage-konferencja.jpg", "50% 30%", "Konferencja naukowa", "Wykład „Zdrowe jelita, zdrowa skóra”"],
  ["photos/tvn24-wywiad-medyczny.webp", "50% 40%", "Wywiad medyczny w TVN24+", "Przemysł spożywczy a nasze zdrowie", "https://tvn24.pl/plus/podcasty/wywiad-medyczny/przemysl-spozywczy-a-nasze-zdrowie-co-jest-mitem-a-co-prawda-vc8789064", "Obejrzyj wywiad"],
  // Odcinek S07E55 „Liczyć kalorie czy słuchać swojego organizmu?” ze strony wswoimtempie.cityfit.pl.
  ["photos/podcast-cityfit.jpg", "50% 40%", "Podcast CityFit „W swoim tempie”", "Liczyć kalorie czy słuchać swojego organizmu?", "https://podcasts.apple.com/pl/podcast/s07e55-liczy%C4%87-kalorie-czy-s%C5%82ucha%C4%87-swojego-organizmu/id1671451365?i=1000789387607", "Posłuchaj odcinka"],
  ["photos/portret-studio.jpg", "50% 25%", "Podcast", "Rozmowa o zdrowiu i żywieniu", "https://www.youtube.com/watch?v=FrpGusglpv4", "Obejrzyj rozmowę"],
  ["photos/panel-dyskusyjny.jpg", "50% 50%", "Konferencja naukowa", "Wystąpienie"],
  ["photos/studio-zero.jpg", "50% 0%", "Kanał Zero", "Rozmowa w studiu", "https://www.youtube.com/watch?v=nTZ8GB1P8Yg", "Obejrzyj rozmowę"],
];
// Komentarz (2026-11-03): karuzela — karty w poziomym pasku z przyciąganiem, wychodzącym za prawą krawędź, strzałki obok
// nagłówka (jak „Jak pracujemy?” na stronie głównej); na telefonie przewijanie palcem.
// Komentarz (2026-11-03): hover strzałek jak na stronie głównej — delikatne szare tło.
const ARROW = "flex h-12 w-12 items-center justify-center rounded-full border border-[#d5dde6] bg-white text-[#0d2236] transition-colors duration-200 enabled:hover:border-[#9fb0c2] enabled:hover:bg-[#0d2236]/[0.05] disabled:cursor-default disabled:opacity-35";
function Media() {
  const trackRef = useRef(null);
  const [edge, setEdge] = useState({ start: true, end: false });
  const measure = () => {
    const t = trackRef.current;
    if (!t) return;
    setEdge({ start: t.scrollLeft < 4, end: t.scrollLeft > t.scrollWidth - t.clientWidth - 4 });
  };
  useEffect(() => {
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);
  const go = (dir) => {
    const t = trackRef.current;
    const card = t?.querySelector("li");
    if (!t || !card) return;
    t.scrollBy({ left: dir * (card.offsetWidth + 24), behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  return (
    // Komentarz (2026-11-04): sekcja bez bocznego marginesu (WRAP_X tylko na nagłówku), żeby pasek kart sięgał krawędzi ekranu
    // także powyżej 1480 px. Wcześniej ujemny margines liczył --gx względem węższego wnętrza sekcji i karty ucinały się
    // na szerokich ekranach.
    <section id="media" aria-labelledby="om-media" className={`${ANCHOR} overflow-hidden py-24 lg:py-32 xl:py-40`} style={{ backgroundColor: FLOOD }}>
      <div className={`${WRAP_X} flex flex-wrap items-end justify-between gap-8`}>
        <Head chip="Wystąpienia i media" id="om-media" title="Mówię o zdrowiu bez mitów, na scenie i przed kamerą." lead={<MediaKinds />} />
        <div className="hidden items-center gap-2 md:flex">
          <button type="button" onClick={() => go(-1)} disabled={edge.start} aria-label="Poprzednie wystąpienie" className={ARROW}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
          </button>
          <button type="button" onClick={() => go(1)} disabled={edge.end} aria-label="Następne wystąpienie" className={ARROW}>
            <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
          </button>
        </div>
      </div>
      <ul
        ref={trackRef}
        onScroll={measure}
        aria-label="Wystąpienia i media"
        // Komentarz (2026-11-03): pasek na całą szerokość ekranu, bez wygaszania krawędzi i bez cieni kart (karty po prostu
        // dochodzą do krawędzi ekranu).
        className="mt-6 flex snap-x snap-mandatory scroll-px-6 gap-6 overflow-x-auto px-6 pt-2 pb-2 [scrollbar-width:none] md:max-lg:scroll-px-10 md:max-lg:px-10 lg:mt-10 lg:scroll-px-[var(--gx)] lg:px-[var(--gx)] [&::-webkit-scrollbar]:hidden"
      >
        {MEDIA.map(([src, pos, name, meta, href, cta]) => (
          // Komentarz (2026-11-16): wszystkie zdjęcia są pionowe, a kadr 16:10 ucinał je źle (np. scena bez dołu sylwetki) —
          // karty pionowe 4:5, węższe, żeby obok mieściło się kilka.
          <li key={src} className="group flex w-[72vw] flex-col max-w-[420px] shrink-0 snap-start overflow-hidden rounded-[32px] bg-white md:w-[40vw] lg:w-[min(28vw,440px)]">
            {(() => {
              const body = (
                <>
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img src={asset(src)} alt={href ? "" : `${name}: ${meta}`} draggable="false" className="h-full w-full object-cover transition-transform duration-[800ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" style={{ objectPosition: pos }} />
                    {/* Komentarz (2026-11-17): „Posłuchaj odcinka” jako plakietka na zdjęciu, dopiero po najechaniu (od lg); na telefonie
                        i tablecie bez niej — cała karta i tak jest linkiem. */}
                    {href && (
                      <span className="absolute bottom-4 left-4 hidden items-center gap-2 rounded-full bg-white px-4 py-2 text-[16px] font-semibold opacity-0 transition-opacity duration-300 group-hover:opacity-100 group-focus-within:opacity-100 lg:inline-flex" style={{ color: CTA_BG }} aria-hidden="true">
                        {cta}
                        <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17 17 7M9 7h8v8" /></svg>
                      </span>
                    )}
                  </div>
                </>
              );
              return href ? (
                <a href={href} target="_blank" rel="noopener noreferrer" className="flex flex-1 flex-col rounded-[32px] outline-none focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-[#023055]" aria-label={`${name}: ${meta} (otwiera się w nowej karcie)`}>
                  {body}
                </a>
              ) : (
                body
              );
            })()}
          </li>
        ))}
      </ul>
    </section>
  );
}

// ── 8. Przemiany pacjentów ───────────────────────────────────────────────────────────────────────────────────────────
// Komentarz (2026-11-26): prawdziwe historie od Sebastiana (content-brief: patientCases, zmienione imiona) zamiast szkicu.
// Cztery części jak w mailu: problem, cel współpracy, co udało się zmienić, efekty (pogrubienia z maila).
const CASES = briefContent.patientCases;
const CASE_PARTS = [
  ["problem", "Problem"],
  ["goal", "Cel współpracy"],
  ["change", "Co udało się zmienić"],
];
function Cases() {
  return (
    <section id="efekty" aria-labelledby="om-efekty" className={SECTION}>
      <Head chip="Efekty współpracy" id="om-efekty" title="Przemiany moich pacjentów." lead="Prawdziwe historie moich pacjentów. Imiona zostały zmienione." />
      <div className="mt-16 grid gap-6 lg:grid-cols-3">
        {CASES.map((c) => (
          <Rise as="article" key={c.name} className="flex flex-col gap-6 rounded-[32px] p-8" style={{ backgroundColor: FLOOD }}>
            <p className="text-[24px] font-bold">{c.name}</p>
            <dl className="grid gap-4">
              {CASE_PARTS.map(([k, dt]) => (
                <div key={k}>
                  <dt className="text-[16px] font-bold" style={{ color: k === "change" ? "#C4522A" : ACCENT }}>
                    {dt}
                  </dt>
                  <dd className="mt-1 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                    {nbsp(c[k])}
                  </dd>
                </div>
              ))}
            </dl>
            {/* Efekty na dole karty, pod linią — liczby i cytaty pogrubione w granacie, jak w mailu. */}
            <div className="mt-auto border-t pt-6" style={{ borderColor: SOFT_LINE }}>
              <p className="text-[16px] font-bold" style={{ color: ACCENT }}>
                Efekty
              </p>
              <p className="mt-1 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                {c.effect.map((part, i) =>
                  typeof part === "string" ? (
                    <span key={i}>{nbsp(part)}</span>
                  ) : (
                    <strong key={i} className="font-bold" style={{ color: INK }}>
                      {nbsp(part.b)}
                    </strong>
                  ),
                )}
              </p>
            </div>
          </Rise>
        ))}
      </div>
      {/* Ocena i liczba opinii Google z CMS-a („ze 120”, ale „z 44”). */}
      <Rise className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 rounded-3xl border px-8 py-6" style={{ borderColor: SOFT_LINE }}>
        <span aria-hidden="true" className="text-[20px] tracking-[2px]" style={{ color: "#f2a33a" }}>
          ★★★★★
        </span>
        <span className="text-[20px] font-bold">{GOOGLE.rating}</span>
        <span style={{ color: MUTED }}>średnia {GOOGLE.count >= 100 && GOOGLE.count < 200 ? "ze" : "z"} {GOOGLE.count} opinii w Google</span>
      </Rise>
    </section>
  );
}

// ── 9. Zdjęcie z cytatem ─────────────────────────────────────────────────────────────────────────────────────────────
// Komentarz (2026-11-16, komentarze Sebastiana): sekcja „Prywatnie” usunięta; zostaje tylko szerokie zdjęcie z sesji 2026-10
// (IMG_4415, przy biurku) z cytatem, cytat większy, żeby mocniej go wyróżnić.
const QUOTE_PHOTO = "Nie uważam, że kalorie są najważniejszą rzeczą w życiu. Chcę pomóc Ci zbudować sposób jedzenia, który zostawia miejsce na normalne życie.";
function QuotePhoto() {
  return (
    <section aria-label="Cytat" className={SECTION} style={{ backgroundColor: FLOOD }}>
      <Rise as="figure" className="group relative isolate min-h-[480px] overflow-hidden rounded-[32px] md:min-h-[560px] 2xl:min-h-[640px]" style={{ backgroundColor: INK }}>
        <img src={asset("photos/sesja-2026-10/web/IMG_4415-2000.jpg")} alt="" className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1200ms] ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]" style={{ objectPosition: "50% 28%" }} />
        {/* Rozmycie i przyciemnienie dołu — biały cytat czytelny na zdjęciu. */}
        <div
          aria-hidden="true"
          className="absolute inset-x-0 top-[40%] bottom-0 z-[1] backdrop-blur-[16px]"
          style={{ maskImage: "linear-gradient(to bottom, transparent, #000 70%)", WebkitMaskImage: "linear-gradient(to bottom, transparent, #000 70%)" }}
        />
        <div aria-hidden="true" className="absolute inset-0 z-[1]" style={{ background: "linear-gradient(to bottom, transparent 35%, rgba(13,34,54,.75))" }} />
        <blockquote className="absolute right-8 bottom-8 left-8 z-[2] max-w-[48rem] text-[clamp(28px,18px+1.6vw,48px)] leading-[1.2] font-bold tracking-[-0.02em] text-balance text-white lg:right-14 lg:bottom-14 lg:left-14">
          {nbsp(QUOTE_PHOTO)}
        </blockquote>
      </Rise>
    </section>
  );
}

// ── 10. Finał — słowa wypełniane granatem w tempie przewijania (jak finał na pozostałych podstronach) ──────────────
const FILL_FROM = "#d5dde6";
function Finale({ Link, text }) {
  const ref = useRef(null);
  const [p, setP] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0));
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const sc = scrollParent(el) ?? window;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = sc === window ? window.innerHeight : sc.clientHeight;
      const top0 = sc === window ? 0 : sc.getBoundingClientRect().top;
      const r = el.getBoundingClientRect();
      const start = top0 + vh * 0.9;
      const end = top0 + vh * 0.4;
      setP(Math.min(1, Math.max(0, (start - (r.top + r.height / 2)) / (start - end))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const words = nbsp(text).split(" ");
  const lit = p * words.length;
  return (
    <section aria-label="Podsumowanie" className={`${WRAP_X} py-24 lg:py-40`}>
      <div className="mx-auto grid max-w-[60rem] justify-items-center gap-12 text-center">
        <p ref={ref} className={`${H2} max-w-[22ch]`}>
          {words.map((w, k) => (
            <span key={k} style={{ color: k < lit ? ACCENT : FILL_FROM, transition: "color 0.35s ease" }}>
              {w}
              {k < words.length - 1 ? " " : ""}
            </span>
          ))}
        </p>
        <div className="flex flex-wrap justify-center gap-4">
          <Btn Link={Link} to="/kontakt#formularz">
            Zarezerwuj miejsce
          </Btn>
          <Btn Link={Link} to="/oferta" tone="ghost">
            Szczegóły współpracy
          </Btn>
        </div>
      </div>
    </section>
  );
}

export function OMniePage({ Link, delay = 0 }) {
  return (
    <div className="font-urbanist bg-white" style={{ color: INK }}>
      <Hero Link={Link} delay={delay} />
      {/* Komentarz (2026-11-03): liczby pod historią (wcześniej tuż pod hero). */}
      <Story />
      <Stats />
      <Quals />
      <How />
      <Media />
      <Cases />
      <QuotePhoto />
      <Finale Link={Link} text={`${ABOUT.brand.lines[0]} ${ABOUT.brand.lines[1]}`} />
    </div>
  );
}
