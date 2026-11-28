// Kopia fb2/StatsRow.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useRef, useState } from "react";

// Liczby z briefu (+ opinie Google od klienta). Main - feedback (2026-10-21): bez „8/10 samodzielnych po współpracy”
// — klient prosił o usunięcie tej statystyki. 2026-10-22: na jej miejsce „0 gotowych jadłospisów z szablonu” (z briefu:
// „Nie jest to zakup jadłospisu ani zestawu uniwersalnych zaleceń”) — znów cztery, układ jak przed usunięciem.
// 2026-11-16: „…z szablonu kopiuj-wklej” (komentarz Sebastiana: mocniej podkreśla indywidualne podejście).
const STATS = [
  { value: 0, unit: "", label: "gotowych jadłospisów z szablonu kopiuj‑wklej" },
  { value: 24, unit: "h", label: "na odpowiedź w dni robocze" },
  { value: 100, unit: "%", label: "pacjentów prowadzę osobiście" },
  { value: 44, unit: <Star />, unitLabel: "", label: "pozytywne opinie w Google", href: "https://share.google/Ds2vXVNMaZIHF5bos" },
];

function Star() {
  return (
    <svg viewBox="0 0 24 24" className="inline-block h-[0.8em] w-[0.8em] -translate-y-[0.05em]" fill="currentColor" aria-hidden="true">
      <path d="m12 2.8 2.8 5.8 6.3.9-4.6 4.4 1.1 6.3L12 17.2l-5.6 3 1.1-6.3-4.6-4.4 6.3-.9L12 2.8Z" />
    </svg>
  );
}

// Korekta optyczna: w Bebas Neue cyfry mają różny pusty margines z lewej (najwięcej „1”), więc liczba przesuwa się
// w lewo tak, żeby jej pierwsza cyfra zaczynała się równo z podpisem. Wartości w em, zmierzone dla Bebas Neue.
const DIGIT_BEARING = { 1: 0.068, 2: 0.027, 3: 0.02, 4: 0.003, 5: 0.02, 6: 0.02, 7: 0.012, 8: 0.016, 9: 0.02, 0: 0.02 };

// Liczba odlicza od zera, gdy pas wejdzie w widok (bez animacji przy ograniczonym ruchu).
function useCountUp(target, run) {
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!run || reduced) return undefined;
    const start = performance.now();
    const duration = 1400;
    let frame = requestAnimationFrame(function step(now) {
      const t = Math.min(1, (now - start) / duration);
      setN(Math.round(target * (1 - Math.pow(1 - t, 3))));
      if (t < 1) frame = requestAnimationFrame(step);
    });
    return () => cancelAnimationFrame(frame);
  }, [target, run, reduced]);
  return reduced ? target : n;
}

// Komentarz (2026-11-17): podpisy mogą się zawijać (bez whitespace-nowrap) — „…z szablonu kopiuj-wklej” przy 20 px
// wychodził na sąsiednią kolumnę; zawijanie wyrównane (text-balance), łącznik w „kopiuj-wklej” niełamliwy.
function Stat({ stat, run, mainType = false }) {
  const n = useCountUp(stat.value, run);
  return (
    <div className={`px-2 py-6 sm:px-10 sm:odd:pl-0 lg:py-0 lg:odd:pl-10 lg:first:pl-0! ${mainType ? "max-sm:p-0" : ""}`}>
      <p className={mainType ? "font-urbanist text-[clamp(3.5rem,5vw,5rem)] leading-none font-bold tracking-[-0.03em] tabular-nums" : "font-display text-[clamp(4.5rem,7vw,7rem)] leading-none tracking-[0.01em]"} style={mainType ? undefined : { marginLeft: `-${DIGIT_BEARING[String(stat.value)[0]]}em` }}>
        <span className="sr-only">
          {stat.value}
          {stat.unitLabel ?? stat.unit}
        </span>
        <span aria-hidden="true">
          {n}
          <span className="ml-1 text-[0.5em] text-[#e5683b]">{stat.unit}</span>
        </span>
      </p>
      <p className={`mt-4 max-w-[16em] text-[20px] leading-snug text-balance text-cream/80 ${mainType ? "font-normal max-sm:text-[16px]" : "font-light"}`}>
        {stat.href ? (
          <a
            href={stat.href}
            target="_blank"
            rel="noreferrer"
            className="underline decoration-cream/40 underline-offset-4 transition-colors hover:text-cream hover:decoration-cream focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-cream"
          >
            {stat.label}
            <span className="sr-only"> (otwiera się w nowej karcie)</span>
          </a>
        ) : (
          stat.label
        )}
      </p>
    </div>
  );
}

// Cztery liczby: od lg w jednym rzędzie, węziej dwie obok siebie.
// mainType (MAIN, 2026-10-14): liczby w Urbanist bold zamiast Bebas Neue, podpisy bez cienkiego kroju.
export default function StatsRow({ mainType = false }) {
  const ref = useRef(null);
  const [run, setRun] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setRun(true), { threshold: 0.5 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <div ref={ref} className={`grid ${mainType ? "grid-cols-2 gap-x-6 gap-y-10 sm:gap-0" : "divide-y divide-white/20"} sm:grid-cols-2 sm:divide-y-0 lg:grid-cols-4 lg:divide-x`}>
      {STATS.map((stat) => (
        <Stat key={stat.label} stat={stat} run={run} mainType={mainType} />
      ))}
    </div>
  );
}
