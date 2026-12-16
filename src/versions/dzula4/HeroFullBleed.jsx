// Hero ze zdjęciem przy biurku (przeniesione z prototypu, wariant F „Hero 2 - nowe zdjęcie”, 2026-12-16).
// Ten sam tekst, przyciski i plakietki co poprzednie hero; różni się zdjęciem (pełne tło, lewa część gaśnie w biel)
// i dymkiem z zasadami w prawym dolnym rogu. Poprzednie hero zostało w Main133.jsx (HERO_PHOTO = false).
import { useEffect, useState } from "react";
import { RuleBubble, RULES } from "../Main133";

const asset = (path) => import.meta.env.BASE_URL + path.replace(/^\//, "");

const INK = "#0d2236";
const MUTED = "#5c6b78";
const CTA_BG = "#D34317";
const LINE = "#e0e8f0";
const CHIPS = ["Współpraca online", "Odpowiedź zwykle w 24 h", "Gwarancja indywidualnego podejścia"];
// Telefon (2026-12-09): krótszy akapit jak w Hero 1, żeby „Zarezerwuj miejsce” mieścił się na pierwszym ekranie.
const LEAD_SHORT = "Pracuję 1:1 z osobami, które chcą poprawić zdrowie i sposób odżywiania, bez skrajnych diet i rozwiązań nie do utrzymania.";
const LEAD =
  "Pracuję 1:1 z osobami, które chcą poprawić zdrowie, sposób odżywiania lub masę ciała bez kolejnych skrajnych diet, przypadkowych eliminacji i rozwiązań, których nie da się utrzymać w normalnym życiu.";


function Cta({ LinkAs, to, ...props }) {
  return LinkAs ? <LinkAs to={to} {...props} /> : <span {...props} />;
}

const SOFT_GLOW = {
  background: "radial-gradient(ellipse 60% 55% at 32% 36%, rgba(84,150,225,0.16), transparent 70%), radial-gradient(ellipse 55% 50% at 72% 62%, rgba(229,104,59,0.12), transparent 70%)",
  filter: "blur(48px)",
};

function Copy({ dark = false, className = "", LinkAs, glow = false }) {
  const ink = dark ? "#faf8f4" : INK;
  const muted = dark ? "rgba(250,248,244,0.76)" : MUTED;
  return (
    <div className={`font-urbanist ${className}`}>
      {glow && <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[8%] bottom-[4%] -z-10" style={SOFT_GLOW} />}
      <h1 className="text-[40px] leading-[1.15] font-bold tracking-tight text-balance sm:text-[56px] lg:text-[72px]" style={{ color: ink }}>
        Ostatni dietetyk, którego będziesz potrzebować
      </h1>
      <p className="mt-4 max-w-[34rem] text-[16px] leading-[1.6] sm:hidden" style={{ color: muted }}>{LEAD_SHORT}</p>
      <p className="mt-6 hidden max-w-[34rem] text-[17px] leading-[1.6] sm:block lg:text-[20px]" style={{ color: muted }}>{LEAD}</p>
      {/* Telefon: oba przyciski na całą szerokość, jak w Hero 1. */}
      <div className="mt-6 flex flex-wrap gap-2 sm:mt-8 sm:gap-3 lg:mt-10 lg:gap-5 max-sm:[&>*]:w-full max-sm:[&>*]:justify-center">
        <Cta LinkAs={LinkAs} to="/kontakt#formularz" className="inline-flex h-14 items-center rounded-full px-8 text-[16px] font-semibold text-white transition hover:opacity-90 lg:h-16 lg:px-10 lg:text-[19px]" style={{ backgroundColor: CTA_BG }}>
          Zarezerwuj miejsce
        </Cta>
        <Cta LinkAs={LinkAs} to="/oferta" className={`inline-flex h-14 items-center rounded-full border-2 px-8 text-[16px] font-semibold transition-colors lg:h-16 lg:px-10 lg:text-[19px] ${dark ? "hover:bg-white/10" : "hover:bg-[#0d2236]/[0.05]"}`} style={{ borderColor: dark ? "rgba(250,248,244,0.35)" : "#d5dde6", color: ink }}>
          Szczegóły współpracy
        </Cta>
      </div>
      <p className="mt-3 text-[15px]" style={{ color: muted }}>Zgłoszenie to zapis na listę oczekujących, bez zobowiązań.</p>
      {/* Telefon: plakietki w jednym przewijanym rzędzie zamiast trzech linii. */}
      <div className="mt-6 flex gap-2 max-sm:-mx-6 max-sm:overflow-x-auto max-sm:px-6 max-sm:[scrollbar-width:none] sm:mt-8 sm:flex-wrap lg:mt-12">
        {CHIPS.map((c) => (
          <span key={c} className="shrink-0 rounded-full border px-4 py-2 text-[15px] font-medium whitespace-nowrap" style={dark ? { borderColor: "rgba(250,248,244,0.2)", color: ink } : { borderColor: LINE, backgroundColor: "rgba(255,255,255,0.8)", color: ink }}>
            {c}
          </span>
        ))}
      </div>
    </div>
  );
}

// Dymki z obecnego hero: zasady zmieniają się co 4,8 s (pauza po najechaniu), jak na stronie.
function useRules() {
  const [ruleIndex, setRuleIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = setInterval(() => setRuleIndex((i) => (i + 1) % RULES.length), 4800);
    return () => clearInterval(id);
  }, [paused]);
  return { ruleIndex, setRuleIndex, setBubblePaused: setPaused };
}

export function FullBleed({ LinkAs }) {
  const rules = useRules();
  return (
    <section className="relative flex min-h-[100dvh] flex-col overflow-hidden bg-white md:block">
      {/* Jak hero na stronie: białe tło i chłodne szarości koła (#eef2f6 / #e0e8f0); różni się tylko zdjęciem.
          Telefon: zdjęcie u góry (z dymkiem), tekst pod nim. Od tabletu zdjęcie przesunięte w prawo, lewa część gaśnie w biel. */}
      <div className="relative h-[46svh] shrink-0 overflow-hidden md:absolute md:inset-0 md:h-auto">
        {/* 2026-12-09: ściana przemalowana na chłodną, jasną szarość strony (maska osoby z Vision, oryginał: biurko-2026-12.webp). */}
        <img src={asset("/photos/biurko-2026-12-szare.jpg")} alt="Sebastian Dzuła przy biurku" className="absolute inset-0 h-full w-full object-cover object-[60%_30%] animate-ken-burns origin-right md:inset-auto md:inset-y-0 md:right-0 md:left-[26%] md:w-[74%] md:object-[45%_30%]" />
        <div className="absolute inset-0 hidden md:block" style={{ background: "linear-gradient(90deg, #ffffff 0%, #ffffff 34%, rgba(246,248,251,0.92) 44%, rgba(238,242,246,0.55) 54%, rgba(224,232,240,0) 66%)" }} />
        <div className="absolute inset-x-0 bottom-0 hidden h-[30%] md:block" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.55) 55%, #ffffff 100%)" }} />
        <div className="absolute inset-x-0 bottom-0 h-24 md:hidden" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0), #ffffff)" }} />
      </div>
      {/* Desktop: biały dymek z zasadami w prawym dolnym rogu, cypelek w górę, w stronę Sebastiana. */}
      <RuleBubble {...rules} tailTop className="hero-bubble-only max-xl:hidden! pop-in absolute right-[6vw] bottom-[14%] z-20 w-[300px] xl:w-[320px]" style={{ transformOrigin: "left top", animationDelay: "0.6s" }} />
      {/* Telefon/tablet i mały laptop (< 1280 px, gdzie duży dymek wchodził na plakietki): mały dymek z zasadą przy postaci. */}
      <div className="absolute top-[calc(46svh-150px)] left-4 z-20 w-[62%] max-w-[260px] md:top-[18%] md:right-6 md:left-auto xl:hidden">
        <div className="rounded-2xl border bg-white/95 px-4 py-4 backdrop-blur-sm" style={{ borderColor: LINE, boxShadow: "0 2px 6px rgba(2,48,85,0.06), 0 10px 24px -10px rgba(2,48,85,0.22)" }}>
          <p key={rules.ruleIndex} className="bubble-text-in font-urbanist min-h-[2.8em] text-[16px] leading-[1.4] font-medium" style={{ color: INK }}>
            „{RULES[rules.ruleIndex]}”
          </p>
          <p className="font-urbanist mt-2 text-[12px] font-medium" style={{ color: MUTED }}>Sebastian Dzuła</p>
        </div>
      </div>
      {/* lg: max-w liczy padding z obu stron (2 × 6vw), więc treść ma stałe 42rem; na małym laptopie najwyżej 72vw, żeby nie wejść na postać (2026-12-09). */}
      <Copy glow LinkAs={LinkAs} className="relative z-10 flex max-w-[40rem] flex-col px-6 pt-4 pb-14 md:max-lg:max-w-[34rem] md:min-h-[100dvh] md:justify-center md:pt-24 md:pb-10 lg:max-w-[min(calc(12vw+42rem),72vw)] lg:px-[6vw]" />
    </section>
  );
}
