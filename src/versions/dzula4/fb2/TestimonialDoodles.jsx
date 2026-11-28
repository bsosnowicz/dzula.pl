// Kopia fb2/TestimonialDoodles.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useId, useRef, useState } from "react";

// Subtelne odręczne ilustracje w tle sekcji opinii (tylko kontur; od 2026-11-02 pomarańczowe zamiast błękitu). Każda dorysowuje się,
// gdy przewinięcie do niej dojdzie. Rozłożone po bokach, za kartami — z dala od pasa liczb na dole.
const SP = (x, y, r) => `M${x} ${y - r} Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`;
const O = (cx, cy, r) => `M${cx - r} ${cy} a${r} ${r} 0 1 0 ${2 * r} 0 a${r} ${r} 0 1 0 ${-2 * r} 0`;
const STAR = (cx, cy, r) =>
  `M${Array.from({ length: 10 }, (_, i) => {
    const a = -Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 ? r * 0.45 : r;
    return `${(cx + rr * Math.cos(a)).toFixed(1)} ${(cy + rr * Math.sin(a)).toFixed(1)}`;
  }).join(" L")} Z`;
const HEART = (cx, cy, s) =>
  `M${cx} ${cy + 15 * s} C${cx - 20 * s} ${cy + 3 * s} ${cx - 20 * s} ${cy - 15 * s} ${cx - 8 * s} ${cy - 15 * s} C${cx - 3 * s} ${cy - 15 * s} ${cx} ${cy - 10 * s} ${cx} ${cy - 7 * s} C${cx} ${cy - 10 * s} ${cx + 3 * s} ${cy - 15 * s} ${cx + 8 * s} ${cy - 15 * s} C${cx + 20 * s} ${cy - 15 * s} ${cx + 20 * s} ${cy + 3 * s} ${cx} ${cy + 15 * s} Z`;

const DOODLES = [
  {
    // dymek z sercem
    at: { top: "10%", left: "3%" },
    paths: [
      "M30 24 L130 22 Q140 22 140 32 L141 74 Q141 84 131 84 L70 86 L50 104 L54 86 L32 86 Q22 86 22 76 L21 34 Q21 24 30 24 Z",
      HEART(81, 55, 1.1),
      SP(150, 16, 6),
    ],
  },
  {
    // gwiazdki oceny
    at: { top: "22%", right: "3%" },
    paths: [STAR(40, 64, 20), STAR(80, 56, 24), STAR(120, 64, 20), "M36 98 L124 96", SP(146, 26, 6), SP(16, 30, 4)],
  },
  {
    // cudzysłów
    at: { top: "36%", left: "6%" },
    paths: [
      "M58 34 Q34 40 34 64 Q34 82 50 82 Q64 82 64 68 Q64 56 50 56 Q48 46 60 40 Z",
      "M108 34 Q84 40 84 64 Q84 82 100 82 Q114 82 114 68 Q114 56 100 56 Q98 46 110 40 Z",
      SP(134, 30, 6),
    ],
  },
  {
    // uśmiech
    at: { top: "48%", right: "6%" },
    paths: [O(80, 60, 38), "M64 50 Q68 44 72 50", "M88 50 Q92 44 96 50", "M60 68 Q80 88 100 68", SP(134, 22, 7), SP(26, 100, 5)],
  },
  {
    // serca
    at: { top: "58%", left: "2%" },
    paths: [HEART(66, 60, 1.6), HEART(114, 44, 0.9), "M34 30 L28 22", "M46 24 L46 14", SP(140, 90, 6)],
  },
  {
    // rozmowa — dwa dymki
    at: { top: "64%", right: "2%" },
    paths: [
      "M22 24 L94 22 Q102 22 102 30 L102 58 Q102 66 94 66 L48 67 L34 80 L37 67 L28 67 Q20 67 20 59 L20 32 Q20 24 28 24 Z",
      "M58 76 L132 74 Q140 74 140 82 L140 104 Q140 112 132 112 L124 112 L126 122 L112 112 L66 113 Q58 113 58 105 Z",
      "M44 45 L46 45 M60 45 L62 45 M76 45 L78 45",
    ],
  },
];

function Doodle({ doodle, index }) {
  const ref = useRef(null);
  const [shown, setShown] = useState(false);
  const id = useId().replace(/:/g, "");
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setShown(true), { rootMargin: "0px 0px -25% 0px" });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);
  return (
    <svg
      ref={ref}
      viewBox="0 0 160 120"
      className="absolute h-32 w-auto text-[#e5683b]/45"
      style={{ ...doodle.at, opacity: shown ? 1 : 0, transition: "opacity 0.2s linear" }}
      fill="none"
      stroke="currentColor"
      strokeWidth="2.2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <defs>
        <filter id={`ink-t-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={index + 21} />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#ink-t-${id})`}>
        {doodle.paths.map((d, i) => (
          <path
            key={i}
            d={d}
            pathLength="1"
            strokeDasharray="1"
            strokeDashoffset={shown ? 0 : 1}
            style={{ transition: `stroke-dashoffset 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${0.08 * i}s` }}
          />
        ))}
      </g>
    </svg>
  );
}

export default function TestimonialDoodles() {
  return (
    <div className="pointer-events-none absolute inset-0 hidden lg:block" aria-hidden="true">
      {DOODLES.map((doodle, i) => (
        <Doodle key={i} doodle={doodle} index={i} />
      ))}
    </div>
  );
}
