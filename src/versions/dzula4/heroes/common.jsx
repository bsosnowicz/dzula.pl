// Kopia heroes/common.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useId, useState } from "react";
import { ACCENT, INK, MUTED, CREAM, CTA_BG, CTA_TEXT, NIGHT, SOFT_LINE, HERO_CTA, SKY, FOCUS, FOCUS_LIGHT, EASE, nbsp, useReducedMotion, DOODLES } from "./tokens";

// ══ Wspólne elementy hero podstron (2026-10-21, osiem propozycji: Main76–Main83, baza „feedback v2” / Main75) ══════════
// Wszystko 1:1 ze strony głównej Main: białe tło z kropkami co 26 px, Satoshi (font-urbanist), granat / INK / MUTED,
// terakotowy przycisk „Umów konsultację”, obrysowany przycisk drugi, białe plakietki 13 px, wskaźnik „Przewiń”,
// koło z gradientem z hero, pola 32 px (granat / INK / biel), dymek z zasadami na INK, odręczne ilustracje filarów.

// Ścieżka „Start · Podstrona” — kropka w terakocie przycisku hero (wcześniej łososiowa z Test 16).
export function Crumb({ Link, label, light = false }) {
  return (
    <nav aria-label="Ścieżka" className="font-urbanist text-[12px] font-semibold tracking-[0.2em] uppercase">
      <ol className="flex items-center gap-2">
        <li>
          <Link to="/" className={`rounded-sm transition hover:opacity-70 ${light ? FOCUS_LIGHT : FOCUS}`} style={{ color: light ? "rgba(250,248,244,0.75)" : MUTED }}>
            Start
          </Link>
        </li>
        <li aria-hidden="true" className="h-2 w-2 rounded-full" style={{ backgroundColor: HERO_CTA }} />
        <li aria-current="page" style={{ color: light ? CREAM : ACCENT }}>
          {label}
        </li>
      </ol>
    </nav>
  );
}

// Przyciski jak w hero strony głównej: terakotowy główny + obrysowany drugi.
// secondaryLink: drugi przycisk jako link tekstowy ze strzałką (układ redakcyjny „Okładki”, wąska kolumna).
export function HeroButtons({ Link, page, light = false, className = "", secondaryLink = false }) {
  return (
    <div className={`flex flex-wrap items-center gap-2 lg:gap-6 ${className}`}>
      <Link
        to={page.primary.to}
        className={`font-urbanist inline-flex h-14 items-center justify-center rounded-full border-2 px-8 text-[16px] font-semibold whitespace-nowrap transition hover:opacity-90 max-sm:w-full lg:h-[64px] lg:px-10 lg:text-[20px] ${light ? FOCUS_LIGHT : FOCUS}`}
        style={{ backgroundColor: CTA_BG, borderColor: CTA_BG, color: CTA_TEXT }}
      >
        {page.primary.label}
      </Link>
      {page.secondary && secondaryLink && (
        <Link to={page.secondary.to} className={`font-urbanist group inline-flex items-center gap-2 rounded-md py-2 text-[16px] font-semibold underline decoration-[#023055]/25 underline-offset-[4px] transition-colors hover:decoration-[#e5683b] lg:text-[16px] ${FOCUS}`} style={{ color: INK }}>
          {page.secondary.label}
          <span aria-hidden="true" className="transition-transform duration-300 group-hover:translate-x-1" style={{ color: ACCENT }}>
            →
          </span>
        </Link>
      )}
      {page.secondary && !secondaryLink && (
        <Link
          to={page.secondary.to}
          className={`font-urbanist inline-flex h-14 items-center justify-center gap-2 rounded-full border-[1.5px] bg-transparent px-8 text-[16px] font-semibold whitespace-nowrap transition-colors max-sm:w-full lg:h-[64px] lg:px-10 lg:text-[20px] ${light ? `hover:bg-[#faf8f4]/10 ${FOCUS_LIGHT}` : `hover:bg-[#0d2236]/[0.04] ${FOCUS}`}`}
          style={{ borderColor: light ? "rgba(250,248,244,0.45)" : "#d5dde6", color: light ? CREAM : INK }}
        >
          {page.secondary.label}
        </Link>
      )}
    </div>
  );
}

// Białe plakietki jak „Współpraca online / Odpowiedź zwykle w 24 h / 3 lub 6 miesięcy” w hero strony głównej.
export function Chips({ items, light = false, className = "" }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((label) => (
        <li
          key={label}
          className="font-urbanist rounded-full border px-4 py-2 text-[16px] font-medium whitespace-nowrap"
          style={light ? { borderColor: "rgba(250,248,244,0.22)", color: CREAM } : { borderColor: SOFT_LINE, backgroundColor: "rgba(255,255,255,0.8)", color: INK }}
        >
          {label}
        </li>
      ))}
    </ul>
  );
}

// Wskaźnik „Przewiń” (myszka z kropką) ze strony głównej; prowadzi do pierwszej sekcji podstrony.
export function ScrollCue({ Link, to, light = false }) {
  return (
    <Link to={to} className={`font-urbanist hidden items-center gap-2 rounded-md text-[16px] font-medium lg:flex ${light ? FOCUS_LIGHT : FOCUS}`} style={{ color: light ? "rgba(250,248,244,0.75)" : MUTED }}>
      <span className="flex h-9 w-6 justify-center rounded-full border-[1.5px]" style={{ borderColor: light ? "rgba(250,248,244,0.4)" : "#d5dde6" }}>
        <span className="animate-scroll-cue mt-2 h-2 w-1 rounded-full" style={{ backgroundColor: light ? CREAM : ACCENT }} />
      </span>
      Przewiń
    </Link>
  );
}

// ── Ikony liniowe (kreska 2.2 jak ikony pól „…abyśmy mogli ustalić”) ───────────────────────────────────────────────
const ICON_PATHS = {
  book: ["M7 10.5 Q14 8 21 11 V33 Q14 30 7 32.5 Z", "M35 10.5 Q28 8 21 11 V33 Q28 30 35 32.5 Z"],
  stethoscope: ["M10 7 V17 A8 8 0 0 0 26 17 V7", "M18 25 V29 A7 7 0 0 0 32 29 V26", "M32 26 A3.2 3.2 0 1 0 32 19.6 A3.2 3.2 0 1 0 32 26"],
  home: ["M7 20 L21 8 L35 20", "M11 17 V34 H31 V17", "M21 30 C 16 26 14.5 23.5 16 21.5 C 17.5 19.5 20 20 21 22 C 22 20 24.5 19.5 26 21.5 C 27.5 23.5 26 26 21 30 Z"],
  calendar: ["M8 11 H34 V34 H8 Z", "M8 17 H34", "M14 7 V13 M28 7 V13"],
  calendarPlus: ["M8 11 H34 V34 H8 Z", "M8 17 H34", "M14 7 V13 M28 7 V13", "M21 21 V30 M16.5 25.5 H25.5"],
  list: ["M9 12 L11.5 14.5 L16 9.5", "M20 12 H34", "M9 21 L11.5 23.5 L16 18.5", "M20 21 H34", "M9 30 L11.5 32.5 L16 27.5", "M20 30 H34"],
  chat: ["M7 9 H35 V28 H19 L11 34 V28 H7 Z", "M13 16 H29 M13 21 H24"],
  pulse: ["M5 22 H13 L17 13 L23 31 L27 22 H37"],
  users: ["M15 19 A5 5 0 1 0 15 9 A5 5 0 1 0 15 19", "M5 33 C5 26 9 23 15 23 C21 23 25 26 25 33", "M28 18 A4 4 0 1 0 28 10", "M30 23 C34 24 37 27 37 32"],
  form: ["M10 6 H28 L34 12 V36 H10 Z", "M28 6 V12 H34", "M15 19 H29 M15 25 H29 M15 31 H23"],
  choose: ["M8 13 H34", "M8 21 H34", "M8 29 H24", "M29 26 L32 29 L37 23"],
  mail: ["M6 11 H36 V31 H6 Z", "M6 11 L21 23 L36 11"],
  person: ["M21 20 A6.5 6.5 0 1 0 21 7 A6.5 6.5 0 1 0 21 20", "M8 36 C8 28 13.5 24 21 24 C28.5 24 34 28 34 36"],
  mic: ["M16 9 A5 5 0 0 1 26 9 V20 A5 5 0 0 1 16 20 Z", "M11 19 A10 10 0 0 0 31 19", "M21 29 V35 M15 35 H27"],
};
export function Icon({ name, className = "h-10 w-10", color = "currentColor" }) {
  return (
    <svg viewBox="0 0 42 42" className={className} fill="none" stroke={color} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {(ICON_PATHS[name] ?? ICON_PATHS.list).map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// ── Odręczne ilustracje (kreska z filarów: kontur + drżenie z filtra szumu), rysowane raz przy wejściu ────────────────
export function Doodle({ name, className = "", draw = true, delay = 0, color = ACCENT }) {
  const id = useId().replace(/:/g, "");
  const [main, accent] = DOODLES[name] ?? DOODLES.compass;
  const style = (i) =>
    draw
      ? { strokeDasharray: 1, strokeDashoffset: 0, transition: `stroke-dashoffset 1.4s ${EASE} ${(delay + i * 0.05).toFixed(2)}s` }
      : { strokeDasharray: 1, strokeDashoffset: 1 };
  return (
    <svg viewBox="0 0 160 120" className={className} fill="none" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id={`hd-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4" />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#hd-${id})`}>
        {main.map((d, i) => (
          <path key={d} d={d} stroke={color} pathLength="1" style={style(i)} />
        ))}
        {accent.map((d, i) => (
          <path key={d} d={d} stroke={HERO_CTA} pathLength="1" style={style(main.length + i)} />
        ))}
      </g>
    </svg>
  );
}

// ── Dymek jak „Sebastian Dzuła” z zasadami w hero strony głównej (INK, kropki przełączania, sam zmienia treść) ─────────
export function RotatingBubble({ name, items, className = "", tail = true, Link, interval = 5200 }) {
  const [i, setI] = useState(0);
  const [paused, setPaused] = useState(false);
  const reduced = useReducedMotion();
  useEffect(() => {
    if (paused || reduced || items.length < 2) return undefined;
    const t = setInterval(() => setI((v) => (v + 1) % items.length), interval);
    return () => clearInterval(t);
  }, [paused, reduced, items.length, interval]);
  const item = items[i];
  const text = typeof item === "string" ? item : item.text;
  return (
    <div
      className={className}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
    >
      <div className="relative rounded-2xl px-6 py-6" style={{ backgroundColor: INK, boxShadow: "0 14px 34px -16px rgba(2,24,48,0.55)" }}>
        <div className="mb-4 flex items-center justify-between gap-4">
          <span className="font-urbanist text-[16px] font-medium text-[#8a9aab]">{name}</span>
          <div className="flex">
            {items.map((it, k) => (
              <button
                key={typeof it === "string" ? it : it.text}
                type="button"
                aria-label={`${k + 1} z ${items.length}`}
                aria-pressed={k === i}
                onClick={() => setI(k)}
                className="grid h-6 min-w-6 place-items-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#faf8f4]"
              >
                <span className="block h-2 rounded-full transition-all" style={{ width: k === i ? 16 : 6, backgroundColor: k === i ? SKY : "#5d7690" }} />
              </button>
            ))}
          </div>
        </div>
        <p key={i} aria-live="polite" className="bubble-text-in font-urbanist min-h-[2.75em] text-[16px] leading-snug font-medium text-[#faf8f4]">
          {item.to && Link ? (
            <Link to={item.to} className={`underline decoration-[#9cc3e6]/40 underline-offset-4 transition-colors hover:decoration-[#9cc3e6] ${FOCUS_LIGHT}`}>
              {nbsp(text)}
            </Link>
          ) : (
            nbsp(text)
          )}
        </p>
        {tail && (
          <svg aria-hidden="true" width="23" height="20.7" viewBox="0 0 20 18" className="absolute right-0 -bottom-[23px] -rotate-[14deg]">
            <path d="M4.5 3 L15.5 3 L10 12.5 Z" fill={INK} stroke={INK} strokeWidth="4" strokeLinejoin="round" />
          </svg>
        )}
      </div>
    </div>
  );
}

// Motyw strony w kole (gdy nie ma zdjęcia): Oferta — dwa warianty, FAQ / Kontakt / O mnie — ilustracja.
export function VariantMini({ tiers, compact = false }) {
  return (
    <div className={`grid ${compact ? "gap-2" : "gap-4"}`}>
      {tiers.map((tier, i) => (
        <div
          key={tier.duration}
          className={`font-urbanist rounded-[24px] ${compact ? "px-4 py-4" : "px-6 py-6"}`}
          style={i ? { backgroundColor: NIGHT, color: CREAM, boxShadow: "inset 0 0 0 1.5px #6f93b5" } : { backgroundColor: "#ffffff", color: INK, boxShadow: "inset 0 0 0 1.5px rgba(2,48,85,0.14)" }}
        >
          <p className="text-[16px] font-medium" style={{ color: i ? SKY : MUTED }}>
            {tier.duration}
          </p>
          <p className={`${compact ? "text-[24px]" : "text-[32px]"} leading-none font-bold tracking-[-0.03em]`}>{tier.price}</p>
        </div>
      ))}
    </div>
  );
}
