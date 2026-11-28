// Kopia fb2/TestimonialsSection.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useRef, useState } from "react";
import StatsRow from "./StatsRow";
import TestimonialDoodles from "./TestimonialDoodles";

// TYMCZASOWE: opinie i imiona są przykładowe — do podmiany na prawdziwe opinie podopiecznych (zdjęcia ze stocków usunięte 2026-11-03).

// Każda karta przesuwa się przy przewijaniu z własną prędkością (factor) i na własnej głębokości — jak na daylightcomputer.com.
// top/left: środek karty w obszarze kart (od lg).
const TESTIMONIALS = [
  {
    name: "Magda",
    topic: "Redukcja masy ciała · 6 miesięcy",
    quote: "Bez skrajności i bez zakazanych produktów. Wreszcie sposób jedzenia, który pasuje do mojego życia, a nie odwrotnie.",
    factor: 0.725,
    top: 8,
    left: 58,
  },
  {
    name: "Anna",
    topic: "Redukcja masy ciała · 6 miesięcy",
    quote: "Pierwszy raz schudłam bez liczenia każdego kęsa. Po pół roku wiem, co jeść, kiedy nikt mi tego nie rozpisuje.",
    factor: 1.5,
    top: 32,
    left: 35,
  },
  {
    name: "Marek",
    topic: "Wyniki badań · 3 miesiące",
    quote: "Ferrytyna wróciła do normy, a ja wreszcie nie jestem zmęczony po południu. Plan był ułożony pod moje badania, nie pod szablon.",
    factor: 1.25,
    top: 58,
    left: 65,
  },
  {
    name: "Katarzyna",
    topic: "Przewód pokarmowy · 6 miesięcy",
    quote: "Po latach wzdęć i odstawiania wszystkiego po kolei ktoś w końcu spojrzał na całość. Dziś jem więcej produktów niż przed współpracą.",
    factor: 1,
    top: 84,
    left: 35,
  },
  {
    name: "Tomasz",
    topic: "Sposób odżywiania · 3 miesiące",
    quote: "Pracuję po dwanaście godzin i myślałem, że zdrowe jedzenie nie jest dla mnie. Wystarczyło kilka dobrze dobranych zmian.",
    factor: 1.5,
    top: 108,
    left: 52,
  },
];

// Telefon: karty stoją jedna pod drugą — przesunięcie paralaksy 35% wartości z komputera, żeby nie nachodziły na siebie.
const MOBILE_PARALLAX = 0.35;

// Komentarz (2026-11-02): nowe copy nagłówka opinii, druga linijka szara zamiast błękitnej.
const TITLE_A = "Zmiany, które";
const TITLE_B = "zostają na dłużej.";

// Litery wjeżdżają po kolei (obrót w głąb + uniesienie), gdy nagłówek wejdzie w widok.
function SplitTitle({ text, shown, delay = 0, className = "" }) {
  return (
    <span className={`inline-block whitespace-nowrap [perspective:2000px] ${className}`} aria-hidden="true">
      {[...text].map((char, i) => (
        <span
          key={i}
          className="inline-block whitespace-pre"
          style={{
            opacity: shown ? 1 : 0,
            transform: shown ? "none" : "translate3d(0, 0.35em, 0) rotateX(-70deg)",
            transformOrigin: "50% 100%",
            transition: `opacity 0.8s ease ${delay + i * 0.035}s, transform 1.1s cubic-bezier(0.22, 1, 0.36, 1) ${delay + i * 0.035}s`,
          }}
        >
          {char}
        </span>
      ))}
    </span>
  );
}

function useDesktopMotion(minWidth = 1024) {
  const query = `(min-width: ${minWidth}px) and (prefers-reduced-motion: no-preference)`;
  const [on, setOn] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setOn(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, [query]);
  return on;
}

// rounded: karty zaokrąglone jak boxy na MAIN (32px), 2026-10-13.
// light (MAIN): sekcja na jasnym tle — kolory przestawia rodzic zmiennymi CSS (--color-navy/cream/…); karty zostają
// niebieskie z jasnym tekstem, więc ich tekst ma tu kolor wpisany na sztywno (2026-10-13).
// cardBg: tło kart (MAIN — półprzezroczysta terakota, 2026-10-13).
// mainType (MAIN): tytuł w Urbanist bold jak duże zdanie S03 wyżej (2026-10-13).
// bottom (kopia 2 MAIN, 2026-10-14): dodatkowa treść na samym dole sekcji, na całą szerokość (np. pas Instagrama).
export default function TestimonialsSection({ rounded = false, light = false, cardBg, mainType = false, bottom = null }) {
  const sectionRef = useRef(null);
  const titleRef = useRef(null);
  const cardRefs = useRef([]);
  // mainType (2026-10-19): ruch „komputerowy” na każdym ekranie (tablet, telefon); scatter — układ porozrzucanych kart
  // ustawiany klasami bez prefiksu (pozostałe wersje: tylko od lg).
  const motion = useDesktopMotion(mainType ? 0 : 1024);
  const wide = useDesktopMotion(768);
  const desktop = useDesktopMotion(1024);
  const scatter = mainType && motion;
  // Rozrzut kart w poziomie (ułamek wartości z komputera): telefon 25%, tablet 80% — karty nie wychodzą za ekran.
  const spread = !scatter || desktop ? 1 : wide ? 0.8 : 0.25;
  // Telefon: karty stoją gęściej (mniejsze odstępy) — paralaksa słabsza (MOBILE_PARALLAX), żeby nie zjeżdżały się w stos.
  const amp = scatter && !wide ? MOBILE_PARALLAX : 1;
  const [titleShown, setTitleShown] = useState(false);
  // Telefon (mainType, 2026-10-19): paralaksa kart jak na komputerze, łagodniejsza (MOBILE_PARALLAX), z lekkim przechyłem.
  const mobileCards = mainType && !motion;
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  useEffect(() => {
    const el = titleRef.current;
    if (!el) return undefined;
    const observer = new IntersectionObserver(([entry]) => entry.isIntersecting && setTitleShown(true), { threshold: 0.4 });
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Paralaksa: postęp sekcji na ekranie (0 — wjeżdża od dołu, 1 — znika u góry) → przesunięcie karty o factor × (1 − 2p) × 100%
  // jej wysokości. Wartość dojeżdża miękko (lerp w rAF), jak przy „scrub” na wzorze.
  useEffect(() => {
    const section = sectionRef.current;
    const cards = cardRefs.current;
    const parallax = motion || (mobileCards && !reducedMotion);
    if (!section || !parallax) {
      // Na telefonie z mainType transformację kart ustawia React (wjazd kart) — nie czyścić jej tutaj.
      if (!mainType) cards.forEach((card) => card && (card.style.transform = ""));
      return undefined;
    }
    let current = null;
    let frame = 0;
    const target = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;
      return Math.min(1, Math.max(0, (vh - rect.top) / (vh + rect.height)));
    };
    const tick = () => {
      const goal = target();
      current = current === null ? goal : current + (goal - current) * 0.12;
      cards.forEach((card, i) => {
        if (!card) return;
        const { factor } = TESTIMONIALS[i];
        card.style.transform = motion
          ? `translate3d(0, ${factor * 100 * amp * (1 - 2 * current)}%, ${(factor - 1) * 100}px)`
          : `translate3d(0, ${factor * 100 * MOBILE_PARALLAX * (1 - 2 * current)}%, 0) rotate(${i % 2 ? 1.2 : -1.2}deg)`;
      });
      frame = Math.abs(goal - current) > 0.0005 ? requestAnimationFrame(tick) : 0;
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(tick);
    };
    tick();
    // Capture: Wersja 1 przewija się w kontenerze, nie w oknie — scroll z każdego elementu dociera tutaj.
    document.addEventListener("scroll", onScroll, { passive: true, capture: true });
    window.addEventListener("resize", onScroll);
    return () => {
      document.removeEventListener("scroll", onScroll, { capture: true });
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [motion, mainType, mobileCards, reducedMotion, amp]);

  return (
    <section ref={sectionRef} aria-labelledby="opinie-title" className={`relative overflow-x-clip bg-navy pt-24 text-cream lg:pt-[12vw] ${bottom ? "pb-24 lg:pb-48" : `${mainType ? "pb-20 md:pb-36" : "pb-32"} lg:pb-[18vw]`}`}>
      <TestimonialDoodles />
      <div className="relative mx-auto max-w-[1400px] px-6 md:px-10 lg:max-w-[var(--gx-maxw,1400px)] lg:px-[var(--gx,2.5rem)]">
        {/* Nagłówek przykleja się tylko w obrębie opinii — kończy się razem z kartami, przed liczbami. */}
        <div>
          {/* Nagłówek przyklejony na 25% wysokości ekranu — karty przepływają nad nim. */}
          <h2
            ref={titleRef}
            id="opinie-title"
            className={`flex flex-col lg:sticky lg:top-[25vh] ${scatter ? "sticky top-[25vh] " : ""}${mainType ? "font-urbanist text-[36px] leading-[1.2] font-bold tracking-[-0.032em] min-[400px]:text-[40px] sm:text-[64px] md:max-lg:text-[8.6vw] lg:text-[6.6vw] [@media(min-width:1280px)_and_(max-width:2047px)]:text-[7.1vw] [@media(min-width:2048px)]:text-[min(6.4vw,10rem)]" : "font-display text-[clamp(3.5rem,8.5vw,9rem)] leading-[0.9] tracking-[0.01em]"}`}
          >
            <span className="sr-only">
              {TITLE_A} {TITLE_B}
            </span>
            <SplitTitle text={TITLE_A} shown={titleShown} />
            <SplitTitle text={TITLE_B} shown={titleShown} delay={0.25} className="self-end text-[#9aa5b1] lg:mt-[0.1em]" />
          </h2>

          <ul className={scatter ? "relative z-10 block h-[1080px] text-[20px] [perspective:900px] md:h-[50em]" : "relative z-10 mt-12 flex flex-col items-center gap-6 text-[20px] [perspective:900px] lg:mt-0 lg:block lg:h-[50em]"}>
            {TESTIMONIALS.map((t, i) => (
              <li
                key={t.name}
                ref={(el) => {
                  cardRefs.current[i] = el;
                }}
                className={scatter ? "absolute w-full" : "w-full lg:absolute"}
                style={
                  motion
                    ? // Telefon: karty bliżej środka (25% rozrzutu z komputera), żeby mieściły się na ekranie.
                      { top: `${t.top}%`, left: `${50 + (t.left - 50) * spread}%`, zIndex: Math.round(t.factor * 20) }
                    : mobileCards
                      ? { transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)`, willChange: "transform" }
                      : undefined
                }
              >
                <figure
                  className={`${scatter ? "" : "mx-auto"} flex h-[14em] w-full max-w-[24em] flex-col justify-between ${mainType ? "max-sm:h-auto max-sm:gap-6" : ""} ${rounded ? "rounded-[32px]" : "rounded-none"} p-[1.25em] shadow-[0_18px_40px_-20px_rgba(0,0,0,0.5)] ring-1 ring-white/10 lg:mx-0 lg:-translate-x-1/2 lg:-translate-y-1/2 ${scatter ? "-translate-x-1/2 -translate-y-1/2 max-md:max-w-[min(78vw,290px)] md:max-lg:max-w-[22em]" : ""}`}
                  style={{ background: cardBg ?? "rgba(24, 72, 122, 0.82)", backdropFilter: "blur(8px)", ...(light ? { color: "#faf8f4" } : null) }}
                >
                  <figcaption className="flex items-center gap-4">
                    {/* Komentarz (2026-11-03, audyt P3): inicjał zamiast zdjęcia ze stocków (obce twarze przy przykładowych opiniach). */}
                    <span aria-hidden="true" className="grid h-12 w-12 shrink-0 place-items-center rounded-full text-[20px] font-bold" style={{ backgroundColor: ["#e5683b", "#6f93b5", "#3F6B58", "#B84A24", "#2d5a82"][i % 5], color: "#ffffff", boxShadow: "0 0 0 3px rgba(250,248,244,0.18)" }}>
                      {t.name.charAt(0)}
                    </span>
                    <span className="leading-tight">
                      <span className="block text-[16px] font-semibold">{t.name}</span>
                      <span className={`mt-0.5 block text-[16px] ${light ? "" : "text-cream/70"}`} style={light ? { color: "rgba(250,248,244,0.7)" } : undefined}>{t.topic}</span>
                    </span>
                  </figcaption>
                  <blockquote className={`text-[20px] leading-snug text-pretty ${mainType ? "font-normal" : "font-light"}`}>„{t.quote}”</blockquote>
                </figure>
              </li>
            ))}
          </ul>
        </div>

        {/* Liczby pod opiniami. */}
        <div className={scatter ? "mt-[15rem] md:mt-[24rem] lg:mt-[26rem]" : "mt-28 lg:mt-[26rem]"}>
          <StatsRow mainType={mainType} />
        </div>
      </div>
      {bottom}
    </section>
  );
}
