import { useEffect, useId, useRef, useState } from "react";

// Intro landingu — "talerz jako pasek ładowania": wokół logo cienki pierścień z czterech części
// (proporcje talerza: warzywa, białko, węglowodany, tłuszcze), które wypełniają się po kolei.
// Na koniec pierścień z logo delikatnie gaśnie, a białe tło rozpuszcza się, odsłaniając stronę.

const NAVY = "#023055";

// Proporcje "talerza" i odcienie fioletu — od najmocniejszego (domyślne kolory, jak w Main - 2).
const SEGMENTS = [
  { share: 0.4, color: "#6d28d9" },
  { share: 0.25, color: "#8b5cf6" },
  { share: 0.25, color: "#a78bfa" },
  { share: 0.1, color: "#c4b5fd" },
];
const GAP = 0.012; // przerwa między częściami (ułamek obwodu)
const RING = 240; // średnica pierścienia w px
const SEGMENT_STEP = 0.38; // s między kolejnymi częściami

// Fazy: 1 części się wypełniają · 2 pierścień z logo gaśnie, tło się rozpuszcza · 3 koniec.
const PHASES = [200, 2100, 3100];
// Domyślne tempo intro. Wersja może podać własne (np. krótsze) przez prop `timing`.
const TIMING = { phases: PHASES, step: SEGMENT_STEP, fade: "opacity 0.8s ease 0.2s" };

// Logo z /brand/logo-kolo.webp (kadr z samym napisem "Dzuła") przekolorowane filtrem:
// tło koła → przezroczyste, napis → granat marki.
function BrandWordmark({ className }) {
  const id = `plate-logo-${useId().replace(/:/g, "")}`;
  const [r, g, b] = [1, 3, 5].map((i) => (parseInt(NAVY.slice(i, i + 2), 16) / 255).toFixed(3));
  return (
    <svg viewBox="351 811 1318 377" className={className} style={{ overflow: "hidden" }} aria-hidden="true">
      <defs>
        <filter id={id} colorInterpolationFilters="sRGB" x="0" y="0" width="100%" height="100%">
          <feColorMatrix type="matrix" values={`0 0 0 0 ${r}  0 0 0 0 ${g}  0 0 0 0 ${b}  0.4274 0.4274 0.4274 0 -0.226`} />
        </filter>
      </defs>
      <image href={`${import.meta.env.BASE_URL}brand/logo-kolo.webp`} x="0" y="0" width="2000" height="2000" filter={`url(#${id})`} />
    </svg>
  );
}

// Kolory można nadpisać (np. granatowa wersja landingu): części pierścienia, tor pod nimi i tło ekranu.
// logo — logo pośrodku pierścienia (Main od 2026-11-03: false, sam pierścień).
export default function PlateLoader({ segments = SEGMENTS, track = "#efeaf8", background = "#ffffff", timing = TIMING, logo = true }) {
  const rootRef = useRef(null);
  const [phase, setPhase] = useState(0);
  // Tempo ustalane raz, przy montowaniu intro.
  const [{ phases, step, fade }] = useState(() => ({ ...TIMING, ...timing }));

  useEffect(() => {
    const timers = phases.map((t, i) => setTimeout(() => setPhase(i + 1), t));
    return () => timers.forEach(clearTimeout);
  }, [phases]);

  // Blokada przewijania strony, dopóki trwa intro. scrollbar-gutter: stable trzyma miejsce na pasek
  // przewijania także przy overflow: hidden — bez tego po intro pasek wraca, zwęża stronę i układ przeskakuje.
  const locked = phase < 3;
  useEffect(() => {
    const scrollEl = rootRef.current?.closest(".overflow-auto");
    if (!scrollEl || !locked) return undefined;
    const previous = { overflow: scrollEl.style.overflow, gutter: scrollEl.style.scrollbarGutter };
    scrollEl.style.scrollbarGutter = "stable";
    scrollEl.style.overflow = "hidden";
    return () => {
      scrollEl.style.overflow = previous.overflow;
      scrollEl.style.scrollbarGutter = previous.gutter;
    };
  }, [locked]);

  if (phase >= 3) return null;

  let offset = 0;
  const arcs = segments.map((segment) => {
    const arc = { ...segment, start: offset, length: segment.share - GAP };
    offset += segment.share;
    return arc;
  });

  const leaving = phase >= 2;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 z-40"
      style={{ backgroundColor: background, opacity: leaving ? 0 : 1, transition: fade }}
      aria-hidden="true"
    >
      {/* Pierścień z czterech części + logo pośrodku */}
      <div
        className="absolute top-1/2 left-1/2 flex items-center justify-center"
        style={{
          width: RING,
          height: RING,
          transform: `translate(-50%, -50%) scale(${leaving ? 0.94 : 1})`,
          opacity: leaving ? 0 : 1,
          transition: "opacity 0.5s ease, transform 0.6s cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        <svg viewBox="0 0 240 240" className="absolute inset-0 -rotate-90">
          <circle cx="120" cy="120" r="112" fill="none" stroke={track} strokeWidth="6" />
          {arcs.map((arc, i) => (
            <circle
              key={arc.color}
              cx="120"
              cy="120"
              r="112"
              fill="none"
              stroke={arc.color}
              strokeWidth="6"
              strokeLinecap="round"
              pathLength="1"
              strokeDasharray={`${phase >= 1 ? arc.length : 0} 1`}
              strokeDashoffset={-arc.start}
              style={{ transition: `stroke-dasharray 0.5s cubic-bezier(0.22, 1, 0.36, 1) ${phase >= 1 ? i * step : 0}s` }}
            />
          ))}
        </svg>
        {logo && <BrandWordmark className="relative h-10 w-auto" />}
      </div>
    </div>
  );
}
