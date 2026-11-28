// MAIN DZULA (2026-10-26): kopia fb2/OutcomesWithPillars.jsx — używa dzula/PillarsSection (płynniejsze pojawianie się).
import { useEffect, useRef, useState } from "react";
import PillarsSection from "./PillarsSection";

// Main - feedback (2026-10-21): „Cztery filary współpracy” bez falistej linii nad sekcją (komentarz klienta: „ten element
// chyba do usunięcia?”). Linia (OutcomesSection w trybie bare) odsłaniała treść filarów — teraz treść pojawia się,
// gdy góra sekcji wjedzie na ekran (raz, bez cofania). Parametry topLine i bare zostały dla zgodności wywołań.
export default function OutcomesWithPillars({ urbanist = false, roomyBottom = false }) {
  const ref = useRef(null);
  const [pillarsShown, setPillarsShown] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || pillarsShown) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setPillarsShown(true);
      },
      // Komentarz (2026-10-29): treść pojawia się dopiero, gdy góra sekcji dojdzie do połowy wysokości ekranu.
      { rootMargin: "0px 0px -50% 0px" },
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [pillarsShown]);
  return (
    <div ref={ref} className={`${urbanist ? "font-urbanist" : "font-satoshi"} text-ink`}>
      <PillarsSection revealed={pillarsShown} cool urbanist={urbanist} roomyBottom={roomyBottom} />
    </div>
  );
}
