// MAIN DZULA poprawki (2026-10-26): kopia dzula/szyna.jsx z poprawkami copy wg maila i briefu klienta.
// MAIN DZULA (2026-10-26): kopia proto5/szyna.jsx („Podstrony 5”) — używane Oferta, O mnie, Kontakt.
// Prototyp 5 (2026-10-26): kopia x16c/szyna.jsx — zmiany tutaj nie dotykają „Main – szyna”.
import { useEffect, useRef, useState } from "react";
import { Doodle } from "./heroes/common";
import { PageTop } from "./heroes/PageTop";
import { ACCENT, ANCHOR, CREAM, DOT_BG, FLOOD, FOCUS, HERO_CTA, INK, MUTED, NAV_PAD, SKY, WRAP_X, nbsp, useEntered, useReducedMotion } from "./heroes/tokens";
import { ABOUT, CONTACT, CTA, FAQ, FAQ_BY_ID, FAQ_PAGE, INCLUDE_GROUPS, LEADS, MEDIA_PHOTOS, OFFER, PHOTO, SECONDARY, SPEAK, TITLES, questions, splitAnswer } from "./x16/data";
import { useFaqOpen } from "./x16/hooks";
import { Arrow, Btn, Check, Collapse, ContactForm, Plus, Rich } from "./x16/shared";
import { BODY, H2, H3, HERO_H1, HERO_H1_SIZE } from "./x16/styles";

// ══ Rodzina „Szyna” (Main110, 2026-10-22) ════════════════════════════════════════════════════════════════════════════
// Powtarzalne treści (obszary pomocy, zasady, kroki, powody, wystąpienia, pytania) ułożone w poziome rzędy kart
// przewijane w bok — rząd wychodzi za prawą krawędź, strzałki obok nagłówka (nieaktywne na końcach). Pod hero
// zawsze jedna szyna wystająca poza ekran; pozostałe sekcje spokojne, dwukolumnowe. Na telefonie przewija się palcem.

const LINE = "#e0e8f0";
const SECTION = `${WRAP_X} ${ANCHOR} py-24 lg:py-32 xl:py-40`; // 2026-10-30: więcej oddechu (było py-20 lg:py-28)

function PageWrap({ children }) {
  return (
    <div className="font-urbanist bg-white" style={{ color: INK }}>
      {children}
    </div>
  );
}

// MAIN DZULA (2026-10-26): dawna szyna (rząd kart przewijany w bok ze strzałkami) to teraz zwykła siatka — wszystkie
// karty widać od razu, bez przewijania. cols — klasy kolumn siatki (od sm/lg).
function Rail({ head, children, label, align = "stretch", className = "", cols = "sm:grid-cols-2 lg:grid-cols-4" }) {
  return (
    <div className={className}>
      {head && <div className={WRAP_X}>{head}</div>}
      <ul aria-label={label} className={`${WRAP_X} ${head ? "mt-10 lg:mt-12" : ""} grid gap-4 ${cols} ${align === "start" ? "items-start" : ""}`}>
        {children}
      </ul>
    </div>
  );
}

const Slide = ({ children, className = "", style }) => (
  <li className={`min-w-0 ${className}`} style={style}>
    {children}
  </li>
);
const Card = ({ children, className = "", dark = false }) => (
  <div className={`flex h-full flex-col rounded-[32px] p-8 lg:p-10 ${className}`} style={dark ? { backgroundColor: ACCENT, color: CREAM } : { backgroundColor: FLOOD }}>
    {children}
  </div>
);

// MAIN DZULA (2026-10-26): tytuł, lead i przyciski jeden pod drugim (jak hero FAQ), zamiast tytułu i leadu obok siebie.
// split — układ lewo-prawo jak w hero FAQ: tytuł po lewej, tekst po prawej, bez przycisku (Oferta, 2026-11-03).
function Hero({ Link, delay, title, lead, page, side, bare = false, cta, split = false }) {
  const on = useEntered(delay + 0.1);
  if (split)
    return (
      <div className={`${WRAP_X} grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-[5vw]`} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: "opacity 1s, transform 1.1s cubic-bezier(0.22,1,0.36,1)" }}>
        <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE} max-w-[16ch]`}>
          {nbsp(title)}
        </h1>
        <p className={`${BODY} max-w-[38rem] lg:pb-2`} style={{ color: MUTED }}>
          {nbsp(lead)}
        </p>
      </div>
    );
  return (
    <div className={`${bare ? "" : WRAP_X} grid gap-12 pb-14 lg:pb-16 ${side ? "lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:gap-[5vw]" : ""}`} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: "opacity 1s, transform 1.1s cubic-bezier(0.22,1,0.36,1)" }}>
      <div>
      <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE} max-w-[20ch]`}>
        {nbsp(title)}
      </h1>
      {(Array.isArray(lead) ? lead : [lead]).map((t, i) => (
        <p key={t} className={`${BODY} ${i ? "mt-4" : "mt-8"} max-w-[40rem]`} style={{ color: MUTED }}>
          {nbsp(t)}
        </p>
      ))}
      {/* MAIN DZULA (2026-10-26): jedno CTA na podstronę — „Dołącz…” jest stale w nawigacji. Oferta: tylko główne,
          O mnie: bez przycisków, Kontakt: „Wypełnij formularz”. */}
      {page !== "oMnie" && cta !== false && (
        <div className="mt-10 flex flex-wrap gap-4">
          {cta ?? (
          <Btn Link={Link} to={page === "kontakt" ? "#formularz" : "/kontakt#formularz"}>
            {page === "kontakt" ? CONTACT.steps[0].title : CTA}
          </Btn>
          )}
        </div>
      )}
      </div>
      {side && <div>{typeof side === "function" ? side(on) : side}</div>}
    </div>
  );
}

// ── Prawa strona hero (MAIN DZULA poprawki, 2026-10-26) ─────────────────────────────────────────────────────────────
// Odręczne ilustracje jak w „Podstrony v2” (kreska z filarów strony głównej, rysowane raz przy wejściu): Oferta — notes,
// O mnie — kompas, FAQ — znak zapytania, Kontakt — koperta.
const heroDoodle = (name) => (on) => <Doodle name={name} draw={on} delay={0.3} className="mx-auto w-[280px] sm:w-[360px] lg:w-full lg:max-w-[560px]" />;

// „Co zawiera współpraca?” — kopia IncludesGroups z x16/shared z listą narzędzi przy „Dopasowane narzędzie żywieniowe”
// (we wspólnym komponencie lista z briefu się nie wyświetlała).
// Komentarz Sebastiana (2026-10-28): kolejność etapów — numer 1–4 nad każdym etapem i pionowa oś ze strzałką w dół
// wzdłuż całego etapu, żeby było widać, jak to czytać.
// cols — klasy kolumn (FAQ: dwie kolumny w wąskiej kolumnie odpowiedzi, 2026-11-03).
export function IncludesGroups({ className = "", cols = "md:grid-cols-2 lg:grid-cols-4" }) {
  return (
    <ol className={`grid gap-10 ${cols} ${className}`}>
      {INCLUDE_GROUPS.map((g, gi) => (
        <li key={g.title} className="flex flex-col">
          <div className="flex items-center gap-2">
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full text-[16px] font-bold" style={{ backgroundColor: ACCENT, color: CREAM }} aria-hidden="true">
              {gi + 1}
            </span>
            <p className="text-[20px] font-bold tracking-tight lg:text-[20px]">
              <span className="sr-only">Etap {gi + 1}: </span>
              {g.title}
            </p>
          </div>
          <div className="relative mt-4 flex-1 pb-8 pl-[32px]">
            <span aria-hidden="true" className="absolute top-0 bottom-2 left-[17px] w-[2px] -translate-x-1/2 rounded-full" style={{ backgroundColor: ACCENT, opacity: 0.25 }} />
            <svg aria-hidden="true" viewBox="0 0 16 10" className="absolute bottom-0 left-[17px] h-3 w-4 -translate-x-1/2" fill="none" stroke={ACCENT} strokeOpacity="0.45" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M2 2 8 8 14 2" />
            </svg>
          <ul className="space-y-6">
            {OFFER.includes.slice(g.from, g.to).map((item) => (
              <li key={item.title}>
                <p className="text-[16px] leading-snug font-semibold">{nbsp(item.title)}</p>
                {item.text.map((t) => (
                  <p key={t} className="mt-2 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                    {nbsp(t)}
                  </p>
                ))}
                {item.list && (
                  <ul className="mt-2 space-y-1">
                    {item.list.map((l) => (
                      <li key={l} className="flex gap-2 text-[16px] leading-snug" style={{ color: MUTED }}>
                        <span aria-hidden="true" className="mt-[0.5em] h-1 w-1 shrink-0 rounded-full" style={{ backgroundColor: ACCENT }} />
                        {nbsp(l)}
                      </li>
                    ))}
                  </ul>
                )}
              </li>
            ))}
          </ul>
          </div>
        </li>
      ))}
    </ol>
  );
}


// Hero + szyna pod nim (wspólne tło w kropki).
// Komentarz (2026-11-03): hero w szarym pasie PageTop (wspólny początek podstron, ilustracje w tle zamiast rysunku obok).
function HeroWithRail({ hero, rail }) {
  return (
    <>
      <PageTop>{hero}</PageTop>
      <section className="pb-24 lg:pb-32 xl:pb-40">{rail}</section>
    </>
  );
}

const Muted = ({ children, className = "" }) => (
  <p className={`${BODY} ${className}`} style={{ color: MUTED }}>
    {children}
  </p>
);

// Sekcja dwukolumnowa: nagłówek | treść.
// aside — treść pod nagłówkiem w lewej kolumnie (MAIN DZULA: Kontakt).
// titleClass — krój nagłówka (Oferta: SEC_H, reszta podstron: H2).
// before — element nad tytułem lewej kolumny (dawniej plakietka Google na Kontakcie, usunięta 2026-11-04).
function Split({ id, labelId, title, children, className = "", aside, before, titleClass = H2 }) {
  return (
    <section id={id} aria-labelledby={labelId} className={`${SECTION} ${className}`}>
      <div className="grid gap-8 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[5vw]">
        {/* Z aside lewa kolumna jest przyklejona przy przewijaniu długiej treści po prawej (jak formularz w „Podstrony”). */}
        <div className={aside ? "lg:sticky lg:top-[calc(var(--nav-h,89px)+40px)] lg:self-start" : undefined}>
          {before}
          <h2 id={labelId} tabIndex={-1} data-anchor-focus="" className={`${titleClass} outline-none`}>
            {title}
          </h2>
          {aside}
        </div>
        <div>{children}</div>
      </div>
    </section>
  );
}

function Finale({ Link, title, text, cta = CTA, second }) {
  return (
    <section aria-label="Podsumowanie" className={`${WRAP_X} pt-8 pb-24 lg:pb-36`}>
      <div className="grid gap-8 rounded-[32px] p-8 sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:p-16" style={{ backgroundColor: ACCENT, color: CREAM }}>
        <div>
          <p className="text-[32px] leading-[1.3] font-bold tracking-[-0.03em] text-balance lg:text-[44px]">{title}</p>
          {text && (
            <p className={`${BODY} mt-6 max-w-[38rem]`} style={{ color: "rgba(250,248,244,0.8)" }}>
              {nbsp(text)}
            </p>
          )}
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Btn Link={Link} to="/kontakt#formularz">
            {cta}
          </Btn>
          {second}
        </div>
      </div>
    </section>
  );
}

// ══ OFERTA ════════════════════════════════════════════════════════════════════════════════════════════════════════════
// Komentarz (2026-10-30): wszystkie nagłówki sekcji Oferty jak „W czym najczęściej pomagam?” (H3), zamiast dużego H2.
// Od 2026-10-30 (hierarchia jak na stronie głównej): nagłówki sekcji Oferty w dużym H2, jak na pozostałych stronach.
const SEC_H = H2;

// „W czym najczęściej pomagam?” (komentarz 2026-10-30): bento 2×2 zamiast czterech małych kart — szerokie i wąskie
// karty na przemian (3/5 + 2/5, potem odwrotnie), duży odręczny rysunek w każdej (rysuje się przy wejściu w widok,
// potem delikatnie się unosi), koralowe akcenty w detalach rysunków (numery i znacznik u góry karty usunięte 2026-10-30).
const HELP_DOODLES = ["badania", "jelita", "waga", "talerz"];
const HELP_SPAN = ["lg:col-span-3", "lg:col-span-2", "lg:col-span-2", "lg:col-span-3"];

function useSeen(ref) {
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || seen) return undefined;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setSeen(true), { threshold: 0.35 });
    io.observe(el);
    return () => io.disconnect();
  }, [ref, seen]);
  return seen;
}

const HELP_SHORT = [
  "Niedobory żelaza, ferrytyny i witaminy B12, nieprawidłowe wyniki badań, przewlekłe zmęczenie i problemy metaboliczne.",
  "Wzdęcia, bóle brzucha, refluks, zaparcia, biegunki, IBS i trudności z tolerancją produktów, bez przypadkowych eliminacji.",
  "Redukcja bez kolejnego okresu „bycia na diecie”: sposób jedzenia, który prowadzi do celu i pozwala utrzymać efekty.",
  "Nieregularne posiłki, podjadanie i jedzenie przy intensywnej pracy, wyjazdach i życiu, które nie idzie zgodnie z planem.",
];
function HelpCard({ item, index }) {
  const ref = useRef(null);
  const seen = useSeen(ref);
  const reduced = useReducedMotion();
  const wide = index === 0 || index === 3;
  return (
    <li ref={ref} className={`group min-w-0 ${HELP_SPAN[index]}`}>
      <article
        className={`relative flex h-full min-h-[420px] flex-col overflow-hidden rounded-[32px] p-8 lg:min-h-[480px] lg:p-12 ${wide ? "xl:flex-row xl:gap-10" : ""}`}
        style={{ backgroundColor: FLOOD }}
      >
        <div className={`flex flex-1 items-center justify-center ${wide ? "xl:order-2" : ""}`}>
          <div className={reduced ? "" : "animate-float-slow"} style={{ animationDelay: `${index * -1.5}s` }}>
            <Doodle name={HELP_DOODLES[index]} draw={seen} delay={0.1} className="w-[232px] transition-transform duration-700 group-hover:scale-[1.05] sm:w-[252px] lg:w-[300px] xl:w-[340px]" />
          </div>
        </div>
        <div className={`pt-8 ${wide ? "xl:max-w-[26rem] xl:self-end xl:pt-0" : ""}`}>
          <h3 className={H3}>{item.title}</h3>
          {/* Komentarz (2026-11-03): krótsze opisy o podobnej długości (ok. 120 znaków), sens z briefu. */}
          <p className="mt-4 text-[16px] leading-relaxed text-pretty lg:text-[16px]" style={{ color: MUTED }}>
            {nbsp(HELP_SHORT[index] ?? [].concat(item.text).join(" "))}
          </p>
        </div>
      </article>
    </li>
  );
}

// Pytania w układzie strony FAQ (komentarz 2026-10-30) — style 1:1 z FaqKarta (FaqGroup / FaqItem): desktop — nagłówek
// po lewej, pytania rozdzielone cienkimi liniami po prawej, „+” zmienia się w „×”; telefon/tablet — pytania w białej ramce,
// ikona w kółku. items: [{ id, q, a }], a — treść odpowiedzi (JSX).
function useWide() {
  const query = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setWide(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  return wide;
}

function QaItem({ item, open, onToggle, last, wide }) {
  const panel = `${item.id}-odp`;
  const q = <span className={`block font-bold text-pretty ${wide ? "text-[20px] leading-[1.35] tracking-[-0.01em] xl:text-[20px]" : "text-[20px] leading-[1.3] tracking-[-0.015em]"}`}>{nbsp(item.q)}</span>;
  return (
    <li id={item.id} className={`${ANCHOR} ${wide || !last ? "border-b" : ""}`} style={{ borderColor: LINE }}>
      <h3>
        <button
          type="button"
          onClick={onToggle}
          aria-expanded={open}
          aria-controls={panel}
          className={`grid w-full items-center gap-6 text-left ${wide ? "grid-cols-[minmax(0,1fr)_28px] py-6" : "grid-cols-[minmax(0,1fr)_40px] py-8"} ${FOCUS}`}
        >
          {q}
          {wide ? (
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center" style={{ color: MUTED }}>
              <Plus open={open} />
            </span>
          ) : (
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full transition-colors duration-500" style={{ backgroundColor: open ? ACCENT : "transparent", color: open ? CREAM : INK, boxShadow: open ? "none" : `inset 0 0 0 1.5px ${LINE}` }}>
              <Plus open={open} />
            </span>
          )}
        </button>
      </h3>
      <Collapse id={panel} open={open}>
        <div className={`max-w-[64ch] pb-8 text-[16px] leading-relaxed text-pretty lg:text-[20px] ${item.full ? "" : wide ? "pr-10" : "pr-16"}`} style={{ color: MUTED }}>
          {item.a}
        </div>
      </Collapse>
    </li>
  );
}

function QaGroup({ heading, items }) {
  const wide = useWide();
  const [open, setOpen] = useState(() => new Set());
  const toggle = (id) =>
    setOpen((s) => {
      const next = new Set(s);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  // Komentarz (2026-11-16): pytanie z kotwicy w adresie (np. /oferta#co-zawiera) otwiera się samo — przy wejściu na stronę
  // i po kliknięciu linku do niego na tej samej stronie (nawigacja zmienia wtedy adres przez replaceState, bez hashchange).
  useEffect(() => {
    const ids = new Set(items.map((it) => it.id));
    const openId = (id) => ids.has(id) && setOpen((s) => new Set(s).add(id));
    openId(decodeURIComponent(window.location.hash.slice(1)));
    const onClick = (e) => {
      const href = e.target.closest?.("a")?.getAttribute("href") || "";
      const i = href.indexOf("#");
      if (i >= 0) openId(decodeURIComponent(href.slice(i + 1)));
    };
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  const list = items.map((it, i) => <QaItem key={it.id} item={it} open={open.has(it.id)} onToggle={() => toggle(it.id)} last={i === items.length - 1} wide />);
  // Komentarz (2026-11-16): telefon i tablet jak desktop — wiersze z liniami, bez białej ramki, ta sama ikona „+”;
  // nagłówek nad pytaniami zamiast po lewej.
  if (!wide)
    return (
      <>
        {heading}
        <ul className="mt-6 max-w-[60rem]">
          {list}
        </ul>
      </>
    );
  return (
    <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[5vw]">
      <div>{heading}</div>
      <ul>{list}</ul>
    </div>
  );
}

// „Moja oferta nie jest dla Ciebie, jeśli:” (komentarz 2026-10-30, wg scratch/oferta-dla-kogo r01, wersja 4 „Duże zdania”):
// nagłówek, pod nim zdanie „Ale jeśli…”, potem trzy krótkie, duże zdania rozdzielone liniami, które przy wejściu w widok
// przekreśla po kolei koralowa kreska. Krój i kolory strony (Urbanist/Satoshi, INK, LINE, HERO_CTA). Zastępuje dawny układ
// „Ta współpraca nie jest dla każdego” (tytuł po lewej, lista po prawej).
function NotFor({ q }) {
  const ref = useRef(null);
  const seen = useSeen(ref);
  const reduced = useReducedMotion();
  const struck = seen || reduced;
  return (
    <section id="dla-kogo" aria-labelledby="sz-dla-kogo" className={SECTION}>
      <h2 id="sz-dla-kogo" className={SEC_H}>
        {q.notForIntro}
      </h2>
      {/* Komentarz (2026-10-30): akapit „Ale jeśli chcesz podejść…” usunięty na prośbę użytkownika. */}
      <ul ref={ref} className="mt-12 border-t lg:mt-16" style={{ borderColor: LINE }}>
        {q.notForShort.map((x, i) => (
          <li key={x} className="border-b py-8 lg:py-10" style={{ borderColor: LINE }}>
            <p className="text-[24px] leading-[1.2] font-bold tracking-[-0.025em] text-pretty sm:text-[32px] lg:text-[40px]">
              <span
                className="bg-no-repeat"
                style={{
                  backgroundImage: `linear-gradient(${HERO_CTA}, ${HERO_CTA})`,
                  backgroundPosition: "0 58%",
                  backgroundSize: struck ? "100% 3px" : "0% 3px",
                  transition: reduced ? "none" : `background-size 0.9s cubic-bezier(0.22,1,0.36,1) ${0.15 + i * 0.18}s`,
                  boxDecorationBreak: "clone",
                  WebkitBoxDecorationBreak: "clone",
                }}
              >
                {nbsp(x)}
              </span>
            </p>
          </li>
        ))}
      </ul>
    </section>
  );
}

function HelpBento() {
  return (
    <ul aria-labelledby="sz-pomagam-h" className={`${WRAP_X} mt-12 grid gap-6 sm:grid-cols-2 lg:mt-16 lg:grid-cols-5 lg:gap-8`}>
      {OFFER.helpAreas.items.map((it, i) => (
        <HelpCard key={it.title} item={it} index={i} />
      ))}
    </ul>
  );
}

export function OfertaPage({ Link, delay = 0, Variants, Process }) {
  const q = OFFER.qualification;
  const w = OFFER.whyLonger;
  const a = OFFER.afterEnding;
  return (
    <PageWrap>
      {/* MAIN DZULA poprawki (2026-10-26): hero jak w „Main – szyna” — tytuł po lewej, po prawej lead i dwa przyciski;
          pod nim bento z obszarami pomocy (karta boczna usunięta). */}
      <HeroWithRail
        // MAIN DZULA poprawki (2026-10-28 — przywrócone): tytuł, lead i przycisk jeden pod drugim, po prawej rysunek notesu.
        // Komentarz (2026-11-03): tytuł „Oferta”, tekst po prawej, bez przycisku „Dołącz…” (jest w nawigacji i w finale).
        hero={<Hero Link={Link} delay={delay} title="Oferta" lead={LEADS.oferta} page="oferta" split />}
        rail={
          // Odstęp od hero ujednolicony na podstronach (2026-10-28): ok. 176 px od dołu hero do nagłówka pierwszej sekcji (lg).
          <div id="pomagam" className={`${ANCHOR} pt-16 lg:pt-32 xl:pt-40`}>
            <div className={WRAP_X}>
              <h2 className={SEC_H} id="sz-pomagam-h">
                {OFFER.helpAreas.title}
              </h2>
            </div>
            <HelpBento />
          </div>
        }
      />

      {/* Komentarz (2026-10-30): „Jak pracujemy?” zastąpione sekcją ze strony głównej 1:1 — „Jak pomagam?” / „Celem jest
          samodzielność”, strzałki i karty kroków przewijane w bok (Process = ProcessTrack z Main133, tryb homeLook).
          Przycisk na ostatniej karcie rozwija „Co zawiera współpraca?” pod spodem. */}
      <div id="jak-pracujemy" className={ANCHOR}>
        {/* Komentarz (2026-11-16, komentarz Sebastiana): „Co zawiera współpraca?” wraca na Ofertę jako pierwsze, domyślnie
            zwinięte pytanie w „Często zadawanych pytaniach” (zostaje też w FAQ); przycisk na ostatniej karcie je otwiera. */}
        <Process offer homeLook ctaTo="/oferta#co-zawiera" ctaLabel={OFFER.includesTitle} />
      </div>

      <Variants offer />

      {/* Komentarz (2026-10-30): „Dlaczego 6 miesięcy?”, „Co po zakończeniu?” i „3 czy 6 miesięcy?” w układzie strony FAQ —
          nagłówek po lewej, rozwijane pytania po prawej (QaGroup). Nagłówek i pytania przeredagowane na pełne, bardziej
          oficjalne zdania (tytuły z briefu były zbyt ogólne); kolejność: różnice → dlaczego 6 miesięcy → po zakończeniu. */}
      <section id="pytania-oferta" aria-labelledby="sz-pytania" className={SECTION}>
        <QaGroup
          heading={
            <h2 id="sz-pytania" className={SEC_H}>
              Często zadawane pytania
            </h2>
          }
          items={[
            {
              id: "co-zawiera",
              q: OFFER.includesTitle,
              // full — bez prawego odstępu odpowiedzi: lista etapów ma własne wcięcie, a na telefonie kolumna była za wąska.
              full: true,
              a: <IncludesGroups className="pt-2" cols="md:grid-cols-2" />,
            },
            {
              id: "porownanie",
              q: "Czym różni się wariant 3-miesięczny od 6-miesięcznego?",
              a: (
                <>
                  <p>{nbsp(OFFER.comparison.answer.common)}</p>
                  {OFFER.comparison.answer.variants.map((v) => (
                    <p key={v.name} className="pt-4">
                      <span className="font-semibold" style={{ color: INK }}>
                        {v.name}:
                      </span>{" "}
                      {nbsp(v.text)}
                    </p>
                  ))}
                </>
              ),
            },
            {
              id: "dlaczego-6",
              q: "Dlaczego rozszerzona współpraca trwa 6 miesięcy?",
              a: (
                <>
                  <p className="font-semibold" style={{ color: INK }}>
                    {nbsp(w.lead)}
                  </p>
                  {w.paragraphs.map((parts, i) => (
                    <p key={i} className="pt-4">
                      <Rich parts={parts} boldColor={INK} />
                    </p>
                  ))}
                  <p className="pt-4 font-semibold" style={{ color: INK }}>
                    {nbsp(w.closing)}
                  </p>
                </>
              ),
            },
            {
              id: "po-zakonczeniu",
              q: "Co dzieje się po zakończeniu współpracy?",
              a: (
                <>
                  <p className="font-semibold" style={{ color: INK }}>
                    {nbsp(a.lead)}
                  </p>
                  <p className="pt-4">{a.checksIntro}</p>
                  <ul className="mt-2 space-y-2">
                    {a.checks.map((x) => (
                      <li key={x} className="flex gap-2">
                        <span className="shrink-0" style={{ color: ACCENT }}>
                          <Check className="mt-2 h-4 w-4" />
                        </span>
                        {nbsp(x)}
                      </li>
                    ))}
                  </ul>
                  <p className="pt-4 font-semibold" style={{ color: INK }}>
                    {nbsp(a.self)}
                  </p>
                  <p className="pt-1">
                    <Rich parts={a.next} boldColor={INK} />
                  </p>
                </>
              ),
            },
          ]}
        />
      </section>

      <NotFor q={q} />

      {/* MAIN DZULA poprawki (2026-10-26): „Dlaczego liczba miejsc jest ograniczona?” wkomponowane w granatowy finał — skrót
          obu akapitów z maila zamiast osobnej sekcji. */}
      {/* Komentarz (2026-11-03): przycisk „Zarezerwuj miejsce” jak w nawigacji i kartach cenowych. */}
      <Finale Link={Link} title={CONTACT.title} cta="Zarezerwuj miejsce" text="Każdego pacjenta prowadzę osobiście, dlatego liczba miejsc jest ograniczona. Jeżeli aktualnie nie mam wolnego miejsca, możesz dołączyć do listy oczekujących." />
    </PageWrap>
  );
}

// ══ O MNIE ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function OMniePage({ Link, delay = 0 }) {
  const photos = [PHOTO.studio, PHOTO.mysliciel, PHOTO.stage, PHOTO.gala, PHOTO.podcast];
  // Podpisy zdjęć pokazywane po najechaniu (MAIN DZULA poprawki, 2026-10-26) — TYMCZASOWE, wymyślone na potrzeby
  // prototypu; do podmiany na prawdziwe opisy od klienta.
  const captions = ["Sesja zdjęciowa w studiu", "Sesja portretowa", "Wykład „Zdrowe jelita, zdrowa skóra”", "Gala branżowa", "Nagranie podcastu CityFit"];
  return (
    <PageWrap>
      <HeroWithRail
        hero={<Hero Link={Link} delay={delay} label="O mnie" title={TITLES.oMnie} lead={LEADS.oMnie} page="oMnie" side={heroDoodle("compass")} />}
        rail={
          <div className="pt-6">
            <Rail id="sz-zdjecia" label="Zdjęcia" head={null} cols="grid-cols-2 sm:grid-cols-3 lg:grid-cols-5">
              {photos.map((ph, i) => (
                <Slide key={ph.src} className={i === 4 ? "max-sm:hidden" : ""}>
                  <figure tabIndex={0} className={`group relative aspect-[4/5] overflow-hidden rounded-[32px] ${FOCUS}`} style={{ backgroundColor: FLOOD }}>
                    <img src={ph.src} alt={ph.alt} className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-transform group-hover:scale-[1.04] motion-reduce:transition-none" style={{ objectPosition: ph.pos }} />
                    <div aria-hidden="true" className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-[#0d2236]/75 to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100" />
                    <figcaption className="absolute inset-x-0 bottom-0 p-6 text-[16px] leading-snug font-semibold text-pretty opacity-0 transition-opacity duration-500 group-hover:opacity-100 group-focus-visible:opacity-100 lg:p-6 lg:text-[16px]" style={{ color: CREAM }}>
                      {captions[i]}
                    </figcaption>
                  </figure>
                </Slide>
              ))}
            </Rail>
          </div>
        }
      />

      <section id="dlaczego" aria-labelledby="sz-dlaczego" className={`${ANCHOR} pb-20 lg:pb-28`}>
        <Rail
          id="sz-why"
          cols="md:grid-cols-2 md:auto-rows-fr"
          label={ABOUT.whyTitle}
          head={
            <h2 id="sz-dlaczego" tabIndex={-1} data-anchor-focus="" className={`${H2} outline-none`}>
              {ABOUT.whyTitle}
            </h2>
          }
        >
          {ABOUT.why.map((item) => (
            <Slide key={item.title}>
              <Card>
                <h3 className={H3}>{item.title}</h3>
                <div className="mt-6 space-y-4">
                  {item.text.map((t) => (
                    <p key={t} className="text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                      {nbsp(t)}
                    </p>
                  ))}
                </div>
                {item.list && (
                  <ul className="mt-4 space-y-1">
                    {item.list.map((l) => (
                      <li key={l} className="text-[16px] leading-relaxed font-semibold">
                        {nbsp(l)}
                      </li>
                    ))}
                  </ul>
                )}
                {item.after && (
                  <p className="mt-4 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                    {nbsp(item.after)}
                  </p>
                )}
                {item.highlight && (
                  <p className="mt-6 text-[20px] leading-[1.35] font-bold text-pretty" style={{ color: ACCENT }}>
                    {nbsp(item.highlight)}
                  </p>
                )}
              </Card>
            </Slide>
          ))}
        </Rail>
      </section>

      <section id="jak-mysle" aria-labelledby="sz-jak-mysle" className={`${WRAP_X} ${ANCHOR} py-8`}>
        <div className="rounded-[32px] p-8 sm:p-12 lg:p-16" style={{ backgroundColor: ACCENT, color: CREAM }}>
          {/* MAIN DZULA poprawki (2026-10-26): po lewej puenta (pierwsze zdanie kremowe, drugie jasnoniebieskie), po prawej
              zasady jako lista z ptaszkami; tytuł sekcji tylko dla czytników ekranu. */}
          <h2 id="sz-jak-mysle" className="sr-only">
            {ABOUT.principlesTitle}
          </h2>
          <div className="grid gap-10 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:items-center lg:gap-[5vw]">
            <p className="text-[24px] leading-[1.3] font-bold tracking-[-0.02em] text-pretty lg:text-[32px]">
              {nbsp(ABOUT.principlesClosing[0])}
              <span className="block" style={{ color: SKY }}>
                {nbsp(ABOUT.principlesClosing[1])}
              </span>
            </p>
            <ul className="space-y-4">
              {ABOUT.principles.map((pr) => (
                <li key={pr} className="flex gap-4 text-[16px] leading-[1.45] text-pretty lg:text-[16px]">
                  <Check className="mt-[0.3em] h-4 w-4 opacity-70" />
                  {nbsp(pr)}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* MAIN DZULA poprawki (2026-10-26): zamiast dwóch ścian tekstu — dwie karty ze zdjęciem; puenta z briefu na górze,
          pod nią skrócony tekst (sens z briefu, ok. połowa długości). Zdjęcia TYMCZASOWE. */}
      <section id="poza-gabinetem" aria-label={`${ABOUT.science.title} i ${ABOUT.outside.title}`} className={SECTION}>
        <div className="grid gap-4 md:grid-cols-2">
          {[
            [ABOUT.science, PHOTO.mysliciel, "Regularnie analizuję nowe publikacje i przekładam je na rozwiązania, które da się zastosować — a nie na zalecenia, które rozpadają się przy pierwszym intensywnym tygodniu."],
            [ABOUT.outside, PHOTO.gala, "Lubię dobrze zjeść, restauracje, podróże i aktywność fizyczną. Nie uważam, że zdrowie wymaga kontrolowania każdego posiłku."],
          ].map(([b, ph, short]) => (
            <article key={b.title} className="flex flex-col overflow-hidden rounded-[32px]" style={{ backgroundColor: FLOOD }}>
              <div className="relative aspect-[16/10] overflow-hidden">
                <img src={ph.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.pos }} />
              </div>
              <div className="flex flex-1 flex-col p-8 lg:p-10">
                <h2 className={H3}>{b.title}</h2>
                <p className="mt-6 text-[20px] leading-[1.3] font-bold tracking-[-0.01em] text-pretty lg:text-[24px]">{nbsp(b.highlight)}</p>
                <Muted className="mt-4">{nbsp(short)}</Muted>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="media" aria-labelledby="sz-media" className={`${ANCHOR} pb-20 lg:pb-28`}>
        <Rail
          id="sz-wystapienia"
          label="Wystąpienia"
          head={
            <div className="grid gap-6 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)] lg:gap-[5vw]">
              <h2 id="sz-media" tabIndex={-1} data-anchor-focus="" className={`${H2} outline-none`}>
                {SPEAK.title}
              </h2>
              {/* MAIN DZULA poprawki: jeden akapit + drugie zdanie briefu jako wyróżniona puenta (skrócona). */}
              <div>
                <Muted>{nbsp(SPEAK.text[0])}</Muted>
                <p className="mt-6 text-[20px] leading-[1.35] font-bold text-pretty lg:text-[20px]" style={{ color: ACCENT }}>
                  {nbsp("Suche dane są ważne, ale dopiero ich interpretacja pokazuje, co wynika z nich dla konkretnego człowieka.")}
                </p>
              </div>
            </div>
          }
        >
          {MEDIA_PHOTOS.map((ph) => (
            <Slide key={ph.src}>
              <div className="relative aspect-[4/5] overflow-hidden rounded-[32px]" style={{ backgroundColor: FLOOD }}>
                <img src={ph.src} alt={ph.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.position }} />
              </div>
              <p className="mt-4 text-[20px] font-bold tracking-tight">{ph.caption}</p>
            </Slide>
          ))}
        </Rail>
        <div className={`${WRAP_X} mt-10`}>
          <Btn Link={Link} to="/kontakt#formularz" tone="navy">
            {SPEAK.cta}
          </Btn>
        </div>
      </section>

      <Finale
        Link={Link}
        title={
          <>
            {nbsp(ABOUT.brand.lines[0])} <span style={{ color: SKY }}>{nbsp(ABOUT.brand.lines[1])}</span>
          </>
        }
        text={ABOUT.brand.text.join(" ")}
      />
    </PageWrap>
  );
}

// ══ FAQ ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
function QuestionCard({ item, open, onToggle }) {
  const [short, rest] = splitAnswer(item.a.replace(/(\d)-/g, "$1‑"));
  return (
    <div id={item.id} className={`rounded-[32px] p-8 lg:p-10 ${ANCHOR}`} style={{ backgroundColor: FLOOD }}>
      <h3 className="text-[20px] leading-[1.25] font-bold tracking-[-0.01em] text-pretty lg:text-[20px]">{nbsp(item.q)}</h3>
      <p className="mt-4 text-[16px] leading-snug font-semibold" style={{ color: ACCENT }}>
        {nbsp(short)}
      </p>
      {rest && (
        <>
          <Collapse id={`${item.id}-odp`} open={open}>
            <p className="pt-4 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
              {nbsp(rest)}
            </p>
          </Collapse>
          <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={`${item.id}-odp`} className={`mt-6 text-[16px] font-semibold underline decoration-[#023055]/30 underline-offset-[4px] hover:decoration-[#e5683b] ${FOCUS}`}>
            {open ? "Zwiń" : "Czytaj więcej"}
          </button>
        </>
      )}
    </div>
  );
}

export function FaqPage({ Link, delay = 0 }) {
  const [open, toggle] = useFaqOpen();
  return (
    <PageWrap>
      <section className="pb-12 lg:pb-16" style={{ ...DOT_BG, ...NAV_PAD }}>
        <Hero
          Link={Link}
          delay={delay}
          label={FAQ_PAGE.label}
          title={FAQ.title}
          lead={LEADS.faq}
          page="faq"
          side={
            <ul className="mt-10 border-t" style={{ borderColor: LINE }}>
              {FAQ.groups.map((g) => (
                <li key={g.id} className="border-b" style={{ borderColor: LINE }}>
                  <Link to={`#${g.id}`} className={`group flex items-center justify-between gap-4 py-4 ${FOCUS}`}>
                    <span className="text-[16px] font-bold">{g.title}</span>
                    <span className="flex items-center gap-2 text-[16px] font-semibold" style={{ color: MUTED }}>
                      {questions(g.items.length)}
                      <span style={{ color: ACCENT }}>
                        <Arrow down className="h-4 w-4" />
                      </span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          }
        />
      </section>
      <div id="pytania" className={ANCHOR}>
        {FAQ.groups.map((g) => (
          <section key={g.id} id={g.id} aria-labelledby={`sz-${g.id}`} className={`${ANCHOR} py-14 lg:py-20`}>
            <Rail
              id={`sz-r-${g.id}`}
              label={g.title}
              align="start"
              head={
                <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
                  <h2 id={`sz-${g.id}`} tabIndex={-1} data-anchor-focus="" className={`${H2} outline-none`}>
                    {g.title}
                  </h2>
                  <span className="text-[16px] font-semibold" style={{ color: MUTED }}>
                    {questions(g.items.length)}
                  </span>
                </div>
              }
            >
              {g.items.map((id) => (
                <Slide key={id}>
                  <QuestionCard item={FAQ_BY_ID[id]} open={open.has(id)} onToggle={() => toggle(id)} />
                </Slide>
              ))}
            </Rail>
          </section>
        ))}
      </div>
      <Finale
        Link={Link}
        title={FAQ_PAGE.unsureTitle}
        text={FAQ_PAGE.unsureText}
        cta={FAQ_PAGE.unsureCta}
        second={
          <Btn Link={Link} to="/oferta" tone="ghostLight">
            {SECONDARY.oferta.label}
          </Btn>
        }
      />
    </PageWrap>
  );
}

// ══ KONTAKT ═══════════════════════════════════════════════════════════════════════════════════════════════════════════
// Komentarz (2026-11-03): mała plakietka z opiniami Google nad tytułem Kontaktu — nakładające się awatary (inicjały, bez
// zdjęć obcych osób), gwiazdki i ocena. TYMCZASOWE: ocena i liczba opinii jak na O mnie; brief mówi, że sekcja opinii
// Google pojawi się, gdy zbierze się pierwsza grupa recenzji — do potwierdzenia z Sebastianem przed publikacją.
// Komentarz (2026-11-04): plakietka z opiniami Google (makieta 4,9 / 120) usunięta z Kontaktu na prośbę.
export function KontaktPage() {
  return (
    <PageWrap>
      {/* Komentarz (2026-11-03): bez szarego topu i bez „Jak to wygląda?” — strona zaczyna się od formularza.
          Tytuł strony tylko dla czytników ekranu (fokus po przejściu trafia na h1). */}
      <h1 tabIndex={-1} className="sr-only">
        Kontakt
      </h1>
      <Split
        id="formularz"
        labelId="sz-formularz"
        // Komentarz (2026-11-03): strona zaczyna się od formularza, więc tytuł mówi wprost, co tu się robi (jak przyciski
        // „Zarezerwuj miejsce”); dawny nagłówek „Nie musisz dokładnie wiedzieć…” przeszedł do tekstu pod spodem.
        title={nbsp("Zarezerwuj miejsce we współpracy.")}
        className="pt-[calc(var(--nav-h,89px)+40px)] pb-24 lg:pt-[calc(var(--nav-h,89px)+72px)] lg:pb-36"
        aside={
          <>
            <Muted className="mt-6 max-w-[32rem]">
              {nbsp("Liczba osób, które mogę prowadzić jednocześnie, jest ograniczona. Nie musisz dokładnie wiedzieć, czego potrzebujesz: opisz najważniejszy problem, dotychczasowe działania i to, czego oczekujesz od współpracy.")}
            </Muted>
            {/* MAIN DZULA (2026-10-26): „Co dalej?” przy formularzu — nowe, krótsze copy (sens z kroku 3 i komunikatu po
                wysłaniu z briefu: lista oczekujących, kontakt mailowy, zapis nie zobowiązuje). */}
            {/* Komentarz (2026-11-03): lista jak zasady na O mnie — pomarańczowe kropki, duży pogrubiony tekst, bez szarego pola. */}
            <div className="mt-10 max-w-[32rem]">
              {/* Komentarz (2026-11-03): plakietka jak nad nagłówkami sekcji („Jak pracuję”, „Moja historia”). */}
              <p className="inline-flex rounded-full border bg-white/80 px-4 py-2 text-[16px] font-medium whitespace-nowrap" style={{ borderColor: "#e0e8f0", color: INK }}>
                Co się stanie po wysłaniu?
              </p>
              <ul className="mt-5 grid gap-3">
                {[
                  "Zgłoszenie trafia na listę oczekujących.",
                  "Gdy zwolni się miejsce, odezwę się mailowo.",
                  "Razem ustalimy, od czego zaczynamy.",
                  "Zapis do niczego Cię nie zobowiązuje.",
                ].map((t) => (
                  <li key={t} className="flex items-baseline gap-4 text-[clamp(20px,16px+0.4vw,24px)] leading-[1.3] font-bold" style={{ color: INK }}>
                    <span aria-hidden="true" className="h-3 w-3 shrink-0 -translate-y-0.5 rounded-full" style={{ backgroundColor: HERO_CTA }} />
                    {nbsp(t)}
                  </li>
                ))}
              </ul>
            </div>
          </>
        }
      >
        {/* MAIN DZULA (2026-10-26): formularz na bieli z cienkim obrysem (jak w „Podstrony”), zamiast pola w kolorze rozlania koła. */}
        {/* Komentarz (2026-11-03): subtelne szare tło karty formularza (FLOOD) — białe pola odcinają się od niego. */}
        <div className="rounded-[32px] p-6 sm:p-10 lg:p-12" style={{ backgroundColor: FLOOD }}>
          <ContactForm look="boxed" prefix="sz" />
        </div>
      </Split>
    </PageWrap>
  );
}
