import { briefContent as content } from "./fb2/data/content-brief";
import PillarIllustration, { LightbulbDoodle } from "./fb2/PillarIllustrations";

// MAIN DZULA (2026-10-26): kopia fb2/PillarsSection.jsx. Pojawianie się bez rozmycia (filter: blur) — animowany blur
// na dużych kartach z cieniem i ilustracjami z filtrem szumu SVG (feTurbulence) przeliczał się co klatkę i sekcja
// lekko „przycinała” przy wejściu. Zostaje krycie + uniesienie (tylko kompozycja, bez przerysowań).
function revealStyle(revealed, delay = 0) {
  return {
    opacity: revealed ? 1 : 0,
    transform: revealed ? "none" : "translate3d(0, 28px, 0)",
    transition: revealed
      ? `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s`
      : "opacity 0.4s ease, transform 0.4s ease",
    willChange: revealed ? "auto" : "opacity, transform",
  };
}

const { pillars } = content;

// MAIN (urbanist): opisy filarów skrócone o ok. 15% (2026-10-13), sens jak w briefie.
// MAIN (urbanist): wstęp skrócony o połowę (2026-10-13).
const SHORT_INTRO = "Nie patrzę tylko na kalorie czy pojedynczy wynik. Analizuję odżywianie, zdrowie, badania i codzienny styl życia.";

// MAIN (urbanist): wszystkie ilustracje w granacie marki (2026-10-13).
const PILLAR_COLORS = ["#023055", "#023055", "#023055", "#023055"];

const SHORT_TEXTS = [
  "Zanim zmienimy dietę, analizuję wywiad, wyniki badań, objawy, sposób żywienia, leki, suplementację, aktywność, sen i codzienne funkcjonowanie.",
  "Na początku ustalamy kilka najważniejszych priorytetów i skupiamy się na zmianach kluczowych dla Twojego celu.",
  "Regularnie analizujemy reakcję organizmu, realizację zaleceń i codzienne trudności, a plan na bieżąco dostosowujemy.",
  "Chcę, żebyś rozumiał swoje potrzeby, wiedział, dlaczego coś zmieniamy, i z czasem coraz więcej decyzji podejmował samodzielnie.",
];

// revealed: treść pojawia się płynnie, gdy linia z sekcji wyżej rozejdzie się po krawędzi tej sekcji.
// cool: chłodny jasny błękit Wersji 1 (jak sekcja z arkuszem) zamiast ciepłego szarego; w biel przechodzi dopiero
// pas pod spodem (LogoMarquee w kopii), więc tło jest jednolite.
// urbanist: kroje jak na stronie głównej MAIN (Urbanist zamiast Satoshi + Bebas Neue), 2026-10-13.
// roomyBottom: większy dolny odstęp (MAIN, 2026-10-14 — więcej miejsca przed sekcją z kapsułkami).
export default function PillarsSection({ revealed = true, cool = false, urbanist = false, roomyBottom = false }) {
  return (
    <section id="wspolpraca" data-no-reveal={urbanist ? "" : undefined} aria-labelledby="filary-title" style={cool ? { backgroundColor: "#f5f7f9" } : undefined} className={`${cool ? "" : "bg-[#f5f7f9]"} ${urbanist ? "font-urbanist relative -mt-px" : ""} ${urbanist ? `pt-20 pb-16 md:pt-48 md:max-lg:pt-[var(--pillars-tab-pt,12rem)] ${roomyBottom ? "md:pb-[18rem]" : "md:pb-56"}` : "py-24 md:py-32 short:pt-24 short:pb-8 lg:flex lg:min-h-[100dvh] lg:items-center"}`}>
      <div className={urbanist ? "grid w-full gap-14 px-6 md:px-10 lg:grid-cols-[5fr_7fr] lg:gap-12 lg:pr-[var(--gx-r,max(5vw,min(15vw,calc((100%-1480px)/2))))] lg:pl-[var(--gx-l,15vw)]" : "mx-auto grid w-full max-w-[1400px] gap-14 px-6 md:px-10 lg:grid-cols-[5fr_7fr] lg:gap-12"}>
        <div className="flex flex-col">
          {/* -mt-[0.07em]: górna krawędź wersalików Bebas Neue równo z górną krawędzią kart (bez pustego miejsca nad literami). */}
          <h2 id="filary-title" className={urbanist ? "font-urbanist text-[36px] leading-[1.2] font-bold tracking-[-0.03em] sm:text-[48px] lg:text-[56px] xl:text-[60px] 2xl:text-[68px] text-balance" : "font-display text-[clamp(3.75rem,min(5.2vw,9vh),6.5rem)] leading-[1.2] tracking-[0.01em] lg:-mt-[0.07em]"} style={revealStyle(revealed, 0)}>
            Cztery filary
            <br />
            współpracy
          </h2>
          <p className={urbanist ? "mt-8 max-w-[30rem] text-[20px] leading-[1.5] text-muted xl:text-[24px] short:mt-4 short:text-[16px]" : "mt-6 max-w-[28rem] text-[20px] leading-[1.6] text-muted short:mt-4 short:text-[16px]"} style={revealStyle(revealed, 0.1)}>{urbanist ? SHORT_INTRO : pillars.intro}</p>
          {/* Na dole kolumny, równo z dołem kart — pierwsze zdanie cytatu z briefu. */}
          {/* Puenta na dole kolumny. MAIN (urbanist): bez tła —
              żarówka w terakocie, tekst Urbanist semibold w INK (2026-10-13). */}
          {urbanist ? (
            // Main - feedback (2026-10-21): pod puentą dopisek od klienta (pillars.quoteFollowup), żarówka przy obu linijkach.
            <div
              className="mt-12 flex items-center gap-4 text-[20px] leading-snug text-ink lg:mt-auto lg:mb-4 xl:text-[20px]"
              style={revealStyle(revealed, 0.5)}
            >
              <LightbulbDoodle className="shrink-0 !text-[#e5683b]" />
              <p>
                <span className="block font-semibold lg:whitespace-nowrap">{pillars.quote.split(". ")[0]}.</span>
                {/* feedback v2: dopisek w kolorze puenty (wcześniej szary), lżejszy krój — czytany jako jej druga część. */}
                <span className="mt-1 block font-medium text-ink">{pillars.quoteFollowup}</span>
              </p>
            </div>
          ) : (
            <p className="mt-12 flex items-center gap-2 text-[20px] leading-[1.6] text-muted lg:mt-auto lg:whitespace-nowrap" style={revealStyle(revealed, 0.5)}>
              <LightbulbDoodle />
              {pillars.quote.split(". ")[0]}.
            </p>
          )}
        </div>

        <ul className="grid gap-4 sm:grid-cols-2">
          {pillars.items.map((item, i) => {
            return (
              <li key={item.title} className={`flex min-h-[26rem] flex-col bg-white max-sm:min-h-0 max-sm:p-8 ${urbanist ? "rounded-[32px] lg:p-10" : ""} p-8 short:min-h-0 short:px-6 short:py-6 text-ink shadow-[0_1px_2px_rgba(13,34,54,0.04),0_12px_32px_-18px_rgba(13,34,54,0.18)]`} style={revealStyle(revealed, 0.15 + i * 0.1)}>
                <PillarIllustration index={i} color={urbanist ? PILLAR_COLORS[i % 4] : undefined} />
                <p className="mt-auto pt-16 max-sm:pt-8 text-[16px] leading-[1.5] text-muted short:pt-4 short:text-[16px]">{urbanist ? SHORT_TEXTS[i] : item.text}</p>
                <span className="my-6 block h-px bg-[var(--pillar-rule,var(--color-neutral-200))] short:my-4" aria-hidden="true" />
                <h3 className={`text-[20px] min-[1400px]:whitespace-nowrap ${urbanist ? "font-bold" : "font-medium"}`}>{item.title}</h3>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
