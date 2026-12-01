import { useEffect, useLayoutEffect, useRef } from "react";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { setLenis } from "./smoothScroll";
// Strona: Main133.jsx (strona główna, nawigacja, routing podstron) + src/versions/dzula4/ (podstrony i sekcje).
import Site from "./versions/Main133";

export default function App() {
  const containerRef = useRef(null);
  const contentRef = useRef(null);

  // Płynne przewijanie (Lenis): kółko myszy przewija kontener strony z lekką bezwładnością. Lenis ustawia
  // scrollTop kontenera, więc zdarzenia scroll i IntersectionObserver na stronie działają normalnie. Zagnieżdżone
  // przewijane pola (szyny, menu) przewijają się same (allowNestedScroll). Przy ograniczeniu ruchu — zwykłe przewijanie.
  useEffect(() => {
    const wrapper = containerRef.current;
    const content = contentRef.current;
    if (!wrapper || !content || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const lenis = new Lenis({ wrapper, content, lerp: 0.1, smoothWheel: true, allowNestedScroll: true, autoRaf: true });
    setLenis(lenis);
    return () => {
      setLenis(null);
      lenis.destroy();
    };
  }, []);

  // Reveal-on-scroll dla <section>/<footer> oraz delikatny cień na sticky headerze po przewinięciu.
  useLayoutEffect(() => {
    const container = containerRef.current;
    if (!container) return undefined;

    // Strona może opóźnić cień atrybutem data-elevate-at (px przewinięcia) na <header>.
    const onScroll = () => {
      const header = container.querySelector("header");
      if (!header) return;
      const elevateAt = Number(header.dataset.elevateAt) || 4;
      header.classList.toggle("header-elevated", container.scrollTop > elevateAt);
    };
    container.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    let observer;
    let mutations;
    if ("IntersectionObserver" in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add("reveal-visible");
              observer.unobserve(entry.target);
            }
          });
        },
        // Start, gdy góra sekcji minie dolne 8% ekranu (threshold 0, żeby wysokie sekcje nie pojawiały się z opóźnieniem).
        { root: container, threshold: 0, rootMargin: "0px 0px -8% 0px" }
      );
      // Zbiór na ten przebieg efektu: w StrictMode efekt biegnie dwa razy, a drugi obserwator musi objąć te same sekcje.
      const seen = new WeakSet();
      const prepare = (el) => {
        // data-no-reveal: sekcja bez przenikania (np. gdy jej tło musi od razu stykać się z rozlanym kołem).
        if (seen.has(el) || el.hasAttribute("data-no-reveal")) return;
        seen.add(el);
        el.classList.add("reveal-pending");
        if (!el.classList.contains("reveal-visible")) observer.observe(el);
      };
      container.querySelectorAll("section, footer").forEach(prepare);

      // Sekcje dochodzące później (przejście na podstronę, powrót na stronę główną) też dostają reveal.
      // Callback biegnie jako mikrozadanie po zmianie DOM, jeszcze przed malowaniem, więc sekcja nie miga.
      mutations = new MutationObserver((records) => {
        records.forEach((record) =>
          record.addedNodes.forEach((node) => {
            if (!(node instanceof Element)) return;
            if (node.matches("section, footer")) prepare(node);
            node.querySelectorAll("section, footer").forEach(prepare);
          })
        );
      });
      mutations.observe(container, { childList: true, subtree: true });
    }

    return () => {
      container.removeEventListener("scroll", onScroll);
      if (observer) observer.disconnect();
      if (mutations) mutations.disconnect();
    };
  }, []);

  return (
    <div className="flex h-dvh flex-col">
      {/* Strona przewija się w tym kontenerze, nie w window. */}
      <div ref={containerRef} className="min-h-0 flex-1 overflow-auto">
        {/* contentRef: Lenis obserwuje wysokość treści (podstrony, rozwijane sekcje), żeby znać koniec przewijania. */}
        <div ref={contentRef}>
          <Site />
        </div>
      </div>
    </div>
  );
}
