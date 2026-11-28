// Kopia fb2/PillarIllustrations.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useId } from "react";

// Odręczne ilustracje filarów: sam kontur (bez wypełnień), atrament w błękicie. Drżenie kreski daje filtr
// (szum + przesunięcie), więc proste ścieżki wyglądają jak rysowane cienkopisem.
const SPARKLE = (x, y, r) => `M${x} ${y - r} Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`;

// Komentarz (2026-10-31): pomarańczowy akcent (HERO_CTA) — jeden element na rysunek (wykres, środek tarczy, ptaszek,
// północ igły) — i małe animacje (klasy pi-* w index.css): iskierki migoczą, lupa się unosi, rzutka drży, ptaszek
// rysuje się na nowo, ołówek się kołysze, igła kompasu szuka północy.
const ORANGE = "#e5683b";
const Spark = ({ x, y, r }) => <path className="pi-spark" d={SPARKLE(x, y, r)} />;

const DRAWINGS = [
  // Najpierw analiza — kartka wyników z wykresem pod lupą
  <>
    <path d="M40 19 L95 14 L101 97 L46 102 Z" />
    <path d="M58 12 L79 10.5 L80 19 L59 20.5 Z" />
    <path d="M52 34 L86 31.5" />
    <path d="M52.5 45 L78 43" />
    <path d="M53 56 L84 53.5" />
    <path d="M55 86 L62 77 L69 81 L79 67" stroke={ORANGE} />
    <path d="M76 67 L79.5 66.5 L79.5 70" stroke={ORANGE} />
    <g className="pi-float" style={{ transformOrigin: "108px 70px" }}>
      <circle cx="108" cy="70" r="20" />
      <circle cx="108" cy="70" r="15.5" />
      <path d="M97.5 64 Q99.5 57.5 106 56" />
      <path d="M121 86 L136 105 Q140 108 143 104 Q144 101 141 98 L126 81" />
    </g>
    <Spark x={133} y={27} r={8} />
    <Spark x={146} y={44} r={4} />
    <Spark x={26} y={72} r={6} />
  </>,
  // Nie zmieniamy wszystkiego naraz — rzutka trafiona w środek tarczy (Main - feedback, 2026-10-21: prośba klienta
  // o symbol jak emoji 🎯 „trafione w cel”; wcześniej notes z odhaczonym punktem i ołówek). feedback v2: tarcza i rzutka
  // powiększone o 15% (skala wokół środka rysunku, kreska bez pogrubienia) — optycznie jak lupa w filarze 1.
  <>
    <g transform="translate(78 62) scale(1.15) translate(-78 -62)" strokeWidth={2.2 / 1.15}>
    <circle cx="74" cy="64" r="40" />
    <circle cx="74" cy="64" r="28" />
    <circle cx="74" cy="64" r="16" />
    <circle cx="74" cy="64" r="5" stroke={ORANGE} fill={ORANGE} />
    <g className="pi-dart">
      <path d="M75 63 L79.6 59.6" />
      <path d="M79.6 54.8 L90.8 46.4 L94.4 51.2 L83.2 59.6 Z" />
      <path d="M92.6 48.8 L112 34" />
      <path d="M112 34 L127 23 L133 31 Z" />
      <path d="M112 34 L127 23 L121 15 Z" />
    </g>
    <path d="M58 46 L52 40" />
    <path d="M56 78 L50 83" />
    </g>
    <Spark x={147} y={58} r={6} />
    <Spark x={24} y={22} r={5} />
  </>,
  // Plan zmienia się razem z Tobą — notes z jednym odhaczonym punktem i ołówek (2026-10-22, feedback: zamiast bicepsa
  // wraca rysunek, który wcześniej był w filarze 2 — komentarz 8 klienta „a tutaj to, co było w drugim”)
  <>
    <path d="M36 22 L101 18.5 L104 103 L39 106 Z" />
    <path d="M50 24 Q48 14 54 14 Q59 14 57 23" />
    <path d="M64 23 Q62 13 68 13 Q73 13 71 22" />
    <path d="M78 22 Q76 12 82 12 Q87 12 85 21" />
    <path d="M49 39 L62 38.5 L62.5 51 L49.5 51.5 Z" />
    <path className="pi-check" d="M50.5 45 L55 50 L66 34" pathLength="1" stroke={ORANGE} />
    <path d="M70 45 L93 43.5" />
    <path d="M50 62 L63 61.5 L63.5 74 L50.5 74.5 Z" />
    <path d="M70 68.5 L88 67.5" strokeDasharray="1 5" />
    <path d="M51 84 L64 83.5 L64.5 96 L51.5 96.5 Z" />
    <path d="M71 90.5 L85 90" strokeDasharray="1 5" />
    <g className="pi-pencil">
      <path d="M112 93 L134 42 L145 47 L123 98 Z" />
      <path d="M112 93 L113 107 L123 98" />
      <path d="M130 51 L141 56" />
      <path d="M134 42 Q138 34 144 37 Q149 40 145 47" />
    </g>
    <Spark x={118} y={22} r={6} />
    <Spark x={26} y={56} r={6} />
  </>,
  // Celem jest samodzielność — kompas z kierunkiem północy
  <>
    <circle cx="80" cy="63" r="37" />
    <circle cx="80" cy="63" r="31" />
    <g className="pi-needle">
      <path d="M80 36 L88 63 L72 63 Z" stroke={ORANGE} />
      <path d="M88 63 L80 90 L72 63" />
    </g>
    <circle cx="80" cy="63" r="3.2" fill="#fff" />
    <path d="M80 26 L80 31" />
    <path d="M80 95 L80 100" />
    <path d="M43 63 L48 63" />
    <path d="M112 63 L117 63" />
    <path d="M76 20 L76 10 L84 20 L84 10" />
    <path d="M38 33 L29 26" />
    <path d="M34 45 L24 43" />
    <path d="M122 33 L131 26" />
    <path d="M126 45 L136 43" />
    <Spark x={132} y={90} r={7} />
    <Spark x={28} y={88} r={5} />
  </>,
];

// Lewa krawędź kreski w każdym rysunku (z zapasem na grubość i drżenie) — pole rysunku zaczyna się tutaj,
// żeby ilustracja stała równo z tekstem karty.
const LEFT = [17.5, 17.5, 17.5, 20.5];

// color: nadpisuje kolor kreski (MAIN — terakota z przycisku hero, 2026-10-13).
export default function PillarIllustration({ index, color }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox={`${LEFT[index]} 0 ${160 - LEFT[index]} 120`} className="h-32 w-auto self-start text-accent max-sm:h-24 short:h-16" style={color ? { color } : undefined} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id={`ink-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={index + 3} />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#ink-${id})`}>{DRAWINGS[index]}</g>
    </svg>
  );
}

// Mała żarówka w tym samym stylu (kontur, drżąca kreska) — przy zdaniu pod opisem filarów.
export function LightbulbDoodle({ className = "" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="-5 -4 42 44" className={`h-9 w-auto shrink-0 text-accent ${className}`} fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id={`ink-bulb-${id}`} x="-10%" y="-10%" width="120%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.09" numOctaves="2" seed="7" />
          <feDisplacementMap in="SourceGraphic" scale="1.3" />
        </filter>
      </defs>
      <g filter={`url(#ink-bulb-${id})`}>
        <path d="M16 5 C9 5 5 10 5 16 C5 21 8 24 10.5 27 L11.5 30.5 L20.5 30.5 L21.5 27 C24 24 27 21 27 16 C27 10 23 5 16 5 Z" />
        <path d="M12 34 L20 34" />
        <path d="M13.5 37.5 L18.5 37.5" />
        <path d="M13 26 L14 18.5 L16 21.5 L18 18.5 L19 26" />
        <path d="M16 -1.5 L16 1.5" />
        <path d="M4.5 3.5 L6.5 5.5" />
        <path d="M27.5 3.5 L25.5 5.5" />
        <path d="M-2.5 16 L0.5 16" />
        <path d="M31.5 16 L34.5 16" />
      </g>
    </svg>
  );
}
