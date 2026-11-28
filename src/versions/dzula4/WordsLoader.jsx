// Komentarz (2026-11-03): ekran ładowania „Słowa” ze szkicu scratch/loader/r01.html #v3 — zamiast pierścienia (PlateLoader).
// Okno na słowa ma 1,5 wysokości wiersza — „ą”, „ę”, „ś” i „P” nie ucinają się u góry ani u dołu.
// Na białym ekranie po kolei trzy etapy pracy: „Analiza.”, „Priorytety.”, „Samodzielność.” (granat, kropka w pomarańczu);
// ostatnie zostaje, potem biel gaśnie i odsłania stronę. Tempo dopasowane do wejścia hero (INTRO_READY_MS = 1500 ms w Main):
// gaśnięcie zaczyna się ok. 1,45 s, po 2,3 s loader znika. Przewijanie zablokowane do końca, jak w PlateLoader.
import { useEffect, useRef, useState } from "react";

const WORDS = ["Analiza", "Priorytety", "Samodzielność"];
const LEAVE_MS = 1450;
const DONE_MS = 2300;

export default function WordsLoader() {
  const rootRef = useRef(null);
  const [phase, setPhase] = useState(0); // 0 — słowa, 1 — gaśnięcie, 2 — koniec
  useEffect(() => {
    const a = setTimeout(() => setPhase(1), LEAVE_MS);
    const b = setTimeout(() => setPhase(2), DONE_MS);
    return () => {
      clearTimeout(a);
      clearTimeout(b);
    };
  }, []);

  const locked = phase < 2;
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

  if (phase >= 2) return null;
  return (
    <div
      ref={rootRef}
      aria-hidden="true"
      className="fixed inset-0 z-40 grid place-items-center bg-white"
      style={{ opacity: phase ? 0 : 1, transition: "opacity 0.75s ease" }}
    >
      <div className="font-urbanist relative h-[1.5em] min-w-[10ch] overflow-hidden text-center leading-[1.5] text-[clamp(2.5rem,7vw,5.5rem)] font-bold tracking-[-0.04em]" style={{ color: "#023055" }}>
        {WORDS.map((w, i) => (
          <span key={w} className={`absolute inset-0 ${i === WORDS.length - 1 ? "wl-last" : "wl-word"}`} style={{ animationDelay: `${0.05 + i * 0.4}s` }}>
            {w}
            <span style={{ color: "#e5683b" }}>.</span>
          </span>
        ))}
      </div>
    </div>
  );
}
