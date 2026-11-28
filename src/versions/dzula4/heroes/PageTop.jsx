// Komentarz (2026-11-03): wspólny początek każdej podstrony — pas w subtelnym szarym (FLOOD) pod nawigacją, w nim hero
// strony (tytuł, a na Ofercie, FAQ i Kontakcie też lead i przycisk), a w tle rozrzucone odręczne ilustracje w szarym
// granacie, rysowane przy wejściu — jak ilustracje w tle opinii na stronie głównej (TestimonialDoodles).
import { useEffect, useId, useState } from "react";
import { DOODLES, EASE, FLOOD, NAV_PAD, prefersReducedMotion } from "./tokens";

// Rozrzut po prawej stronie pasa (lewa zostaje dla tytułu i tekstu): rysunek, położenie, wysokość, obrót.
// Pozycje w pikselach od nawigacji i od dołu pasa — rysunki nie nachodzą na siebie ani na tekst przy żadnej wysokości pasa.
// Wszystkie w prawej ok. 20% szerokości — długie tytuły (Kontakt, Oferta) sięgają daleko w prawo.
const SPOTS = [
  ["jelita", { top: "calc(var(--nav-h, 89px) + 20px)", right: "3%" }, "h-24", 5],
  ["talerz", { top: "calc(var(--nav-h, 89px) + 140px)", right: "12%" }, "h-20", -6],
  ["badania", { bottom: "24px", right: "4%" }, "h-28", -4],
];
// FAQ (2026-11-03): same znaki zapytania, większe, w górnej części pasa (nad tekstem po prawej).
const QUESTION_SPOTS = [
  ["question", { top: "calc(var(--nav-h, 89px) + 8px)", right: "3%" }, "h-60", 6],
  ["question", { top: "calc(var(--nav-h, 89px) + 64px)", right: "27%" }, "h-40", -10],
  ["question", { top: "calc(var(--nav-h, 89px) + 16px)", right: "47%" }, "h-28", 8],
];
// Wyższy pas z tekstem po prawej (O mnie, 2026-11-03): te same ilustracje, ale tylko w górnej części pasa.
// Komentarz (2026-11-03): większe ilustracje na O mnie (było h-32 / h-24 / h-24).
const TOP_SPOTS = [
  ["jelita", { top: "calc(var(--nav-h, 89px) + 8px)", right: "3%" }, "h-48", 5],
  ["talerz", { top: "calc(var(--nav-h, 89px) + 44px)", right: "24%" }, "h-36", -6],
  ["badania", { top: "calc(var(--nav-h, 89px) + 16px)", right: "42%" }, "h-36", -4],
]
const INK = "rgba(2,48,85,0.16)";

function Doodle({ name, at, size, rotate, index, on }) {
  const id = useId().replace(/:/g, "");
  const [main, accent] = DOODLES[name];
  return (
    <svg viewBox="0 0 160 120" className={`absolute w-auto ${size}`} style={{ ...at, transform: `rotate(${rotate}deg)` }} fill="none" stroke={INK} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id={`pt-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed={index + 31} />
          <feDisplacementMap in="SourceGraphic" scale="2.4" />
        </filter>
      </defs>
      <g filter={`url(#pt-${id})`}>
        {[...main, ...accent].map((d, i) => (
          <path key={i} d={d} pathLength="1" strokeDasharray="1" strokeDashoffset={on ? 0 : 1} style={{ transition: `stroke-dashoffset 1.4s ${EASE} ${0.25 + index * 0.12 + i * 0.04}s` }} />
        ))}
      </g>
    </svg>
  );
}

// questions — zamiast ilustracji duże znaki zapytania i wyższy pas (FAQ: miejsce na nie nad tekstem).
// tall — wyższy pas z ilustracjami tylko u góry (gdy tekst stoi po prawej, na dole pasa).
export function PageTop({ children, className = "", questions = false, tall: tallProp = false }) {
  const spots = questions ? QUESTION_SPOTS : tallProp ? TOP_SPOTS : SPOTS;
  const tall = questions || tallProp;
  const [on, setOn] = useState(prefersReducedMotion);
  useEffect(() => {
    if (on) return undefined;
    const t = setTimeout(() => setOn(true), 120);
    return () => clearTimeout(t);
  }, [on]);
  return (
    // Wysokość co najmniej ok. połowy ekranu — przy samym tytule (O mnie) pas nie jest płaskim paskiem; treść na dole pasa.
    <section className={`relative isolate flex min-h-[340px] flex-col justify-end overflow-hidden pb-16 ${tall ? "lg:min-h-[clamp(560px,62svh,720px)]" : "lg:min-h-[clamp(480px,52svh,620px)]"} lg:pb-24 ${className}`} style={{ ...NAV_PAD, backgroundColor: FLOOD }}>
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 hidden lg:block">
        {spots.map(([name, at, size, rotate], i) => (
          <Doodle key={i} name={name} at={at} size={size} rotate={rotate} index={i} on={on} />
        ))}
      </div>
      {children}
    </section>
  );
}
