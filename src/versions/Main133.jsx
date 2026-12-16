// Main Projekt Dzuła – komentarze (Main133, 2026-10-29): kopia „Main Projekt Dzuła” (Main131 + dzula2/) z poprawkami z komentarzy
// Sebastiana do Wersji 4 (2026-10-28); podstrony i sekcje w src/versions/dzula4/ (zmiany nie dotykają Main131).
// Od 2026-11-02 O mnie ze szkicu scratch/o-mnie/r05 (dzula4/OMnie.jsx), dopasowane do strony: pomarańczowe akcenty, przyciski
// „Zarezerwuj miejsce” / „Szczegóły współpracy”; poprzednia O mnie w dzula4/OMnieNakladka.jsx.
// Od 2026-11-03 każda podstrona zaczyna się szarym pasem z ilustracjami w tle (dzula4/heroes/PageTop.jsx); na O mnie w pasie
// sam tytuł „O mnie” (hero ze szkicu r06 cofnięte).
// MAIN DZULA poprawki (Main131, 2026-10-26): kopia MAIN DZULA (Main130) z poprawkami copy po porównaniu z mailem i briefem
// klienta; podstrony w src/versions/dzula2/ (zmiany nie dotykają Main130).
// MAIN DZULA (Main130, 2026-10-26): kopia „Podstrony 5” (Main129) — strona główna bez zmian; Oferta, O mnie i Kontakt
// z „Podstrony 5” (rodzina „Szyna”, kopia w src/versions/dzula/szyna.jsx), FAQ z „Podstrony” (kopia w src/versions/dzula/FaqKarta.jsx).
// Podstrony 5 (Main129, dawniej „Prototyp 5”, 2026-10-26): kopia „Main – szyna” (Main110); rodzina podstron skopiowana do src/versions/proto5/szyna.jsx
// (wspólny zestaw x16/ zostaje wspólny). Zmiany tutaj nie dotykają Main110.
// Main – szyna (Main110, 2026-10-22): kopia Main (strona główna bez zmian) z czterema podstronami w rodzinie
// „Szyna” (src/versions/x16c/szyna.jsx). Powtarzalne treści w poziomych rzędach kart przewijanych w bok (strzałki przy nagłówku), pod hero zawsze szyna wystająca poza ekran; reszta sekcji dwukolumnowa.
// Zasady: bez tagów nad nagłówkami, numeracji „01 02”, falistych podkreśleń, ruchomych kół i pastelowych pól.
// feedback v2 (Main75, 2026-10-21): kopia „Main - feedback” (Main74) z poprawkami z przeglądu sekcji — Oferta krótsza
// (spis treści, podsumowanie wariantów w hero, zwinięte: przebieg w kartach, 17 punktów w 4 grupach, tabela porównania;
// płatność pod ceną, ikony przy „Dlaczego liczba miejsc…”), O mnie z pełną treścią z briefu i zdjęciem w hero, na stronie
// głównej mniej bieli nad filarami, większa rzutka i dopisek w kolorze puenty. Sekcje z src/versions/fb2 (kopia fb).
// Poniżej opis bazy:
// Main - feedback (Main74, 2026-10-21): kopia Main (Main67) z poprawkami z komentarzy Sebastiana do Wersji 3 (link u klienta):
// bez przycisku „Poznaj moje podejście” w hero, bez kropki-mety na końcu drogi „Jak pomagam?”, bez falistej linii nad
// filarami, rzutka w tarczy w filarze 2, dopisek pod puentą filarów, zmiany w kartach wariantów, bez liczby 8/10.
// Od 2026-10-21 (mail klienta) podstrony Oferta / O mnie / FAQ / Kontakt: Oferta (/oferta, dawniej /wspolpraca) z sekcjami
// z maila (OfferSections), wystąpienia i podcasty na O mnie (#media, bez osobnej strony Media), stopka na podstronach.
// Sekcje z src/versions/fb (kopia src/versions/alt) — zmiany w nich nie dotykają Main.
// Wersja 1 – kopia 1 (Main41, dawniej „kopia 3”): kopia „Wersji 1 – kopia 2” (Main40) z 2026-10-12 — sekcja wariantów w wersji C (wspólne
// elementy w kartach, „W cenie”). Rozwijana osobno.
// Sekcje z dzula-alt (src/versions/alt) są wspólne dla Main38/39/40 — zmiana w nich działa we wszystkich.
// Wersja 1 – kopia (Main39): kopia Wersji 1 (Main38) z 2026-10-12 do sesji projektowej — rozwijana osobno, Main38 zostaje bez zmian.
// Sekcje z dzula-alt (src/versions/alt) są wspólne dla obu plików — zmiana w nich działa w obu wersjach.
// Wersja 1 (Main38) — od 2026-09-30 pierwsza sekcja jak w Test 5 (Main30): arkusz „Wspólnie przeanalizujemy…” w przypiętym
// hero + tytuł „abyśmy wspólnie ustalili:” i trzy pola; pod nimi cytat z briefu wypełniany przy przewijaniu (QuoteFill).
import { createContext, useContext, useEffect, useLayoutEffect, useRef, useState } from "react";
import { briefContent as content } from "../data/content-brief";
import { shiftScroll } from "../smoothScroll";
import WordsLoader from "./dzula4/WordsLoader";
// Sekcje przeniesione z dzula-alt (od czterech filarów do stopki) — w Wersji 1 pod „3 czy 6 miesięcy?”.
import OutcomesWithPillars from "./dzula4/OutcomesWithPillars";
import TestimonialsSection from "./dzula4/fb2/TestimonialsSection";
import AboutSection from "./dzula4/fb2/AboutSection";
import Footer from "./dzula4/fb2/Footer";
import SubFooter from "./dzula4/Footer";
import * as Family from "./dzula4/szyna";
import { FaqPage as FaqKarta } from "./dzula4/FaqKarta";
// Komentarz (2026-11-02): O mnie ze szkicu scratch/o-mnie/r05 (dzula4/OMnie.jsx); poprzednia wersja w dzula4/OMnieNakladka.jsx.
import { OMniePage as OMnie } from "./dzula4/OMnie";
// Hero ze zdjęciem przy biurku (2026-12-16, z prototypu: wariant F „Hero 2 - nowe zdjęcie”).
import { FullBleed } from "./dzula4/HeroFullBleed";
import { LegalPage } from "./dzula4/LegalPage";
import { POLITYKA, REGULAMIN } from "../data/legal";

// 1 Wersja — kopia Main (Main21): hero i przejście z hero jak w Main (przypięte hero, koło rozlewa się na cały ekran),
// ale bez arkusza i bez sekcji strony głównej — po rozlaniu pusta sekcja (id="sekcja-1") z dużą ilością miejsca na
// kolejne sekcje, budowane po kolei. Nawigacja, menu i podstrony (Współpraca, O mnie, Media, FAQ, Kontakt) jak w Main.

const ACCENT = "#023055"; // granat marki
// Kolor drugorzędny przycisku „Dołącz do listy oczekujących” (dawniej „Umów konsultację”) w hero — terakota (wybrana 2026-10-13 z terakoty / szałwii / morskiego).
// Komentarz (2026-11-03, audyt P1 + komentarz): tło przycisków — żywy pomarańcz #D34317 z białym napisem (CTA_TEXT, 4,58:1, AA).
const CTA_BG = "#D34317";
const CTA_TEXT = "#ffffff";
const HERO_CTA = "#e5683b"; // Main (2026-10-29): koral z „Main – nowa paleta” zamiast terakoty #B5533A. Kopia 2 (2026-10-14): — główny przycisk i aktywna kropka dymka
const INK = "#0d2236";
const MUTED = "#5c6b78";
const CREAM = "#faf8f4"; // tło hero (ciepła biel)
// Kolor, którym koło zalewa ekran — i tło sekcji pod hero, żeby przejście było bez szwu
// (środkowy ton gradientu koła, tak jak w dawnej Main - 2).
const FLOOD = "#eef2f6";
// Tło kart, pól i jasnych pasów (2026-10-30, ujednolicenie kolorów): subtelniejszy szary, ten sam co FLOOD w dzula4/heroes/tokens.js.
// FLOOD zostaje tylko dla rozlania koła i sekcji, która je przedłuża (filary).
const CARD_BG = "#f5f7f9";


// Komentarz (2026-11-03): intro „Słowa” (dzula4/WordsLoader.jsx) gaśnie od ok. 1,45 s — wejście hero startuje razem z nim.
const INTRO_READY_MS = 1500;

// Jeden, spójny pierścień fokusu dla wszystkich linków i przycisków wariantu.
const MAIN_PALETTE = { "--gx": "max(5vw, calc((100% - 1480px) / 2))", "--gx-l": "var(--gx)", "--gx-r": "var(--gx)", "--gx-maxw": "none", "--pillars-tab-pt": "3rem", "--color-navy": "#023055", "--color-ink": "#0d2236", "--color-muted": "#5c6b78", "--color-accent-soft": "#9CC3E6", "--color-cream": "#faf8f4", "--chip-line": "#e0e8f0", "--pillar-rule": "#e0e8f0" };
const HAIRLINE = "#e0e8f0"; // chłodna linia (2026-10-19: zamiast beżowej #e0e8f0 — spójnie z granatową paletą)
const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#023055]";


// Zakładki nawigacji = podstrony (patrz PAGES przy komponentach podstron).
// Main - feedback (2026-10-21, mail klienta): Oferta / O mnie / FAQ / Kontakt — „Współpraca” to teraz „Oferta” (/oferta),
// osobnej podstrony Media nie ma (wystąpienia i podcasty są na O mnie, #media). Regulamin klient doślę.
// Komentarz (2026-11-03): zakładka strony głównej („Start”, 2026-11-04 zamiast „Home”) na początku, bez „Kontakt” — Kontakt to przycisk
// po prawej stronie paska (i w menu na telefonie).
const NAV_ITEMS = [
  { label: "Start", href: "/" },
  { label: "Oferta", href: "/oferta" },
  { label: "O mnie", href: "/o-mnie" },
  { label: "FAQ", href: "/faq" },
];

// "Odpowiedź…": skrót zdania z briefu (packages.includes: "odpowiadam w dni robocze, standardowo w ciągu 24 godzin").
// Chipy prowadzą prosto do odpowiadającego pytania w FAQ (otwiera się po wejściu) albo do porównania wariantów.
// Feedback 2026-10-22: trzeci chip to „Gwarancja indywidualnego podejścia” (komentarz 2 klienta); bez „3 lub 6 miesięcy”.
const TRUST_CHIPS = [
  { label: "Współpraca online", href: "/faq#online" },
  { label: "Odpowiedź zwykle w 24 h", href: "/faq#kontakt" },
  { label: "Gwarancja indywidualnego podejścia", href: "/oferta" },
];

// Bez „Nie zmieniamy dziesięciu rzeczy naraz…” (feedback 2026-10-14: za długie, 3 linijki w dymku); content-brief bez zmian.
export const RULES = content.qualification.rules.filter((rule) => !rule.startsWith("Nie zmieniamy dziesięciu"));
// Dymek z zasadami i chip mediów — ten sam próg co w Main (.hero-wide-only z index.css: ≥1800×1050).
// Przy wysokości poniżej 1113 px pudełko zdjęcia jest niższe i węższe (100dvh − nawigacja − 1.5rem < 1000), więc
// dymek jest wtedy węższy i bliżej Sebastiana, żeby nie wchodził na h1 (klasy [@media(max-height:1112px)] niżej);
// to samo poniżej 1860 px szerokości, gdzie kolumna tekstu jest najbliżej zdjęcia.

// Wspólne wymiary/pozycja pudełka ze zdjęciem — scena i nakładki muszą się z nim pokrywać 1:1.
// Wysokość rośnie z ekranem, ale nie przekracza miejsca pod nawigacją (--nav-h mierzy komponent), więc twarz
// nie chowa się pod paskiem na laptopach (1280×720, 1366×768, 1536×864). Szerokość z proporcji zdjęcia (1099:1000).
// Trzeci limit (od szerokości ekranu) na lg/xl pilnuje, żeby na wysokich ekranach 1024–1280 głowa nie wychodziła
// za prawą krawędź (np. 1024×1000, iPad Pro w pionie).
// Hero: układ desktopowy od 1024 px przy proporcjach ekranu ≥ 5:4 (warianty hd/tab/nothd w index.css).
const HERO_DESKTOP_QUERY = "(min-width: 1024px) and (min-aspect-ratio: 5/4)";
// Od 1280 px ramka zdjęcia stoi przy prawym marginesie strony (--gx), jak treść pozostałych sekcji (2026-10-19).
// Hero od 1645 px (2026-10-20): tekst od min(--gx, 8vw), zdjęcie 3vw od prawej — jak w Main66. MAIN DZULA poprawki (2026-10-26):
// tekst i nawigacja od --gx z obu stron (tekst był przy lewej krawędzi, przycisk nawigacji przy prawej); zdjęcie zostaje
// 3vw od prawej — przy --gx po prawej było ściśnięte i nachodziło na tekst.
// Od 2048 px (MAIN DZULA poprawki, 2026-10-26): układ hero liczony od ramki --hf = min(100vw, 2600px) wyśrodkowanej na
// ekranie (równe marginesy 7% ramki z obu stron, tak samo w nawigacji), wysokość hero najwyżej HERO_MAX_H, zdjęcie najwyżej
// 1240 px — przy oddalaniu hero nie rozjeżdża się do krawędzi i skaluje się jak pozostałe sekcje.
const HERO_MAX_H = 1360;
const PHOTO_BOX =
  "hd:absolute hd:bottom-0 hd:left-[calc(36%+40px)] hd:aspect-[1099/1000] hd:w-auto hd:h-[min(760px,calc(100dvh-var(--nav-h,89px)-1.5rem),calc(75vw-80px))] hdxl:left-auto! hdxl:right-[var(--hx-r,var(--gx))]! hdxl:h-[min(880px,calc(100dvh-var(--nav-h,89px)-1.5rem),calc(70vw-100px))] hd2xl:h-[min(1000px,calc(100dvh-var(--nav-h,89px)-1.5rem))] [@media(min-width:2048px)_and_(min-aspect-ratio:5/4)]:h-[min(calc(100dvh-var(--nav-h,89px)-1.5rem),calc(var(--hf,100vw)*0.46),1240px)]";

// Logo z pliku marki (kremowy napis na granatowym kole, 2000×2000). viewBox wycina sam napis "Dzuła",
// a filtr zamienia jasność na krycie: tło koła → przezroczyste, napis → granat marki (#023055).
// Dzięki temu logo pokazuje się ostro na jasnej nawigacji bez osobnego, przekolorowanego pliku.
// Komentarz (2026-10-31): logo „Dzuła.dietetyk” z Figmy (Brand - Social, node 2892:14), SVG w public/brand/logo-figma.svg.
function BrandWordmark({ className }) {
  return <img src={asset("/brand/logo-figma.svg")} alt="" className={className} />;
}

// Przypięte hero trzyma się ekranu przez PIN_DVH przewijania (w jednostkach dvh):
// 0–100 rozlanie koła (treść hero gaśnie do 70, koło kryje ekran ok. 80), TEXT_IN_START–TEXT_IN_END pojawienie się
// "Moje podejście", od TEXT_IN_END do końca — arkusz odhacza się wiersz po wierszu.
// Wejście arkusza zaczyna się tuż po zgaśnięciu hero i trwa 45dvh (łagodne pojawienie się z lekkim uniesieniem,
// bez gwałtownego "wskoczenia" napisu). Potem odhaczanie: 8 wierszy na ok. 48dvh (ok. trzy ruchy kółkiem, pół listy na ok. 24dvh)
// i ok. 19dvh na obejrzenie całości; wynik analizy ("Dzięki temu możemy
// ustalić:") jest osobną sekcją pod arkuszem (OutcomesSection).
// Wersja 1: pin kończy się tuż po odhaczeniu ostatniego wiersza (s ≈ 130; odhaczanie ok. 48dvh jak wcześniej), więc sekcja „abyśmy mogli ustalić” wjeżdża
// po ok. jednym ruchu kółkiem (bez długiego oglądania całości).
// Kopia: hero NIE jest przypięte — strona przewija się od razu w dół, bez przejścia (przenikania) między hero a arkuszem;
// arkusz „Wspólnie przeanalizujemy…” to zwykła sekcja pod hero (ApproachSection bez przypięcia).
const HERO_PIN = false;
// Kopia: bez rosnącego koła — hero gaśnie, tło przechodzi w kolor rozlania, arkusz wchodzi od razu (pin krótszy o 42dvh).
const PIN_DVH = 93;
// Odhaczanie liczone od przewinięcia: trwa ROWS_SPAN_DVH; pin puszcza tuż po odhaczeniu „Codzienny styl życia” (s ≈ 130).
const ROWS_SPAN_DVH = 51;
// Część postępu arkusza (0–1), w której odhaczają się wszystkie wiersze; reszta to chwila na obejrzenie całości.
const ROWS_END = 0.94;
const FLOOD_DVH = 34; // Wersja 1: rozlanie krótsze (było 100) — hero znika, a arkusz wchodzi ok. 2–3 ruchy kółkiem wcześniej
const TEXT_IN_START = 25;
const TEXT_IN_END = 44; // Wersja 1: krótkie wejście arkusza — odhaczanie rusza ok. 3–4 ruchy kółkiem wcześniej
const TEXT_IN_RISE_PX = 12; // o ile arkusz z napisem unosi się przy wejściu
// Treść hero poniżej tego krycia nie przyjmuje kliknięć ani fokusu (inert) — nie ma "martwych", półprzezroczystych CTA.
const HERO_INERT_BELOW = 0.3;
// Do tej odległości przewinięcia (px, ok. dwa ruchy kółkiem myszy) nawigacja nie reaguje: nie chowa się i nie dostaje cienia.
const NAV_CALM_PX = 240;

const smoothstep = (a, b, x) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};


// ══ Arkusz „Wspólnie przeanalizujemy…” z Main (Main21) — pojawia się na kolorze rozlania w przypiętym hero ══
const clamp01 = (x) => Math.min(1, Math.max(0, x));
// Postęp 0→1 wewnątrz odcinka [a, b] ogólnego postępu sekcji.
const span = (p, a, b) => clamp01((p - a) / (b - a));
// ── "Dokument, który powstaje": oś czasu sekcji (postęp 0→1 z przewijania)
//    Napis "Wspólnie przeanalizujemy…" stoi od początku · 0,00–0,78 arkusz odhacza się wiersz po wierszu
//    · reszta: chwila na obejrzenie całości. Wynik analizy jest w osobnej sekcji pod arkuszem (OutcomesSection).
const HEADLINE = "Wspólnie przeanalizujemy…";
// Domknięcie arkusza słowo w słowo z briefu (pillars.introBold): "Dzięki temu możemy ustalić, co rzeczywiście warto
// zmienić, co wymaga dalszej diagnostyki, a czego nie ma potrzeby komplikować." → nagłówek + trzy wyniki analizy.
// To nie ranking priorytetów, więc bez numeracji; prawdziwe priorytety są indywidualne i ich nie wymyślamy.

// Wiersze arkusza — obszary analizy z briefu (content.pillars.intro). Treść zastępują abstrakcyjne paski
// (szerokość w %), żeby nie udawać prawdziwej dokumentacji ani nie wymyślać wyników.
const SHEET_ROWS = [
  { label: "Sposób odżywiania", bars: [72, 38], note: "Co, kiedy i ile jesz na co dzień." },
  { label: "Objawy", bars: [56], note: "Co Ci dolega i kiedy się nasila." },
  { label: "Historię zdrowotną", bars: [78, 46], note: "Choroby, leczenie i to, co już było próbowane." },
  { label: "Wyniki badań", bars: [64, 52], note: "Aktualne wyniki i to, czego może brakować." },
  { label: "Leki i suplementy", bars: [48], note: "Co przyjmujesz na stałe i doraźnie." },
  { label: "Aktywność", bars: [60], note: "Ile i jak się ruszasz w ciągu tygodnia." },
  { label: "Sen", bars: [44], note: "Ile śpisz i jak się regenerujesz." },
  { label: "Codzienny styl życia", bars: [68, 30], note: "Praca, rytm dnia i to, co realnie da się zmienić." },
];

function ApproachDocument({ apiRef }) {
  const checkBgRefs = useRef([]);
  const checkPathRefs = useRef([]);
  const labelRefs = useRef([]);
  const barRefs = useRef([]);

  // Rodzic (przypięte hero albo samodzielna sekcja) woła apiRef.current(postęp) przy każdym przewinięciu.
  // Wszystko zapisujemy prosto do DOM — bez re-renderu Reacta na każdą klatkę.
  useEffect(() => {
    apiRef.current = (p) => {
      // Wiersze odhaczają się po kolei; paski treści "dopisują się" zaraz po znaczniku.
      const rows = span(p, 0, ROWS_END) * SHEET_ROWS.length;
      SHEET_ROWS.forEach((row, i) => {
        const k = clamp01(rows - i);
        if (checkBgRefs.current[i]) checkBgRefs.current[i].style.opacity = String(k);
        if (checkPathRefs.current[i]) checkPathRefs.current[i].style.strokeDashoffset = String(1 - span(k, 0.3, 1));
        if (labelRefs.current[i]) labelRefs.current[i].style.opacity = String(0.35 + 0.65 * k);
        row.bars.forEach((_, b) => {
          const bar = barRefs.current[i]?.[b];
          if (bar) bar.style.transform = `scaleX(${span(k, 0.2 + b * 0.3, 0.8 + b * 0.2)})`;
        });
      });
    };
    return () => {
      apiRef.current = null;
    };
  }, [apiRef]);

  return (
    // Od lg: nagłówek ma naturalną szerokość, a arkusz stoi na środku obszaru od prawej krawędzi nagłówka do prawej
    // krawędzi strony (flex-1 bez prawego marginesu; symetryczny padding obszaru nie przesuwa środka).
    <div className="flex w-full min-w-0 flex-col gap-10 px-6 sm:gap-8 md:max-lg:flex-row md:max-lg:items-center md:max-lg:gap-8 md:max-lg:px-10 lg:flex-row lg:items-center lg:gap-0 lg:px-[var(--gx)]">
      <div className="min-w-0 md:max-lg:shrink-0 lg:shrink-0">
        {/* Nagłówek sekcji (h2, czytany przez czytniki ekranu). Cała strona w Urbanist (2026-10-14; wcześniej Newsreader dla zdań-tez):
            zdania-tezy (ten napis i zasada z briefu w hero). Wyliczankę obszarów czytnik dostaje zdaniem z briefu. */}
        <h2
          tabIndex={-1}
          data-approach-heading=""
          className="font-urbanist outline-none text-[clamp(1.75rem,9.4vw,2.25rem)] leading-[1.2] font-bold tracking-[-0.03em] sm:text-[48px] lg:w-max lg:text-[56px] xl:text-[60px] 2xl:text-[68px]"
          style={{ color: INK }}
        >
          {/* Jawne łamanie: "Wspólnie" / "przeanalizujemy…". Blok ma wtedy dokładnie szerokość dłuższej linii, więc
              arkusz obok da się wyśrodkować między prawą krawędzią tekstu a prawą krawędzią strony. */}
          {HEADLINE.split(" ").map((word, i) => (
            <span key={word} className="block whitespace-nowrap">
              {i > 0 ? " " : ""}
              {word}
            </span>
          ))}
        </h2>
        <p className="sr-only">{content.pillars.intro}</p>
      </div>

      {/* Arkusz dosunięty do prawej: jego prawa krawędź = prawa krawędź pól „…abyśmy mogli ustalić:” niżej. */}
      <div className="flex min-w-0 justify-center md:max-lg:flex-1 md:max-lg:justify-end lg:flex-1 lg:justify-end lg:pl-[3vw]">
        <div className="font-urbanist relative w-[min(calc(100vw-3rem),400px)] max-w-full md:max-lg:w-[min(48vw,440px)] lg:w-[min(36vw,820px)]">
          {/* Drugi arkusz pod spodem — głębia "stosu kartek" */}
          <div
            className="absolute inset-0 rotate-[2.5deg] rounded-[28px] border"
            style={{ borderColor: HAIRLINE, backgroundColor: CARD_BG }}
            aria-hidden="true"
          />
          {/* Na białym tle sekcji arkusz odcina się cienką ramką i mocniejszym cieniem (2026-10-13); spodni arkusz w FLOOD. */}
          <div
            className="relative -rotate-[1.5deg] rounded-[28px] border bg-white p-4 sm:p-6 lg:p-10 2xl:p-12 [@media(min-width:1024px)_and_(max-height:800px)]:p-8"
            style={{ borderColor: HAIRLINE, boxShadow: "0 1px 3px rgba(2,48,85,0.1), 0 40px 80px -36px rgba(2,48,85,0.45)" }}
          >
            <div aria-hidden="true">
            {SHEET_ROWS.map((row, i) => (
              <div
                key={row.label}
                className="flex items-center gap-2 border-b py-2 sm:py-2 lg:gap-6 lg:py-4 2xl:py-4 [@media(min-width:1024px)_and_(max-height:800px)]:py-2"
                style={{ borderColor: "rgba(2,48,85,0.07)" }}
              >
                <span
                  className="relative grid h-5 w-5 shrink-0 place-items-center rounded-full lg:h-7 lg:w-7 2xl:h-8 2xl:w-8"
                  style={{ boxShadow: "inset 0 0 0 1.5px rgba(2,48,85,0.25)" }}
                >
                  <span ref={(el) => (checkBgRefs.current[i] = el)} className="absolute inset-0 rounded-full" style={{ backgroundColor: ACCENT, opacity: 0 }} />
                  <svg viewBox="0 0 24 24" className="relative h-3 w-3 lg:h-4 lg:w-4 2xl:h-[20px] 2xl:w-[20px]" fill="none">
                    <path
                      ref={(el) => (checkPathRefs.current[i] = el)}
                      d="M5 12.5 L10 17 L19 7.5"
                      stroke={CREAM}
                      strokeWidth="2.8"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      pathLength="1"
                      strokeDasharray="1"
                      strokeDashoffset="1"
                    />
                  </svg>
                </span>
                <span
                  ref={(el) => (labelRefs.current[i] = el)}
                  className="w-[9.5em] shrink-0 text-[16px] font-semibold lg:text-[16px] 2xl:text-[20px]"
                  style={{ color: INK, opacity: 0.4 }}
                >
                  {row.label}
                </span>
                {/* Notatki przy wierszu: cienkie kreski „pisma” (szkielet tekstu, jak w Wersji 1; przywrócone 2026-10-13) */}
                <span className="flex flex-1 flex-col gap-2">
                  {row.bars.map((width, b) => (
                    <span
                      key={b}
                      ref={(el) => ((barRefs.current[i] ||= [])[b] = el)}
                      className={`block h-[3px] origin-left rounded-full lg:h-1 ${b > 0 ? "hidden sm:block" : ""}`}
                      style={{ width: `${width}%`, backgroundColor: "rgba(2,48,85,0.16)", transform: "scaleX(0)" }}
                    />
                  ))}
                </span>
              </div>
            ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// Wynik analizy jako osobna mini-sekcja pod arkuszem. Wariant B: czysto typograficzny — trzy duże zdania jedno
// pod drugim, oddzielone cienkimi liniami; słowa-klucze w pogrubionym granacie, reszta lżejsza. Zdania wchodzą
// po kolei, gdy sekcja pojawi się w widoku.

const focusApproachHeading = () =>
  [...document.querySelectorAll("[data-approach-heading]")].find((el) => el.getClientRects().length)?.focus({ preventScroll: true });

// Niski ekran (telefon poziomo, bardzo małe telefony 320×568): przypięty arkusz nie mieści się w 100dvh, więc sekcja
// płynie normalnie. Ten sam warunek jest w klasach [@media(...)] poniżej — trzymać je w zgodzie.
const SHORT_VIEWPORT = "(max-height: 520px), (max-width: 359px) and (max-height: 600px)";
const UNPINNED =
  "[@media(max-height:520px)]:static [@media(max-height:520px)]:h-auto [@media(max-height:520px)]:py-16 [@media(max-width:359px)_and_(max-height:600px)]:static [@media(max-width:359px)_and_(max-height:600px)]:h-auto [@media(max-width:359px)_and_(max-height:600px)]:py-16";

// Samodzielna, przypięta (sticky) wersja sekcji "Moje podejście". Na dużych ekranach ta sama wizualizacja
// jest wbudowana w przypięte hero (po rozlaniu koła) — tę sekcję montujemy tylko na mobile i przy ograniczeniu
// ruchu. Przy ograniczeniu ruchu i na niskich ekranach sekcja nie jest przypięta: arkusz stoi od razu w stanie
// końcowym, zamiast "wisieć" przez 160vh albo wystawać poza ekran.
function ApproachSection({ id, Visual, pinned = true }) {
  const sectionRef = useRef(null);
  const apiRef = useRef(null);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [contentIn, setContentIn] = useState(false);
  const contentRef = useRef(null);
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || reducedMotion) return undefined;
    // Wejście jak w „…abyśmy mogli ustalić” (2026-10-14): start, gdy treść minie dolne 30% ekranu; reset, gdy po
    // powrocie na hero cała sekcja zniknie pod dolną krawędzią — przy kolejnym zjeździe animuje się od nowa.
    const root = section.closest(".overflow-auto");
    // Start, gdy dolna krawędź ekranu dojdzie do połowy sekcji (widać połowę jej wysokości, 2026-10-14). Telefon (2026-10-19):
    // już przy 15% — sekcja jest tam prawie wysokości ekranu i przy progu 50% przez chwilę widać puste białe pole.
    const ratio = window.matchMedia("(min-width: 1024px)").matches ? 0.5 : 0.15;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && e.intersectionRatio >= ratio && setContentIn(true), {
      root,
      threshold: ratio,
    });
    const reset = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) setContentIn(false);
    }, { root, rootMargin: "0px 0px -48px 0px", threshold: 0 });
    // -48px (2026-10-14): na górze strony sekcja styka się z dolną krawędzią ekranu — samo zetknięcie liczyło się jako
    // „widoczna” i reset nie zachodził; teraz sekcja schowana do 48 px pod krawędzią też się zeruje.
    io.observe(section);
    reset.observe(section);
    return () => {
      io.disconnect();
      reset.disconnect();
    };
  }, [reducedMotion]);

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (reducedMotion) {
      apiRef.current?.(1);
      return undefined;
    }

    if (!pinned) {
      // Bez przypięcia: lista odhacza się sama (ok. 1,4 s) dopiero po wejściu sekcji (contentIn + 0,45 s na jej
      // pojawienie się, 2026-10-14); gdy sekcja się schowa (powrót na hero) — reset, przy kolejnym zjeździe od nowa.
      apiRef.current?.(0);
      if (!contentIn) return undefined;
      let frame = 0;
      const wait = setTimeout(() => {
        const start = performance.now();
        const tick = (now) => {
          const t = Math.min(1, (now - start) / 1400);
          const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2; // łagodny start i koniec
          apiRef.current?.(eased);
          if (t < 1) frame = requestAnimationFrame(tick);
        };
        frame = requestAnimationFrame(tick);
      }, 450);
      return () => {
        clearTimeout(wait);
        if (frame) cancelAnimationFrame(frame);
      };
    }

    const scrollEl = section.closest(".overflow-auto") ?? window;
    const short = window.matchMedia(SHORT_VIEWPORT);
    let frame = 0;

    const update = () => {
      frame = 0;
      if (short.matches) {
        apiRef.current?.(1);
        return;
      }
      const viewTop = scrollEl === window ? 0 : scrollEl.getBoundingClientRect().top;
      const viewH = scrollEl === window ? window.innerHeight : scrollEl.clientHeight;
      const rect = section.getBoundingClientRect();
      const range = rect.height - viewH;
      const scrolled = viewTop - rect.top;
      apiRef.current?.(range > 0 ? clamp01(scrolled / range) : 1);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion, pinned, contentIn]);

  return (
    <section
      id={id}
      ref={sectionRef}
      data-no-reveal={pinned ? undefined : ""}
      className={`relative ${reducedMotion || !pinned ? "" : "h-[220vh] [@media(max-height:520px)]:h-auto [@media(max-width:359px)_and_(max-height:600px)]:h-auto"}`}
      style={{ backgroundColor: "#ffffff" }}
    >
      <div className={reducedMotion || !pinned ? "flex items-center pt-24 pb-24 lg:pt-[22rem] lg:pb-56" : `sticky top-0 flex h-[100dvh] items-center ${UNPINNED}`}>
        {/* Tło sekcji stoi; napisy i arkusz wchodzą razem (fade + wjazd), gdy sekcja wjedzie spod hero (2026-10-13). */}
        <div
          ref={contentRef}
          className="flex w-full"
          style={reducedMotion ? undefined : { opacity: contentIn ? 1 : 0, transform: contentIn ? "none" : "translateY(32px)", transition: "opacity 0.55s cubic-bezier(0.22,1,0.36,1), transform 0.7s cubic-bezier(0.22,1,0.36,1)" }}
        >
          <Visual apiRef={apiRef} />
        </div>
      </div>
    </section>
  );
}


// ══ Podstrony ═══════════════════════════════════════════════════════════════════════════════════════════════════
// Routing bez biblioteki: adres w pasku (History API) + kontekst z bieżącą lokalizacją i funkcją navigate (w Main21).
// Strona przewija się w kontenerze App.jsx, nie w window — przewinięcie na górę, do kotwicy i przywrócenie pozycji
// przy "Wstecz" robi Main21 po wyrenderowaniu nowej strony. Nowe sekcje dostają reveal-on-scroll z App.jsx.

// Adres strony: lokalnie "/", u klienta podfolder prototypu (import.meta.env.BASE_URL). Ścieżki podstron w kodzie
// są zawsze od "/" (np. "/faq"); w pasku adresu i w href dostają z przodu BASE, a przy odczycie BASE jest ucinany.
const BASE = import.meta.env.BASE_URL.replace(/\/$/, "");
const toUrl = (path) => BASE + path;
const fromUrl = (pathname) => (BASE && pathname.startsWith(BASE) ? pathname.slice(BASE.length) || "/" : pathname);
const asset = (path) => import.meta.env.BASE_URL + path.slice(1);

const RouterContext = createContext({ path: "/", search: "", hash: "", navigate: () => {} });

// Link wewnętrzny: prawdziwe <a href>, więc Ctrl/⌘+klik i środkowy przycisk otwierają podstronę w nowej karcie,
// a zwykły klik przechodzi bez przeładowania.
function Link({ to, onClick, ...props }) {
  const { navigate } = useContext(RouterContext);
  return (
    <a
      {...props}
      href={typeof to === "string" && to.startsWith("/") ? toUrl(to) : to}
      onClick={(event) => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
        event.preventDefault();
        navigate(to);
      }}
    />
  );
}

// Znacznik w kółku przed punktem listy: ptaszek (pasuje) albo krzyżyk (nie pasuje), jasny albo na granacie.
// Podstrony są na razie puste — routing, tytuł karty i nawigacja działają, treść będzie budowana od nowa.
// Kurtyna przy wejściu na podstronę (z Eighth; tylko po przejściu w obrębie strony, nie przy pierwszym wczytaniu):
// granat z nazwą strony i jasny błękit (jak koło w hero) odjeżdżają w górę, odsłaniając podstronę. Ozdoba — bez wpływu na fokus i czytniki.
// Animacje c-curtain i c-curtain-label są w index.css; przy ograniczeniu ruchu kurtyny nie ma.
const CURTAIN_NIGHT = "#061b2e";
// Druga warstwa kurtyny: jasny błękit z koła w hero (krawędź jego gradientu).
const CURTAIN_SOFT = "#e0e8f0";

function Curtain({ label }) {
  const { navigated } = useContext(RouterContext);
  const [done, setDone] = useState(() => !navigated || window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  if (done) return null;
  return (
    <div aria-hidden="true" className="pointer-events-none fixed inset-0 z-40">
      <div
        className="c-curtain absolute inset-0"
        style={{ backgroundColor: CURTAIN_SOFT, animationDelay: "0.12s" }}
        onAnimationEnd={(e) => {
          if (e.target === e.currentTarget) setDone(true);
        }}
      />
      <div className="c-curtain absolute inset-0 grid place-items-center" style={{ backgroundColor: CURTAIN_NIGHT }}>
        <span className="c-curtain-label font-urbanist px-6 text-center text-[clamp(2.5rem,9vw,7rem)] leading-none font-bold tracking-tight" style={{ color: CREAM }}>
          {label}
        </span>
      </div>
    </div>
  );
}

// ══ Podstrony Main110 (2026-10-22): rodzina „Szyna” — src/versions/x16c/szyna.jsx ════════════════════════════
// Powtarzalne treści w poziomych rzędach kart przewijanych w bok (strzałki przy nagłówku), pod hero zawsze szyna wystająca poza ekran; reszta sekcji dwukolumnowa.
// delay: po przejściu w obrębie strony hero rusza dopiero, gdy zjedzie kurtyna. Karty wariantów 1:1 ze strony głównej (Variants).
function FamilyPage({ Page }) {
  const { navigated } = useContext(RouterContext);
  const delay = navigated && !window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0.55 : 0;
  return <Page Link={Link} delay={delay} Variants={VariantsSection} Process={ProcessTrack} />;
}
const OfferTop = () => <FamilyPage Page={Family.OfertaPage} />;
// O mnie (2026-10-26): z „Main – nakładka” bez efektu nakładki (dzula2/OMnieNakladka.jsx).
const AboutTop = () => <FamilyPage Page={OMnie} />;
// MAIN DZULA: FAQ z „Podstrony” (Main125) — pytania w grupach + przyklejona karta „Nie wiesz, czy to dla Ciebie?”.
const FaqTop = () => <FamilyPage Page={FaqKarta} />;
const ContactTop = () => <FamilyPage Page={Family.KontaktPage} />;
const TermsTop = () => <LegalPage title="Regulamin" docs={REGULAMIN} />;
const PrivacyTop = () => <LegalPage title="Polityka prywatności" docs={POLITYKA} />;

// Podstrona: kurtyna, hero (Top), sekcje pod nim (After) i stopka jak na stronie głównej (2026-10-21).
// placeholder — pusta biała sekcja na treść, która dopiero powstanie (Kontakt).
function EmptyPage({ title, Top, After, placeholder = false }) {
  return (
    <>
    <Curtain label={title} />
    {Top ? <Top /> : null}
    <div className="font-urbanist text-ink">
      {After ? <After /> : null}
      {placeholder && <section id="formularz" aria-label="Treść w przygotowaniu" className="min-h-[200dvh] scroll-mt-[calc(var(--nav-h,89px)+24px)]" style={{ backgroundColor: "#ffffff" }} />}
      <div className="contents" style={{ "--color-navy": "#061b2e" }}>
        <SubFooter mainType link={Link} />
      </div>
    </div>
    </>
  );
}

const pageOf = (title, Top, After, placeholder) => ({ title, Component: () => <EmptyPage title={title} Top={Top} After={After} placeholder={placeholder} /> });

// Ścieżka → tytuł (karta przeglądarki) i komponent podstrony. Nieznana ścieżka = strona główna.
// Main - feedback (2026-10-21, mail klienta): Oferta / O mnie / FAQ / Kontakt.
const PAGES = {
  "/oferta": pageOf("Oferta", OfferTop),
  "/o-mnie": pageOf("O mnie", AboutTop),
  "/faq": pageOf("FAQ", FaqTop),
  "/kontakt": pageOf("Kontakt", ContactTop),
  "/regulamin": pageOf("Regulamin", TermsTop),
  "/polityka-prywatnosci": pageOf("Polityka prywatności", PrivacyTop),
};
// Dawne adresy podstron (linki sprzed 2026-10-21) prowadzą na nowe.
const PAGE_ALIASES = { "/wspolpraca": "/oferta", "/media": "/o-mnie", "/omnie": "/o-mnie", "/kontakt-2": "/kontakt", "/privacypolicy": "/polityka-prywatnosci" };
const SITE_NAME = "Sebastian Dzuła, dietetyk kliniczny";
const HOME_TITLE = "Sebastian Dzuła | dietetyk kliniczny online";

const normalizePath = (pathname) => {
  const raw = fromUrl(pathname).replace(/\/+$/, "") || "/";
  const path = PAGE_ALIASES[raw] ?? raw;
  return PAGES[path] ? path : "/";
};
const readLocation = () => ({ path: normalizePath(window.location.pathname), search: window.location.search, hash: window.location.hash });

// Element do przewinięcia dla kotwicy z adresu (#formularz, #online…).
const anchorTarget = (hash) => (hash && hash.length > 1 ? document.getElementById(decodeURIComponent(hash.slice(1))) : null);
// Fokus po przejściu: nagłówek-kotwica w celu, pierwszy przycisk w nim (pytanie w FAQ) albo tytuł nowej strony.
const focusAfterNavigation = (target) => {
  const el = target ? (target.querySelector("[data-anchor-focus]") ?? target.querySelector("button, a[href]")) : document.querySelector("main h1");
  el?.focus({ preventScroll: true });
};

const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
// Zawsze dwie linijki (jak w Test 1): łamanie po słowie najbliższym połowie długości tekstu.
const twoLines = (text) => {
  const words = text.split(" ");
  let best = 1;
  words.forEach((_, k) => {
    if (k && Math.abs(words.slice(0, k).join(" ").length - text.length / 2) < Math.abs(words.slice(0, best).join(" ").length - text.length / 2)) best = k;
  });
  return (
    <>
      <span className="block whitespace-nowrap">{nbsp(words.slice(0, best).join(" "))}</span>
      <span className="block whitespace-nowrap">{nbsp(words.slice(best).join(" "))}</span>
    </>
  );
};
// Każde pole zaczyna się wielką literą (2026-10-14).
const OUTCOMES = content.pillars.introBold.replace(/\.$/, "").split(/, (?:a )?/).slice(1).map((t) => t.charAt(0).toUpperCase() + t.slice(1));
// Komentarz (2026-11-02): pomarańcz, granat, ciemny granat — bez białego pola z obrysem.
const OUT_FIELDS = [
  { bg: HERO_CTA, ink: "#ffffff" },
  { bg: ACCENT, ink: CREAM },
  { bg: INK, ink: CREAM },
];
// Ikony liniowe: ptaszek (warto zmienić), lupa (dalsza diagnostyka), przekreślony zygzak (nie komplikować).
const OUT_ICONS = [
  ["M9 21 L 17 29 L 35 11"],
  ["M28 18 A 10 10 0 1 1 8 18 A 10 10 0 1 1 28 18", "M25.5 25.5 L 36 36"],
  ["M6 22 H 13 L 17 13 L 23 31 L 27 22 H 34", "M8 34 L 34 8"],
];

// Sekcja bez własnego tła (pod spodem i tak jest kolor rozlania strony): nachodząc na przypięte hero nie zasłania
// zapowiedzi „…abyśmy mogli ustalić:”, więc napis nie gaśnie na chwilę przed przejęciem.

// Kopia: pola stoją spokojnie — bez chwiania przy wejściu i bez efektów po najechaniu.
function OutcomesSection() {
  // Treść wchodzi po doscrollowaniu (jak arkusz wyżej: fade + wjazd + lekkie powiększenie), tło stoi (2026-10-13).
  const ref = useRef(null);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || reduced) return undefined;
    const root = el.closest(".overflow-auto");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setInView(true), {
      root,
      rootMargin: "0px 0px -30% 0px", // start dopiero, gdy sekcja minie dolne 30% ekranu (2026-10-13)
      threshold: 0,
    });
    // Animacja od nowa przy każdym zjeździe z hero: gdy sekcja cała zniknie pod dolną krawędzią (powrót w górę), stan się zeruje.
    const reset = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) setInView(false);
    }, { root, threshold: 0 });
    io.observe(el);
    reset.observe(el);
    return () => {
      io.disconnect();
      reset.disconnect();
    };
  }, [reduced]);
  return (
    <section ref={ref} data-no-reveal aria-labelledby="wnioski" className="relative z-[25] px-6 pt-0 pb-16 md:max-lg:px-10 lg:px-[var(--gx)] lg:pt-12 lg:pb-48" style={{ backgroundColor: "#ffffff" }}>
      {/* Wejście: cały blok łagodnie pojawia się i lekko unosi (subtelnie, 2026-10-13). */}
      <div
        className="w-full"
        style={reduced ? undefined : { opacity: inView ? 1 : 0, transform: inView ? "none" : "translateY(32px)", transition: "opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1.2s cubic-bezier(0.22,1,0.36,1)" }}
      >
        {/* Skromnie, jak podtytuł do „Wspólnie przeanalizujemy…” — Urbanist, mniejszy (jedna rodzina na stronie, 2026-10-14) */}
        <h2
          id="wnioski"
          className="font-urbanist text-[28px] leading-[1.3] font-bold tracking-[-0.02em] sm:text-[32px] lg:text-[36px]"
          style={{ color: INK }}
        >
          …abyśmy mogli ustalić:
        </h2>
        {/* Odstęp: co najmniej 56px, a tyle więcej, żeby przy przypiętym notesie (nagłówek-zapowiedź na 84dvh + 48px,
            ok. 45px wysokości) pola stały tuż pod krawędzią ekranu — wjeżdżają zwykłym przewijaniem, bez znikania i skoków. */}
        <ul className="mt-8 grid gap-4 md:grid-cols-3 lg:mt-[max(56px,calc(13dvh-83px))]">
          {OUTCOMES.map((text, i) => (
            <li
              key={text}
              className="relative isolate flex min-h-[200px] flex-col justify-between p-8 sm:p-8 md:max-lg:min-h-[232px] md:max-lg:p-6 lg:min-h-[300px]"
            >
              <span
                className="absolute inset-0 -z-10 rounded-[32px]"
                style={{ backgroundColor: OUT_FIELDS[i].bg }}
                aria-hidden="true"
              />
              <svg viewBox="0 0 42 42" className="h-10 w-10" fill="none" stroke={OUT_FIELDS[i].ink} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                {OUT_ICONS[i].map((d) => (
                  <path
                    key={d}
                    d={d}
                    pathLength="1"
                  />
                ))}
              </svg>
              {/* Od lg rozmiar rośnie z szerokością okna (2026-10-20): linie są nierozdzielne (twoLines), więc stałe 1,9rem przy ok. 1200 px wychodziło poza pole. */}
              <span
                className="font-urbanist mt-8 text-[24px] leading-[1.3] font-bold tracking-tight md:max-lg:text-[20px] lg:text-[clamp(1.25rem,2.15vw,2rem)]"
                style={{ color: OUT_FIELDS[i].ink }}
              >
                {twoLines(text)}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}


// ══ Sekcja 3 (z Test 1 / Main37): „Jak pomagam?” — cztery filary jako droga, podzielona na dwie kolumny ═══════════════════════
// Desktop: po lewej przyklejony tekst aktywnego etapu (numer, tytuł, jedno zdanie, kreski postępu), po prawej
// meandrująca droga (SVG) rysowana w tempie przewijania (koniec = środek ekranu); węzły z ikonami zapalają się,
// gdy droga do nich dojdzie, i przełączają tekst po lewej; na końcu węzeł-meta. Telefon: jedna kolumna z kartami.
const { PillarsRoad, RoadTrackOverlay } = (() => {
const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
const TIP_AT = 0.5; // koniec drogi podąża za środkiem ekranu
const PILLARS = content.pillars;
// Jedno zdanie na etap (skrót sensu pillars.items[].kicker + text z briefu).
const ROAD_TEXT = [
  "Zanim zmienimy dietę, sprawdzam wyniki badań, objawy, leki, sen i codzienne nawyki.",
  "Zaczynamy od kilku zmian, które najbardziej przybliżą Cię do celu.",
  "Na bieżąco dopasowujemy plan do reakcji organizmu i Twojej codzienności.",
  // Komentarz (2026-11-16, komentarz Sebastiana): zamiast „Krok po kroku, od analizy do samodzielności.” jego zdanie —
  // współpracę często się przedłuża, więc bez zero-jedynkowego „dalej beze mnie”.
  "W zależności od Twoich potrzeb możesz kontynuować pracę samodzielnie lub przedłużyć współpracę, aby dalej korzystać z mojego wsparcia.",
];
// Podpisy węzłów na drodze (desktop) — bezpośrednio do czytelnika, bez powtarzania tytułów z lewej kolumny (2026-10-14).
// Komentarz (2026-11-16, komentarze Sebastiana): etap 3 „…do Twojego życia” zamiast „po drodze”, etap 4 „Podsumowanie
// i kolejne kroki” zamiast „Ruszysz dalej beze mnie”.
const NODE_LABELS = ["Przyjrzyjmy się Tobie", "Zacznijmy od najważniejszego", "Dopasujemy plan do Twojego życia", "Podsumowanie i kolejne kroki"];
// Komentarz (2026-11-02): ramy czasowe etapów — cała droga mieści się w 3 miesiącach.
const NODE_TIMES = ["Tydzień 1-2", "Tydzień 3-4", "Miesiąc 2-3", "Koniec 3. miesiąca"];
// Piktogramy etapów: lupa (analiza), suwaki (kilka priorytetów), strzałki w kółku (plan się zmienia), flaga (cel).
const ICONS = [
  ["M15.5 10.5 A5 5 0 1 1 5.5 10.5 A5 5 0 1 1 15.5 10.5", "M14.2 14.2 L19.5 19.5"],
  ["M4.5 7.5 H19.5", "M4.5 12 H19.5", "M4.5 16.5 H19.5", "M9 5.5 V9.5", "M15 10 V14", "M11 14.5 V18.5"],
  ["M16.5 4 L19.5 7 L16.5 10", "M19.5 7 H9 A5 5 0 0 0 4 12", "M7.5 20 L4.5 17 L7.5 14", "M4.5 17 H15 A5 5 0 0 0 20 12"],
  ["M6 20.5 V4.5", "M6 5 H17.5 L15 8.5 L17.5 12 H6"],
];
// Droga (desktop): węzły naprzemiennie bliżej lewej / prawej krawędzi kolumny (ułamek szerokości), między nimi łuki.
const NODE_X = [0.36, 0.77, 0.36, 0.77];
// Komentarz (2026-11-02): węzły wypełnione pomarańczem (zapalony: pełny kolor, biała ikona; przed zapaleniem jasny
// pomarańcz z pomarańczową ikoną), bez białego pierścienia wokół.
const NODE_IDLE = "#fbe4da";
const STEP_VH = 0.62; // odstęp węzłów w wysokościach ekranu

function Icon({ paths, className }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {paths.map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

function useDesktop() {
  const [m, setM] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return m;
}

// Tekst po lewej (przyklejony): nagłówek, tytuł i zdanie aktywnego etapu (podmiana z przesunięciem), licznik kresek.
// „Jak pomagam?” jako mała plakietka nad tekstem; od początku widać pierwszy etap („Najpierw analiza”), kolejne
// podmieniają się z miękkim wejściem, gdy droga zapali ich węzeł.
// ghost: zajmuje miejsce w siatce drogi, ale jest niewidoczny (widać go w nakładce RoadTrackOverlay);
// overlay: wersja w nakładce — bez id, dla czytników ekranu ukryta (czytają ghost).
function RoadText({ active, ghost = false, overlay = false }) {
  const i = Math.max(0, active);
  const s = PILLARS.items[i];
  return (
    <div className="lg:sticky lg:top-[calc(42dvh-200px)] lg:self-start" style={ghost ? { opacity: 0 } : undefined} aria-hidden={overlay ? "true" : undefined}>
      {/* Plakietka jak chipy w hero („Współpraca online” itd.) */}
      <h2 id={overlay ? undefined : "road-heading"} className="font-urbanist inline-flex rounded-full border border-[#e0e8f0] bg-white/80 px-4 py-2 text-[16px] font-medium whitespace-nowrap text-[#0d2236]">
        Jak pomagam?
      </h2>
      <div className="relative mt-6 min-h-[220px]" aria-live="polite">
        <div key={i} className="road-step-in">
          <h3 className="font-urbanist text-[32px] leading-[1.2] font-bold tracking-tight text-balance xl:text-[40px]" style={{ color: INK }}>
            {nbsp(s.title)}
          </h3>
          <p className="font-urbanist mt-6 max-w-[36ch] text-[20px] leading-relaxed text-pretty xl:text-[20px]" style={{ color: MUTED }}>
            {nbsp(ROAD_TEXT[i])}
          </p>
        </div>
      </div>
    </div>
  );
}

function RoadDesktop({ onActive }) {
  const wrapRef = useRef(null);
  const [box, setBox] = useState({ w: 600, vh: 800 });
  const [tip, setTip] = useState(-1e9);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const n = PILLARS.items.length;

  useLayoutEffect(() => {
    const wrap = wrapRef.current;
    if (!wrap) return undefined;
    const scrollEl = wrap.closest(".overflow-auto");
    const measure = () => setBox({ w: wrap.offsetWidth, vh: scrollEl?.clientHeight ?? window.innerHeight });
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(wrap);
    return () => ro.disconnect();
  }, []);

  useEffect(() => {
    const wrap = wrapRef.current;
    const scrollEl = wrap?.closest(".overflow-auto");
    if (!wrap || !scrollEl) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const raw = scrollEl.getBoundingClientRect().top + scrollEl.clientHeight * TIP_AT - wrap.getBoundingClientRect().top;
      setTip(reduced ? 1e9 : Math.max(-scrollEl.clientHeight, Math.min(wrap.offsetHeight, raw)));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);

  // Geometria drogi w pikselach kolumny: węzły co STEP_VH ekranu, pół kroku zapasu nad pierwszym i pod metą.
  const step = Math.round(box.vh * STEP_VH);
  const top = Math.round(box.vh * 0.2); // droga zaczyna się blisko góry sekcji // dłuższa chwila z „Jak pomagam?”, zanim droga dojdzie do pierwszego węzła
  // Podpis obok węzła zajmuje 60 px odstępu + do 230 px tekstu: na węższych ekranach węzeł po prawej przesuwa się w lewo,
  // a po lewej w prawo, tak żeby podpis zawsze mieścił się w kolumnie (2026-10-14 — wcześniej ucinał się przy prawej krawędzi).
  const LABEL_SPACE = 60 + 232 + 12;
  const nodeX = (i) => {
    const x = box.w * NODE_X[i];
    return Math.round(NODE_X[i] > 0.5 ? Math.max(box.w * 0.5, Math.min(x, box.w - LABEL_SPACE)) : Math.min(box.w * 0.5, Math.max(x, LABEL_SPACE)));
  };
  const nodes = PILLARS.items.map((_, i) => ({ x: nodeX(i), y: top + i * step }));
  const end = { x: Math.round(box.w * 0.5), y: top + (n - 1) * step + Math.round(step * 0.55) };
  const pts = [...nodes, end];
  const height = end.y + Math.round(box.vh * 0.4);
  const d = pts.reduce((acc, p, i) => {
    if (!i) return `M${p.x} ${p.y}`;
    const q = pts[i - 1];
    const my = (q.y + p.y) / 2;
    return `${acc} C${q.x} ${my}, ${p.x} ${my}, ${p.x} ${p.y}`;
  }, "");
  // Wypełnienie linii ≈ postęp w pionie (łuki są łagodne, więc długość rośnie prawie liniowo z wysokością).
  const fill = Math.min(1, Math.max(0, (tip - nodes[0].y) / (end.y - nodes[0].y)));
  const lit = nodes.map((p) => tip >= p.y);
  // -1 = droga nie doszła jeszcze do pierwszego węzła (po lewej wtedy tytuł sekcji „Jak pomagam?”).
  // Tekst po lewej przełącza się razem z zapaleniem węzła (gdy dojdzie do niego droga, środek ekranu) — wcześniej niż na równi z tytułem.
  const active = lit.lastIndexOf(true);
  useEffect(() => {
    onActive?.(active);
  }, [active, onActive]);

  return (
    <div className="grid grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[3vw]">
      <RoadText active={active} ghost={!!onActive} />
      <div ref={wrapRef} className="relative" style={{ height }}>
        <svg className="pointer-events-none absolute inset-0 h-full w-full overflow-visible" viewBox={`0 0 ${box.w} ${height}`} fill="none" aria-hidden="true">
          <path d={d} stroke="rgba(2,48,85,0.12)" strokeWidth="2" strokeLinecap="round" />
          <path d={d} stroke={ACCENT} strokeWidth="2.5" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - fill} />
        </svg>
        <ol role="list">
          {PILLARS.items.map((s, i) => {
            const p = nodes[i];
            const on = lit[i];
            const right = NODE_X[i] > 0.5;
            return (
              <li key={s.title} className="absolute" style={{ left: p.x, top: p.y }}>
                {/* Węzeł: ikona w kółku, zapala się, gdy droga do niego dojdzie */}
                <span
                  className="absolute grid h-[76px] w-[76px] place-items-center rounded-full transition-[background-color,color,transform,box-shadow] duration-500"
                  style={{
                    backgroundColor: on ? HERO_CTA : NODE_IDLE,
                    color: on ? "#ffffff" : HERO_CTA,
                    boxShadow: on ? "0 18px 34px -16px rgba(229,104,59,0.65)" : "none",
                    transform: `translate(-50%, -50%) scale(${on ? 1.08 : 1})`,
                  }}
                  aria-hidden="true"
                >
                  <Icon paths={ICONS[i]} className="h-8 w-8" />
                </span>
                {/* Podpis obok węzła — po zewnętrznej stronie (droga odchodzi do środka, więc go nie przecina) */}
                <p
                  className={`font-urbanist absolute top-0 w-[212px] -translate-y-1/2 text-[16px] leading-[1.2] font-bold tracking-tight text-balance transition-[color,opacity] duration-500 xl:w-[232px] xl:text-[20px] ${right ? "left-[60px]" : "right-[60px] text-right"}`}
                  style={{ color: on ? INK : "rgba(13,34,54,0.35)" }}
                >
                  <span className="mb-2 block text-[12px] font-semibold tracking-[0.08em] uppercase transition-colors duration-500 xl:text-[16px]" style={{ color: on ? HERO_CTA : "rgba(13,34,54,0.35)" }}>
                    {NODE_TIMES[i]}
                  </span>
                  {nbsp(NODE_LABELS[i])}
                </p>
              </li>
            );
          })}
        </ol>
        {/* Feedback klienta (2026-10-21): bez kropki-mety na końcu drogi — sama linia (samodzielna droga dalej). */}
      </div>
    </div>
  );
}

// Telefon / tablet: jedna kolumna — nagłówek i karty etapów z ikoną, pionowa linia po lewej.
// Telefon (2026-10-19): oś jak na komputerze — granatowa linia rośnie w tempie przewijania (koniec ok. 60% wysokości
// ekranu), węzeł zapala się, gdy linia do niego dojdzie, a tekst etapu przechodzi z przygaszonego w pełny kolor.
// Przy ograniczeniu ruchu wszystko od razu zapalone.
const MOBILE_TIP = 0.6;

function RoadMobile() {
  const listRef = useRef(null);
  const lineRef = useRef(null);
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Number of lit nodes; React re-renders only when it changes, the line itself is updated directly.
  const [lit, setLit] = useState(reduced ? Infinity : 0);
  useEffect(() => {
    const list = listRef.current;
    const line = lineRef.current;
    if (!list || !line || reduced) return undefined;
    const scrollEl = list.closest(".overflow-auto") ?? window;
    let frame = 0;
    let height = 1;
    let nodes = [];
    // Node centres (the icon is 44 px at the top of each item), measured only when the layout changes.
    const measure = () => {
      height = list.offsetHeight || 1;
      nodes = [...list.children].filter((el) => el.tagName === "LI").map((li) => li.offsetTop + 22);
    };
    const update = () => {
      frame = 0;
      const viewTop = scrollEl === window ? 0 : scrollEl.getBoundingClientRect().top;
      const vh = scrollEl === window ? window.innerHeight : scrollEl.clientHeight;
      const fill = Math.max(0, Math.min(height, viewTop + vh * MOBILE_TIP - list.getBoundingClientRect().top));
      line.style.transform = `scaleY(${fill / height})`;
      setLit(nodes.filter((y) => fill >= y).length);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    const observer = new ResizeObserver(() => {
      measure();
      onScroll();
    });
    observer.observe(list);
    measure();
    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      observer.disconnect();
      scrollEl.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reduced]);
  return (
    <div>
      <h2 id="road-heading" className="font-urbanist text-[clamp(1.5rem,6vw,2rem)] leading-[1.3] font-bold tracking-tight sm:text-[40px]" style={{ color: INK }}>
        Jak pomagam?
      </h2>
      <ol ref={listRef} role="list" className="relative mt-12 ml-[24px] flex flex-col gap-16 pl-8 md:gap-28">
        {/* Tor osi i jej wypełnienie (rośnie z przewijaniem) */}
        <span className="absolute top-0 bottom-0 left-0 w-[2px] -translate-x-1/2" style={{ backgroundColor: "rgba(2,48,85,0.15)" }} aria-hidden="true" />
        <span
          ref={lineRef}
          className="absolute top-0 bottom-0 left-0 w-[2px] origin-top -translate-x-1/2 will-change-transform"
          style={{ backgroundColor: ACCENT, transform: reduced ? "none" : "scaleY(0)" }}
          aria-hidden="true"
        />
        {PILLARS.items.map((s, i) => {
          const on = i < lit;
          return (
            <li key={s.title} className="relative">
              <span
                className="absolute top-0 -left-[calc(2rem+22px)] grid h-11 w-11 place-items-center rounded-full transition-[background-color,color,transform,box-shadow] duration-500"
                style={{
                  backgroundColor: on ? HERO_CTA : NODE_IDLE,
                  color: on ? "#ffffff" : HERO_CTA,
                  boxShadow: on ? "0 10px 22px -10px rgba(229,104,59,0.65)" : "none",
                  transform: `scale(${on ? 1.06 : 1})`,
                }}
                aria-hidden="true"
              >
                <Icon paths={ICONS[i]} className="h-5 w-5" />
              </span>
              <div className="transition-opacity duration-500" style={{ opacity: on ? 1 : 0.35 }}>
                {/* Komentarz (2026-11-16): podpis węzła jak na komputerze (ramy czasowe + NODE_LABELS, np. „Podsumowanie
                    i kolejne kroki”) — wcześniej telefon pokazywał tylko ramy czasowe. */}
                <p className="font-urbanist mb-3 text-[12px] font-semibold tracking-[0.08em] uppercase" style={{ color: HERO_CTA }}>
                  {NODE_TIMES[i]}
                  <span className="mt-1 block text-[16px] font-bold tracking-tight normal-case" style={{ color: INK }}>
                    {nbsp(NODE_LABELS[i])}
                  </span>
                </p>
                <h3 className="font-urbanist text-[24px] leading-[1.3] font-bold tracking-tight text-balance" style={{ color: INK }}>
                  {nbsp(s.title)}
                </h3>
                <p className="font-urbanist mt-2 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                  {nbsp(ROAD_TEXT[i])}
                </p>
              </div>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

function PillarsRoad({ onActive }) {
  const desktop = useDesktop();
  return (
    <section
      data-no-reveal
      className="px-6 pt-20 pb-24 md:max-lg:px-10 lg:px-[var(--gx)] lg:pt-20 lg:pb-16"
      aria-labelledby="road-heading"
    >
      <div className="w-full">{desktop ? <RoadDesktop onActive={onActive} /> : <RoadMobile />}</div>
    </section>
  );
}

// Jeden przyklejony tekst drogi nad drogą i taśmą „Jak pracujemy?” razem (bez podmiany kopii — bez przeskoków przy
// szybkim przewijaniu). Siatka i odstępy jak w drodze, więc tekst stoi dokładnie tam, gdzie jego miejsce w drodze.
// The overlay ends where the cards start, so the sticky text is released before the cards reach it.
function RoadTrackOverlay({ active }) {
  const desktop = useDesktop();
  const ref = useRef(null);
  const [cardsGap, setCardsGap] = useState(0);
  useLayoutEffect(() => {
    const el = ref.current;
    const cards = el?.parentElement.querySelector("[data-track]");
    if (!el || !cards) return undefined;
    const measure = () => setCardsGap(Math.max(0, Math.round(el.getBoundingClientRect().bottom - cards.getBoundingClientRect().top)));
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(el.parentElement);
    return () => observer.disconnect();
  }, [desktop]);
  if (!desktop) return null;
  return (
    <div ref={ref} className="pointer-events-none absolute inset-0 z-30 px-6 pt-28 lg:px-[var(--gx)] lg:pt-20" style={{ paddingBottom: cardsGap }} aria-hidden="true">
      <div className="grid h-full w-full grid-cols-[minmax(0,0.9fr)_minmax(0,1.1fr)] gap-[3vw]">
        <RoadText active={active} overlay />
      </div>
    </div>
  );
}

return { PillarsRoad, RoadTrackOverlay };
})();

// ══ Sekcja 4 (z Test 11 / Main24, „Jak pracujemy?”): pozioma taśma kroków, w stylistyce Wersji 1 ══════════════════
// Sekcja przypina się (od lg), a karty kroków przesuwają się w bok w tempie przewijania; łączy je falista linia
// w granacie, cyfry mijanych kroków wypełniają się granatem. Na końcu karta w błękicie koła z pierwszym zdaniem
// wstępu i linkiem do Współpracy. Na telefonie i przy ograniczeniu ruchu — zwykła lista.
const { ProcessTrack } = (() => {
const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
const clamp01 = (x) => Math.min(1, Math.max(0, x));
// Falista linia w pikselach: półfale ok. 120px, wychylenie jak dotąd (punkt kontrolny ±10px od osi).
const HALF_WAVE = 120;
const waveX = (x0, x1, y) => {
  const n = Math.max(1, Math.round(Math.abs(x1 - x0) / HALF_WAVE));
  const d = (x1 - x0) / n;
  return Array.from({ length: n }, (_, i) => `Q ${x0 + (i + 0.5) * d} ${y + (i % 2 ? 10 : -10)} ${x0 + (i + 1) * d} ${y}`).join(" ");
};
const waveY = (x, y0, y1) => {
  const n = Math.max(1, Math.round(Math.abs(y1 - y0) / HALF_WAVE));
  const d = (y1 - y0) / n;
  return Array.from({ length: n }, (_, i) => `Q ${x + (i % 2 ? 10 : -10)} ${y0 + (i + 0.5) * d} ${x} ${y0 + (i + 1) * d}`).join(" ");
};
// Linia taśmy wychodzi za prawą krawędź ekranu o tyle (część szerokości ekranu).
const WAVE_OUT = 0.15;
// Powrót linii: pod kartami wraca z prawej strony, skręca łukiem na środku i biegnie w dół.
const RETURN_BELOW = 80; // powrót stoi zawsze tyle pod końcem przypiętej taśmy — widać go po ok. 2 ruchach kółkiem
const RETURN_R = 56; // promień zakrętu
const RETURN_DOWN = 0.95; // długość zejścia w dół (część wysokości ekranu)
const SHOW_RETURN = false; // kopia: bez linii schodzącej spod taśmy
const RETURN_TIP = 0.6; // koniec zejścia podąża za tym miejscem ekranu
const CARD_SHADOW = "0 1px 2px rgba(2,48,85,0.06), 0 18px 40px -24px rgba(2,48,85,0.35)";

function useDesktop() {
  const [m, setM] = useState(() => window.matchMedia("(min-width: 1024px)").matches);
  useEffect(() => {
    const mq = window.matchMedia("(min-width: 1024px)");
    const on = () => setM(mq.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return m;
}

function usePinProgress(enabled) {
  const ref = useRef(null);
  const [p, setP] = useState(0);
  useEffect(() => {
    const el = ref.current;
    const scrollEl = el?.closest(".overflow-auto");
    if (!el || !scrollEl || !enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      // data-pin-auto (Oferta): przypięty ekran ma wysokość treści, nie całego okna — zakres liczony od niego.
      const range = el.offsetHeight - (el.dataset.pinAuto ? el.querySelector(".sticky").offsetHeight : scrollEl.clientHeight);
      const next = range > 0 ? clamp01((scrollEl.getBoundingClientRect().top - el.getBoundingClientRect().top) / range) : 0;
      setP((prev) => (Math.abs(prev - next) < 0.001 ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);
  return [ref, p];
}

// offer (MAIN DZULA poprawki, 2026-10-26): ta sama taśma na podstronie Oferta — widoczny nagłówek „Jak pracujemy?” u góry
// przypiętego ekranu, bez nachodzenia na sekcję wyżej; przycisk na końcu rozwija „Co zawiera współpraca” (onCta) zamiast
// prowadzić na Ofertę.
// homeLook (Oferta, komentarz 2026-10-30): sekcja 1:1 jak na stronie głównej — plakietka „Jak pomagam?”, tytuł „Celem jest
// samodzielność” ze zdaniem (na stronie głównej stoją w drodze nad kartami, tu widoczne w samej sekcji), strzałki po prawej,
// karty przewijane w bok bez przypinania. Przycisk na końcu nadal rozwija „Co zawiera współpraca” (offer + onCta).
// Strzałki kart (2026-11-03): po najechaniu delikatne szare tło i ciemniejsza obwódka; wyłączone bez efektu.
// ctaTo / ctaLabel (2026-11-03): przycisk na ostatniej karcie jako link (Oferta → pytanie „Co zawiera współpraca?” w FAQ).
function ProcessTrack({ offer = false, homeLook = false, onCta, ctaOpen = false, ctaControls, ctaTo, ctaLabel, children }) {
  const [reduced] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const desktop = useDesktop();
  // Komentarz Sebastiana (2026-10-28): na stronie głównej przypinanie przesuwało karty za szybko (od razu etap 3–4) —
  // zamiast tego zwykły pasek kart przewijany w bok z suwakiem pod spodem. Przypięcie zostaje tylko na Ofercie.
  const pinned = offer && !homeLook && desktop && !reduced;
  // Strona główna (wariant A, 2026-10-29): nad kartami tytuł „Jak pracujemy?” z krótkim zdaniem, po prawej licznik „1 / 6”
  // i strzałki; pod kartami cienki pasek postępu przewinięcia (bez uchwytu).
  const home = (!offer || homeLook) && !pinned;
  const [ref, p] = usePinProgress(pinned);
  const trackRef = useRef(null);
  // Suwak pod kartami: postęp przewinięcia paska 0–1000.
  const [slide, setSlide] = useState(0);
  // Po kliknięciu strzałki pasek postępu i licznik od razu pokazują cel; płynne przewijanie przez chwilę ich nie nadpisuje.
  const lockUntil = useRef(0);
  const returnRef = useRef(null);
  const [shift, setShift] = useState(0);
  // Wymiary do rysowania linii: szerokość taśmy i ekranu, wysokość przypiętego ekranu.
  const [dims, setDims] = useState({ track: 0, view: 0, height: 0 });
  useLayoutEffect(() => {
    const track = trackRef.current;
    if (!track || !pinned) return undefined;
    const sticky = track.closest(".sticky");
    // offsetWidth, nie scrollWidth: scrollWidth liczy też falę (absolutne SVG szersze od taśmy o WAVE_OUT ekranu), a fala
    // bierze szerokość z tego pomiaru — przy każdej zmianie okna taśma „rosła” o 15% ekranu i odjeżdżała w prawo (2026-10-19).
    const measure = () => {
      const view = track.parentElement.clientWidth;
      const width = track.offsetWidth;
      setShift(Math.max(0, width - view));
      setDims({ track: width, view, height: sticky.clientHeight });
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(track);
    // Też kontener (szerokość ekranu): na szerokich ekranach karty mają stałą szerokość, więc sama taśma się nie zmienia,
    // a przesunięcie zależy od szerokości widoku — bez tego po zmianie okna taśma odjeżdżała poza ekran (2026-10-14).
    observer.observe(track.parentElement);
    observer.observe(sticky);
    return () => observer.disconnect();
  }, [pinned]);
  const out = Math.round(dims.view * WAVE_OUT);
  const waveW = dims.track + out;
  const cx = Math.round(dims.view / 2);
  const down = Math.round(dims.height * RETURN_DOWN);
  const retStart = dims.view + 24;
  const returnPath = `M ${retStart} 12 ${waveX(retStart, cx + RETURN_R, 12)} A ${RETURN_R} ${RETURN_R} 0 0 0 ${cx} ${12 + RETURN_R} ${waveY(cx, 12 + RETURN_R, 12 + RETURN_R + down)}`;
  // Powrót rysuje się od chwili odpięcia taśmy: najpierw poziomy odcinek, potem zejście, którego koniec podąża za ekranem.
  const lenH = retStart - cx - RETURN_R;
  const lenV = (Math.PI * RETURN_R) / 2 + down;
  const [drawn, setDrawn] = useState(0); // narysowana długość powrotu w px
  const q = lenH + lenV > 0 ? clamp01(drawn / (lenH + lenV)) : 0;
  // Pas @dzula.dietetyk niżej świeci, gdy linia powrotu jest narysowana w całości (i gaśnie, gdy zaczyna się cofać).
  const fullyDrawn = q >= 0.995;
  useEffect(() => {
    window.dispatchEvent(new CustomEvent("w1-return-line", { detail: fullyDrawn }));
  }, [fullyDrawn]);
  useEffect(() => {
    const el = returnRef.current;
    const scrollEl = el?.closest(".overflow-auto");
    if (!el || !scrollEl || !pinned || !dims.view) return undefined;
    let frame = 0;
    let shown = -1; // wygładzona długość (jak przesuw taśmy wyżej): poziomy odcinek „dojeżdża” miękko, z wyhamowaniem
    const update = () => {
      frame = 0;
      const vh = scrollEl.clientHeight;
      const top = el.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top;
      const start = vh * 0.92; // rysowanie rusza, gdy powrót wjedzie na ekran
      // Poziomy odcinek rysuje się ok. 2× szybciej (krótszy odcinek przewijania), zejście rusza zaraz po nim.
      const turn = start - (start - Math.min(start - vh * 0.25, vh * RETURN_TIP)) / 1.95;
      const target = top >= start ? 0 : top > turn ? (lenH * (start - top)) / (start - turn) : lenH + Math.min(lenV, turn - top);
      // W poziomie miękko (lerp co klatkę), w zejściu prawie od razu — koniec zejścia trzyma się ekranu.
      const k = target <= lenH && (shown < 0 || shown <= lenH) ? 0.12 : 0.45;
      shown = shown < 0 ? target : shown + (target - shown) * k;
      if (Math.abs(target - shown) < 0.5) shown = target;
      else frame = requestAnimationFrame(update);
      const next = shown;
      setDrawn((prev) => (Math.abs(prev - next) < 0.5 ? prev : next));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [pinned, dims, lenH, lenV]);
  const steps = content.process.steps;
  // Telefon (2026-10-19): która karta paska jest widoczna — do kropek pod kartami (karty + karta końcowa).
  const [cardIndex, setCardIndex] = useState(0);
  const onTrackScroll = (e) => {
    const el = e.currentTarget;
    const first = el.querySelector("li");
    if (!first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    // Na końcu paska ostatnia karta nie dojedzie do lewej krawędzi — wtedy aktywna jest ostatnia.
    const atEnd = el.scrollLeft >= el.scrollWidth - el.clientWidth - 4;
    if (Date.now() < lockUntil.current) return;
    setCardIndex(atEnd ? steps.length : Math.round(el.scrollLeft / step));
    const max = el.scrollWidth - el.clientWidth;
    setSlide(max > 0 ? Math.round((el.scrollLeft / max) * 1000) : 0);
  };
  const onSlide = (e) => {
    const el = trackRef.current;
    if (!el) return;
    const v = Number(e.target.value);
    setSlide(v);
    el.scrollLeft = ((el.scrollWidth - el.clientWidth) * v) / 1000;
  };
  // Tablet (2026-10-19): strzałki — przewinięcie o jedną kartę.
  const scrollCards = (dir) => {
    const el = trackRef.current;
    const first = el?.querySelector("li");
    if (!first) return;
    const step = first.getBoundingClientRect().width + parseFloat(getComputedStyle(el).columnGap || "0");
    const max = el.scrollWidth - el.clientWidth;
    // Krok zawsze o jedną kartę (2026-10-29): przy końcu paska przewinięcie dobija do maksimum, a licznik idzie dalej
    // o 1 — wcześniej z 4 skakało od razu na 6.
    // Komentarz (2026-11-16): krok może dojść do karty końcowej (indeks steps.length) — na węższych ekranach (np. 646 px)
    // karta 6 nie odsłaniała jej w całości i była ucięta, a strzałka „dalej” już nie działała. Strzałka gaśnie dopiero
    // na końcu paska (slide = 1000).
    const next = Math.max(0, Math.min(steps.length, cardIndex + dir));
    const left = Math.min(max, Math.max(0, next * step));
    lockUntil.current = Date.now() + 700;
    setCardIndex(next);
    setSlide(max > 0 ? Math.round((left / max) * 1000) : 0);
    el.scrollTo({ left, behavior: reduced ? "auto" : "smooth" });
  };
  const P = pinned ? p : 1;
  const active = Math.min(steps.length - 1, Math.round(P * (steps.length - 1)));
  const [lead] = content.process.intro.split(". ");
  return (
    <section data-no-reveal data-pin-auto={offer || undefined} ref={ref} style={pinned && offer ? { height: `calc(${dims.height}px + 64vh)` } : undefined} className={`relative ${pinned ? (offer ? "lg:-mt-[calc(var(--nav-h,89px)+40px)]" : "h-[164vh] lg:-mt-[calc(42dvh+156px)]") : homeLook ? "pt-24 lg:pt-32 xl:pt-40" : offer ? "pt-20" : ""}`} aria-labelledby="w-proces">
      {/* Nachodzi na koniec drogi (przezroczysta góra) dokładnie o tyle, że przypięcie taśmy zaczyna się w chwili, gdy
          przyklejony tekst drogi (42dvh − 200px, plakietka + tekst ok. 274px, + pb-16 sekcji) miałby odjechać. */}
      {/* Przypięte: karty zaczynają się tuż pod miejscem, gdzie stoi tekst drogi po lewej. */}
      <div className={pinned ? `sticky top-0 flex flex-col overflow-hidden ${offer ? "justify-start pt-[calc(var(--nav-h,89px)+40px)] pb-16" : "h-[100dvh] justify-start pt-[calc(42dvh+150px)]"}` : "pt-4 pb-8"}>
        {home ? (
          // Strzałki po prawej, na wysokości tytułu drogi „Celem jest samodzielność” (2026-10-29), bez licznika etapów. Od lg rząd
          // podniesiony o zmierzoną różnicę do tytułu (ok. 10dvh + 50px).
          <div className={`mb-8 flex flex-wrap gap-x-8 gap-y-6 px-6 md:max-lg:px-10 lg:mb-10 lg:px-[var(--gx)] ${homeLook ? "items-start justify-between" : "items-center justify-end lg:-translate-y-[calc(10dvh+50px)]"}`}>
            {homeLook && (
              // Oferta: nagłówek z drogi strony głównej (RoadText, ostatni etap) — te same klasy.
              <div>
                <p className="font-urbanist inline-flex rounded-full border border-[#e0e8f0] bg-white/80 px-4 py-2 text-[16px] font-medium whitespace-nowrap text-[#0d2236]">Jak pomagam?</p>
                {/* 2026-10-30: nagłówek sekcji w skali h2 strony głównej (jak pozostałe sekcje Oferty). */}
                <h2 id="w-proces" className="font-urbanist mt-6 text-[36px] leading-[1.2] font-bold tracking-[-0.03em] text-balance sm:text-[48px] lg:text-[56px] xl:text-[60px] 2xl:text-[68px]" style={{ color: INK }}>
                  {nbsp(content.pillars.items[3].title)}
                </h2>
                <p className="font-urbanist mt-6 max-w-[36ch] text-[20px] leading-relaxed text-pretty xl:text-[20px]" style={{ color: MUTED }}>
                  {nbsp("Krok po kroku, od analizy do samodzielności.")}
                </p>
              </div>
            )}
            {/* Tytuł paska tylko dla czytników ekranu — widocznym tytułem jest „Celem jest samodzielność” z drogi nad kartami. */}
            <div className={homeLook ? "hidden" : "sr-only"}>
            <h2 id={homeLook ? undefined : "w-proces"}className="font-urbanist text-[32px] leading-[1.2] font-bold tracking-[-0.03em] sm:text-[40px] lg:text-[40px]" style={{ color: INK }}>
              {content.process.title}
            </h2>
            <p className="font-urbanist mt-4 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
              {nbsp("Współpraca jest procesem: krok po kroku, od analizy do samodzielności.")}
            </p>
            </div>
            <div className="flex items-center gap-2">
              <button type="button" onClick={() => scrollCards(-1)} disabled={cardIndex <= 0} aria-label="Poprzedni etap" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5dde6] bg-white text-[#0d2236] transition-colors duration-200 enabled:hover:border-[#9fb0c2] enabled:hover:bg-[#0d2236]/[0.05] disabled:cursor-default disabled:opacity-35">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
              </button>
              <button type="button" onClick={() => scrollCards(1)} disabled={slide >= 995} aria-label="Następny etap" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5dde6] bg-white text-[#0d2236] transition-colors duration-200 enabled:hover:border-[#9fb0c2] enabled:hover:bg-[#0d2236]/[0.05] disabled:cursor-default disabled:opacity-35">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
              </button>
            </div>
          </div>
        ) : (
          // Oferta: nagłówek widoczny; strona główna — kolumna powyżej.
          <h2 id="w-proces" className={offer ? "font-urbanist mb-10 px-6 text-[36px] leading-[1.2] font-bold tracking-[-0.03em] md:max-lg:px-10 lg:mb-14 lg:px-[var(--gx)] sm:text-[48px] lg:text-[56px] xl:text-[60px]" : "sr-only"} style={offer ? { color: INK } : undefined}>
            {content.process.title}
          </h2>
        )}
        <div className="relative">
          <ol
            ref={trackRef}
            data-track
            onScroll={pinned ? undefined : onTrackScroll}
            // Telefon (2026-10-19): karty w poziomym pasku przewijanym palcem (snap) zamiast długiej kolumny.
            className={`relative flex gap-6 px-6 md:max-lg:px-10 lg:gap-8 lg:px-[var(--gx)] ${pinned ? "w-max" : `-my-6 snap-x snap-mandatory scroll-px-6 md:max-lg:scroll-px-10 lg:scroll-px-[var(--gx)] overflow-x-auto pt-6 pb-12 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden`}`}
            // Przejście na transformie wygładza skoki kółka — taśma dojeżdża miękko za przewijaniem.
            style={pinned ? { transform: `translate3d(${-P * shift}px, 0, 0)`, transition: "transform 0.7s cubic-bezier(0.22, 1, 0.36, 1)" } : undefined}
          >
            {pinned && (
              // Szersza niż taśma o WAVE_OUT ekranu: na końcu przesuwu linia wychodzi za prawą krawędź.
              // Na Ofercie linia zaczyna się dopiero od pierwszej karty (lewa krawędź treści), nie od krawędzi ekranu.
              <svg className={`pointer-events-none absolute top-[72px] h-6 overflow-visible ${offer ? "left-[var(--gx)]" : "left-0"}`} style={{ width: waveW }} viewBox={`0 0 ${waveW || 1} 24`} aria-hidden="true">
                <path d={`M0 12 ${waveX(0, waveW, 12)}`} fill="none" stroke="rgba(2,48,85,0.14)" strokeWidth="2" strokeLinecap="round" />
                <path d={`M0 12 ${waveX(0, waveW, 12)}`} fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - P} style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
              </svg>
            )}
            {steps.map((step, i) => {
              // Strona główna (2026-10-29): cyfry wypełniają się kolorem w miarę przewijania kart (jak dawniej przy przypięciu).
              const lit = home ? i <= cardIndex : !pinned || i <= active;
              return (
                <li key={step.title} className="relative z-10 flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col rounded-[28px] lg:max-w-none bg-white p-8 lg:w-[min(30vw,440px)] lg:p-10" style={{ boxShadow: CARD_SHADOW }}>
                  <span
                    className="font-urbanist text-[60px] leading-[0.8] font-bold tracking-tight lg:text-[100px]"
                    style={{ color: lit ? ACCENT : "transparent", WebkitTextStroke: `1.5px ${lit ? ACCENT : "rgba(13,34,54,0.3)"}`, transition: "color 0.4s ease" }}
                    aria-hidden="true"
                  >
                    {i + 1}
                  </span>
                  <h3 className="font-urbanist mt-6 text-[24px] leading-[1.3] font-bold tracking-tight lg:mt-8 lg:text-[32px]" style={{ color: INK }}>
                    {step.title}
                  </h3>
                  <p className="font-urbanist mt-4 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                    {nbsp(step.text)}
                  </p>
                </li>
              );
            })}
            {/* Komentarz (2026-11-02): karta-puenta na subtelnym szarym (CARD_BG), pomarańczowy przycisk na całą szerokość. */}
            <li className="relative z-10 flex w-[80vw] max-w-[340px] shrink-0 snap-start flex-col justify-between gap-8 rounded-[28px] p-8 lg:w-[min(30vw,440px)] lg:max-w-none lg:p-10" style={{ backgroundColor: CARD_BG }}>
              <p className="font-urbanist text-[28px] leading-[1.2] font-semibold tracking-[-0.02em] text-pretty lg:text-[32px]" style={{ color: INK }}>
                {nbsp(lead)}.
              </p>
              {offer && !ctaTo ? (
                <button type="button" onClick={onCta} aria-expanded={ctaOpen} aria-controls={ctaControls} className="font-urbanist inline-flex h-14 items-center justify-center gap-2 w-full rounded-full px-8 text-[16px] font-semibold whitespace-nowrap transition hover:opacity-90" style={{ backgroundColor: CTA_BG, color: CTA_TEXT }}>
                  {content.process.cta}
                  <svg viewBox="0 0 24 24" className="h-4 w-4 transition-transform duration-300" style={{ transform: ctaOpen ? "rotate(180deg)" : "none" }} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                    <path d="M6 9 12 15 18 9" />
                  </svg>
                </button>
              ) : (
                <Link to={ctaTo ?? "/oferta"} className="font-urbanist inline-flex h-14 items-center justify-center w-full rounded-full px-8 text-[16px] font-semibold whitespace-nowrap transition hover:opacity-90" style={{ backgroundColor: CTA_BG, color: CTA_TEXT }}>
                  {/* Komentarz (2026-11-03, audyt P2): jedna etykieta dla wszystkich przycisków prowadzących na Ofertę. */}
                  {ctaLabel ?? "Szczegóły współpracy"}
                </Link>
              )}
            </li>
          </ol>
          {!pinned && (home ? null : (
          // Strona główna (2026-10-29): bez paska postępu pod kartami — sterowanie tylko strzałkami przy tytule.
          <div className="mt-6 flex items-center justify-between gap-6 px-6 md:max-lg:px-10 lg:mt-8 lg:px-[var(--gx)]">
              {/* Suwak poziomy pod kartami (komentarz Sebastiana, 2026-10-28) — przeciąganie przewija pasek. */}
              <input
                type="range"
                min="0"
                max="1000"
                value={slide}
                onChange={onSlide}
                aria-label="Przewiń etapy współpracy"
                className="process-slider h-2 min-w-0 flex-1 cursor-pointer appearance-none rounded-full"
                style={{ background: `linear-gradient(to right, ${ACCENT} ${slide / 10}%, #e0e8f0 ${slide / 10}%)` }}
              />
              {/* Telefon i tablet: strzałki obok kropek. */}
              <div className="flex gap-4">
                <button type="button" onClick={() => scrollCards(-1)} disabled={cardIndex <= 0} aria-label="Poprzednia karta" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5dde6] bg-white text-[#0d2236] transition-colors duration-200 enabled:hover:border-[#9fb0c2] enabled:hover:bg-[#0d2236]/[0.05] disabled:cursor-default disabled:opacity-35">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M15 18l-6-6 6-6" /></svg>
                </button>
                <button type="button" onClick={() => scrollCards(1)} disabled={cardIndex >= steps.length} aria-label="Następna karta" className="flex h-12 w-12 items-center justify-center rounded-full border border-[#d5dde6] bg-white text-[#0d2236] transition-colors duration-200 enabled:hover:border-[#9fb0c2] enabled:hover:bg-[#0d2236]/[0.05] disabled:cursor-default disabled:opacity-35">
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6" /></svg>
                </button>
              </div>
            </div>
          ))}
        </div>
        {/* Oferta: tekst pod taśmą przypięty razem z nią (inaczej wjeżdżał od dołu w trakcie przesuwania kart). */}
        {children}
      </div>
      {/* Powrót linii zza prawej krawędzi: pod kartami do środka i w dół, na następną sekcję.
          Kopia: wyłączony (SHOW_RETURN) — falista linia jest już w sekcji niżej. */}
      {SHOW_RETURN && pinned && dims.view > 0 && (
        <div ref={returnRef} className="pointer-events-none absolute left-0 z-10" style={{ top: `calc(100% + ${RETURN_BELOW}px)`, width: dims.view, height: 24 + RETURN_R + down }} aria-hidden="true">
          <svg className="absolute inset-0 h-full w-full" viewBox={`0 0 ${dims.view} ${24 + RETURN_R + down}`}>
            <path d={returnPath} fill="none" stroke="rgba(2,48,85,0.14)" strokeWidth="2" strokeLinecap="round" />
            <path d={returnPath} fill="none" stroke={ACCENT} strokeWidth="2" strokeLinecap="round" pathLength="1" strokeDasharray="1" strokeDashoffset={1 - q} style={{ transition: "stroke-dashoffset 0.7s cubic-bezier(0.22, 1, 0.36, 1)" }} />
          </svg>
          {/* Kopia: bez zdjęć wokół zejścia linii — sama linia. */}
        </div>
      )}
    </section>
  );
}

return { ProcessTrack };
})();


// ══ Sekcja (z Test 2 / Main35): „Cztery filary współpracy” jako warstwy z Wersji 11 (Main27) — osobny zakres ═════════════════
// Na środku ekranu jeden gruby blok; w tempie przewijania (sekcja przypięta od lg) rozsuwa się na cztery płytki-filary,
// a przy każdej dochodzi podpis: tytuł filaru i zdanie otwierające. Na telefonie i przy ograniczeniu ruchu stos
// rozsuwa się sam po wejściu w widok. Stylistyka Wersji 1: Urbanist, biel i błękity koła, piktogramy w granacie.
const { PillarsLayers } = (() => {
const clamp01 = (x) => Math.min(1, Math.max(0, x));
const smoothstep = (a, b, x) => {
  const t = clamp01((x - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
const prefersReducedMotion = () => window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const ISO = "rotateX(58deg) rotateZ(-42deg)";
// Wersja 1: trzy warstwy — „W pracy łączę trzy rzeczy” z O mnie (pages.about.pillars), opisy ze zdań briefu
// (why[0], why[2], closing). Filary są już wyżej w drodze „Jak pomagam?”.
const PILLARS = [
  { title: "Aktualna wiedza naukowa", kicker: "Regularnie analizuję nowe publikacje, przeglądy i zalecenia." },
  { title: "Doświadczenie kliniczne", kicker: "Podobne objawy mogą mieć bardzo różne przyczyny." },
  { title: "Realne życie człowieka", kicker: "Zalecenie działa tylko wtedy, gdy da się je wprowadzić w codziennym życiu." },
];
const TONES = [
  { color: "#ffffff", edge: "#d5dde6" },
  { color: "#e0e8f0", edge: "#b8c9da" },
  { color: "#d5dde6", edge: "#a9bccf" },
];

function usePinProgress(enabled) {
  const ref = useRef(null);
  const [state, setState] = useState({ p: 0, vh: 800 });
  useEffect(() => {
    const el = ref.current;
    const scrollEl = el?.closest(".overflow-auto");
    if (!el || !scrollEl || !enabled) return undefined;
    let frame = 0;
    const update = () => {
      frame = 0;
      const view = scrollEl.getBoundingClientRect();
      const r = el.getBoundingClientRect();
      const range = r.height - scrollEl.clientHeight;
      const p = range > 0 ? clamp01((view.top - r.top) / range) : 0;
      const vh = scrollEl.clientHeight;
      setState((prev) => (prev.vh === vh && Math.abs(prev.p - p) < 0.001 ? prev : { p, vh }));
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [enabled]);
  return [ref, state.p, state.vh];
}

function useInView(threshold = 0.35) {
  const ref = useRef(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setInView(true);
        io.disconnect();
      }
    }, { threshold });
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, inView];
}

function useMediaQuery(query) {
  const [matches, setMatches] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setMatches(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [query]);
  return matches;
}

// Płytka w rzucie izometrycznym z grubością (druga, ciemniejsza płytka przesunięta w dół). Rozmiar w px.
// Grafiki na płytkach (2026-10-14): odręczne kontury jak w sekcji opinii „Prawdziwi ludzie, prawdziwe historie”
// (TestimonialDoodles — sam kontur, kreska 2.2, zaokrąglone końce; w kopii 2 bez iskierek) — 0 otwarta książka (wiedza naukowa),
// 1 karta z linią tętna (doświadczenie kliniczne), 2 domek z sercem (realne życie). Rysunek w dolnej części płytki,
// bo górną część niższych płytek zasłania płytka wyżej.
const PLATE_DOODLES = [
  [
    "M80 58 Q60 46 34 50 L34 104 Q60 100 80 112 Q100 100 126 104 L126 50 Q100 46 80 58 Z",
    "M80 58 L80 112",
    "M44 64 Q58 61 70 66 M44 76 Q58 73 70 78 M90 66 Q102 61 116 64 M90 78 Q102 73 116 76",
  ],
  [
    "M46 40 L114 40 Q122 40 122 48 L122 108 Q122 116 114 116 L46 116 Q38 116 38 108 L38 48 Q38 40 46 40 Z",
    "M64 34 L96 34 Q100 34 100 38 L100 46 L60 46 L60 38 Q60 34 64 34 Z",
    "M48 82 L64 82 L71 66 L80 98 L88 74 L94 82 L112 82",
  ],
  [
    "M36 72 L80 38 L124 72",
    "M46 64 L46 114 L114 114 L114 64",
    "M80 101 C70 94 66 89 66 84 C66 80 69 77 73 77 C76 77 79 79 80 82 C81 79 84 77 87 77 C91 77 94 80 94 84 C94 89 90 94 80 101 Z",
  ],
];

function PlatePattern({ i }) {
  return (
    <svg viewBox="0 0 160 160" className="pointer-events-none absolute inset-[8%] h-[84%] w-[84%]" fill="none" stroke={ACCENT} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {PLATE_DOODLES[i].map((d) => (
        <path key={d} d={d} />
      ))}
    </svg>
  );
}

// depth (0→1): im bardziej rozsunięty stos, tym głębszy cień pod płytką. Górna krawędź ma cienki jasny refleks.
function Plate({ size, color, edge, y = 0, pattern, depth = 1, lift = 0, children, style }) {
  depth = Math.min(1.4, depth + lift * 0.15); // uniesiona pod myszką płytka rzuca głębszy cień
  const blur = Math.round(24 + 26 * depth);
  return (
    <div className="absolute top-1/2 left-1/2" style={{ width: size, height: size, transform: `translate(-50%, -50%) translateY(${y}px)`, ...style }}>
      <div className="absolute inset-0 rounded-[18%]" style={{ backgroundColor: edge, transform: `translateY(${Math.round(size * 0.05)}px) ${ISO}` }} />
      <div className="absolute inset-0 grid place-items-center rounded-[18%]" style={{ backgroundColor: color, backgroundImage: "linear-gradient(135deg, rgba(255,255,255,0.55), rgba(255,255,255,0) 45%)", transform: ISO, boxShadow: `inset 0 1.5px 0 rgba(255,255,255,0.95), inset 0 0 0 1px rgba(255,255,255,0.35), 0 0 0 1px rgba(2,48,85,0.08), 0 ${Math.round(14 + 14 * depth)}px ${blur}px -18px rgba(2,48,85,${(0.3 + 0.15 * depth).toFixed(2)})` }}>
        {pattern != null && <PlatePattern i={pattern} />}
        {children}
      </div>
    </div>
  );
}

// Stos na środku: płytki po lewej od osi, podpisy po prawej (cały układ wyśrodkowany w kolumnie).
// minLeft: najmniejsza oś płytek (px od lewej krawędzi listy) — lewy róg płytki zostaje na prawo od końca nagłówka.
// k (0→1): postęp rozkładania. Złożony stos stoi na środku ekranu; przy rozkładaniu cały układ płynnie odjeżdża w lewo
// o połowę szerokości podpisów (płytki + podpisy razem na środku), a płytki rozchodzą się też na boki i zostają ułożone
// po skosie (schodki).
function Stack({ spread, labelsOn, size, gap, labelW = 460, minLeft = 0, animate = false, k = 1 }) {
  const n = PILLARS.length;
  const move = animate ? { transition: `transform 1.3s ${EASE}` } : undefined;
  // Pod myszką: stos lekko podąża za kursorem (głębsze płytki bardziej — paralaksa), płytka pod kursorem się unosi.
  const [mouse, setMouse] = useState({ x: 0, y: 0 });
  const [hover, setHover] = useState(-1);
  const fine = typeof window !== "undefined" && window.matchMedia("(hover: hover) and (pointer: fine)").matches && !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const onMove = (e) => {
    if (!fine) return;
    const r = e.currentTarget.getBoundingClientRect();
    setMouse({ x: ((e.clientX - r.left) / r.width - 0.5) * 2, y: ((e.clientY - r.top) / r.height - 0.5) * 2 });
  };
  return (
    <ul
      aria-label="Filary współpracy"
      onMouseMove={onMove}
      onMouseLeave={() => {
        setMouse({ x: 0, y: 0 });
        setHover(-1);
      }}
      className="relative w-full" style={{ height: Math.round(size * 0.78 + gap * (n - 1) + 40) }}>
      {PILLARS.map((pillar, t) => {
        const tone = TONES[t];
        const y = Math.round((t - (n - 1) / 2) * gap * spread);
        return (
          <li key={pillar.title} onMouseEnter={() => fine && setHover(t)} className="absolute top-1/2" style={{ zIndex: n - t, left: `calc(max(50% - ${Math.round((labelW / 2 + size * 0.1) * k)}px, ${minLeft + Math.round(k * ((n - 1) / 2) * size * 0.26)}px) + ${Math.round(k * (t - (n - 1) / 2) * size * 0.26)}px)` }}>
            <Plate
              size={size}
              color={tone.color}
              edge={tone.edge}
              y={y}
              pattern={t}
              depth={spread}
              lift={hover === t ? 1 : 0}
              style={{
                ...move,
                // Ruch pod myszką: osobna właściwość translate (z przejściem), transform zostaje dla przewijania.
                translate: `${(mouse.x * (t + 1) * size * 0.007).toFixed(1)}px ${(mouse.y * (t + 1) * size * 0.005 - (hover === t ? size * 0.03 : 0)).toFixed(1)}px`,
                transition: `${move ? move.transition + ", " : ""}translate 0.9s ${EASE}`,
              }}
            />
            <div
              className="absolute flex items-start gap-4 sm:gap-4"
              style={{
                left: Math.round(size * 0.72),
                top: y,
                width: `min(46vw, ${labelW}px)`,
                opacity: labelsOn[t] ? 1 : 0,
                transform: `translateY(-50%) translateX(${labelsOn[t] ? 0 : -10}px)`,
                transition: `opacity 0.5s ease, transform 0.5s ${EASE}${animate ? `, top 1.3s ${EASE}` : ""}`,
              }}
            >
              <span className="mt-[0.7em] h-[1.5px] w-5 shrink-0 sm:w-10" style={{ backgroundColor: "rgba(2,48,85,0.35)" }} aria-hidden="true" />
              <div>
                <p className="font-urbanist text-[16px] leading-tight font-bold tracking-tight sm:text-[20px] xl:text-[28px]" style={{ color: INK }}>
                  {nbsp(pillar.title)}
                </p>
                <p className="font-urbanist mt-1 hidden text-[16px] leading-snug text-pretty sm:block xl:text-[16px]" style={{ color: MUTED }}>
                  {nbsp(pillar.kicker)}
                </p>
              </div>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

// Nagłówek Newsreaderem (jak „Wspólnie przeanalizujemy…”), wyśrodkowany; w wersji przypiętej stoi u góry ekranu
// (absolutnie — nie przesuwa stosu, który zostaje na środku).
function Heading({ textRef, pinned = false }) {
  return (
    <div className={pinned ? "pointer-events-none absolute inset-x-0 top-[calc(var(--nav-h,89px)+4vh)] z-10 px-[var(--gx)]" : "mx-auto w-full max-w-[1480px]"}>
      <h2 ref={textRef} id="t-filary" className="font-urbanist mx-auto max-w-[44ch] text-center max-sm:text-left text-[36px] leading-[1.2] sm:text-[48px] lg:text-[56px] xl:text-[60px] 2xl:text-[68px] font-bold tracking-[-0.03em] text-balance" style={{ color: INK }}>
        <span className="block">W pracy łączę trzy rzeczy,</span>
        <span className="block" style={{ color: MUTED }}>
          których moim zdaniem nie powinno się rozdzielać
        </span>
      </h2>
    </div>
  );
}

function Pinned() {
  const [ref, rawP, vh] = usePinProgress(true);
  // Raz rozwinięty stos zostaje rozwinięty (postęp tylko rośnie — przewinięcie w górę go nie składa).
  const [maxP, setMaxP] = useState(0);
  if (rawP > maxP) setMaxP(rawP);
  // Po rozwinięciu (ostatni podpis widoczny) sekcja przestaje być przypięta: wysokość spada do jednego ekranu,
  // a przewinięcie jest korygowane tak, że sekcja zostaje w tym samym miejscu ekranu i dalej przewija się normalnie.
  const done = maxP >= 0.92;
  const p = done ? 1 : Math.max(maxP, rawP);
  useLayoutEffect(() => {
    const el = ref.current;
    if (!done || !el) return;
    // Przypięta treść stała u góry ekranu — ustaw ją (już w jednoekranowej sekcji) dokładnie tam, gdzie była. Liczone od
    // przypiętego bloku, nie od sekcji (odporne na górny odstęp sekcji, który wcześniej dawał skok).
    const scrollEl = el.closest(".overflow-auto");
    const pinned = el.querySelector(".sticky") ?? el;
    const top = pinned.getBoundingClientRect().top - (scrollEl?.getBoundingClientRect().top ?? 0);
    if (scrollEl && top < 0) {
      scrollEl.dataset.silentScroll = "1";
      shiftScroll(scrollEl, top);
    }
  }, [done, ref]);
  // Druga połowa rozkładania szybsza (1,6×) i wygładzona — stos „dojeżdża” miękko, jak taśma wyżej.
  const q = p < 0.45 ? p : 0.45 + (p - 0.45) * 1.6;
  const target = smoothstep(0, 0.85, q);
  const [k, setK] = useState(target);
  const kRef = useRef(target);
  useEffect(() => {
    let frame = 0;
    const step = () => {
      const prev = kRef.current;
      const next = Math.abs(target - prev) < 0.002 ? target : prev + (target - prev) * 0.12;
      kRef.current = next;
      setK(next);
      if (next !== target) frame = requestAnimationFrame(step);
    };
    frame = requestAnimationFrame(step);
    return () => cancelAnimationFrame(frame);
  }, [target]);
  const spread = 0.08 + 0.92 * k;
  const labelsOn = PILLARS.map((_, t) => q > 0.18 + t * 0.12);
  const size = Math.round(Math.min(470, vh * 0.37));
  const gap = Math.max(90, Math.min(170, (vh - 320) / 4.4));
  // Stos z podpisami stoi na środku ekranu (bez odsuwania od nagłówka).
  const minLeft = 0;
  // Wejście (Main, 2026-10-14): treść (bez tła) pojawia się i lekko unosi, gdy sekcja minie dolne 20% ekranu — jak
  // „…abyśmy mogli ustalić”; po powrocie w górę (sekcja całkiem pod ekranem) zeruje się i przy kolejnym zjeździe gra od nowa.
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  const [shown, setShown] = useState(reducedMotion);
  useEffect(() => {
    const el = ref.current;
    if (!el || reducedMotion) return undefined;
    const root = el.closest(".overflow-auto");
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setShown(true), { root, rootMargin: "0px 0px -20% 0px", threshold: 0 });
    const reset = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting && e.boundingClientRect.top > 0) setShown(false);
    }, { root, rootMargin: "0px 0px -48px 0px", threshold: 0 });
    io.observe(el);
    reset.observe(el);
    return () => {
      io.disconnect();
      reset.disconnect();
    };
  }, [ref, reducedMotion]);
  return (
    <section ref={ref} data-no-reveal aria-labelledby="t-filary" className={`relative ${done ? "h-[100dvh]" : "h-[197dvh]"}`} style={{ backgroundColor: "#ffffff" }}>
      <div className="sticky top-0 flex h-[100dvh] flex-col justify-center overflow-hidden px-[var(--gx)]" style={{ opacity: shown ? 1 : 0, transform: shown ? "none" : "translateY(32px)", transition: "opacity 1s cubic-bezier(0.22,1,0.36,1), transform 1.2s cubic-bezier(0.22,1,0.36,1)" }}>
        <Heading pinned />
        {/* Korekta o grubość płytek (dolna krawędź wystaje) — stos optycznie dokładnie na środku ekranu */}
        {/* Main – Satoshi (2026-10-14): większy odstęp od nagłówka — stos przesunięty w dół o 15% ekranu zamiast 10% */}
        <div style={{ transform: `translateY(${Math.round(-size * 0.072 + vh * 0.15)}px)` }}>
          <Stack spread={spread} labelsOn={labelsOn} size={size} gap={gap} minLeft={minLeft} k={k} />
        </div>
      </div>
    </section>
  );
}

function Flow({ reduced }) {
  const [ref, inView] = useInView(0.35);
  // Tablet (2026-10-19): większe płytki i szersze podpisy z opisem — bliżej komputera; telefon bez zmian.
  const tablet = useMediaQuery("(min-width: 768px)");
  const on = inView || reduced;
  return (
    <section data-no-reveal aria-labelledby="t-filary" className="px-6 pt-20 pb-4 sm:py-28 md:px-10 md:max-lg:pb-12" style={{ backgroundColor: "#ffffff" }}>
      <Heading />
      <div ref={ref} className="mt-12">
        {/* Telefon (2026-10-19): labelW = faktyczna szerokość podpisów (140 px), płytki 92 px; minLeft przesuwa cały stos (schodki
            zostają), żeby pierwsza płytka nie dotykała krawędzi — wcześniej układ liczył
            podpisy po 260 px, więc stos odjeżdżał w lewo i pierwsza płytka wychodziła za ekran. */}
        <Stack spread={on ? 1 : 0.08} labelsOn={PILLARS.map(() => on)} size={tablet ? 170 : 92} gap={tablet ? 140 : 74} labelW={tablet ? 340 : 140} minLeft={tablet ? 0 : 65} animate />
      </div>
    </section>
  );
}

function PillarsLayers() {
  const lg = useMediaQuery("(min-width: 1024px)");
  const [reduced] = useState(prefersReducedMotion);
  // Osobne komponenty: po zmianie szerokości okna każdy montuje się od nowa (z własnym obserwatorem przewijania).
  return lg && !reduced ? <Pinned /> : <Flow reduced={reduced} />;
}

return { PillarsLayers };
})();
// ══ Pas z nazwą profilu na Instagramie (z Test 15 / Main28, podstrona Media): wielki napis w obrysie płynie bez końca
// od prawej do lewej przez całą szerokość ekranu; cały pas to link do profilu. Stylistyka Wersji 1: Urbanist extrabold,
function LogoMarquee() {
  const IG = content.instagram;
  // Main (2026-10-14): statycznie — napis od razu wypełniony granatem, bez wypełniania przy wejściu w widok.
  const text = `@${IG.handle} · @${IG.handle} · `;
  // Kopia: tło w jasnym błękicie sekcji filarów — ciągnie się dalej przez warstwy i dopiero pod nimi przechodzi w biel.
  // -mt-px (2026-10-19): sekcja zachodzi 1 px na filary — na ekranach z gęstymi pikselami nie prześwituje biała szczelina.
  return (
    <section data-no-reveal aria-label={`Instagram @${IG.handle}`} className="relative -mt-px overflow-hidden py-14 lg:py-48" style={{ backgroundColor: CARD_BG }}>
      <a href={IG.url} target="_blank" rel="noopener noreferrer" className="group block outline-none focus-visible:ring-2 focus-visible:ring-[#023055]" aria-label={`Zobacz profil @${IG.handle} na Instagramie`}>
        {/* Statyczny podpis na środku nad płynącym napisem — żeby było wiadomo, że to Instagram */}
        <p className="font-urbanist mb-4 flex items-center justify-center gap-2 text-[16px] font-semibold tracking-[0.3em] uppercase lg:mb-6 lg:text-[16px]" style={{ color: MUTED }} aria-hidden="true">
          {/* Barwy Instagrama: gradient od żółci przez pomarańcz i róż do fioletu */}
          <svg viewBox="0 0 24 24" className="h-[24px] w-[24px]">
            <defs>
              <radialGradient id="w1-ig-grad" cx="0.3" cy="1.07" r="1.3">
                <stop offset="0" stopColor="#FFDD55" />
                <stop offset="0.12" stopColor="#FFDD55" />
                <stop offset="0.5" stopColor="#FF543E" />
                <stop offset="0.75" stopColor="#C837AB" />
                <stop offset="1" stopColor="#3771C8" />
              </radialGradient>
            </defs>
            <rect x="1.5" y="1.5" width="21" height="21" rx="6" fill="url(#w1-ig-grad)" />
            <rect x="5.5" y="5.5" width="13" height="13" rx="4" fill="none" stroke="#fff" strokeWidth="1.7" />
            <circle cx="12" cy="12" r="3.1" fill="none" stroke="#fff" strokeWidth="1.7" />
            <circle cx="16.1" cy="7.9" r="0.95" fill="#fff" />
          </svg>
          Instagram
        </p>
        <div className="flex overflow-hidden whitespace-nowrap" aria-hidden="true">
          <div className="animate-marquee flex shrink-0 group-hover:[animation-play-state:paused] motion-reduce:animate-none" style={{ animationDuration: "40s" }}>
            {[0, 1].map((copy) => (
              <span
                key={copy}
                className={`font-urbanist shrink-0 pr-[0.4em] text-[clamp(3.5rem,11vw,9rem)] leading-[1.3] font-extrabold tracking-[-0.035em] text-[#023055]`}
                style={{ WebkitTextStroke: `1.5px ${ACCENT}` }}
              >
                {text}
              </span>
            ))}
          </div>
        </div>
      </a>
    </section>
  );
}

// Droga + taśma w jednym kontenerze z jedną nakładką tekstu (patrz RoadTrackOverlay).
function RoadAndTrack() {
  const [active, setActive] = useState(-1);
  return (
    <div className="relative">
      <PillarsRoad onActive={setActive} />
      <ProcessTrack />
      <RoadTrackOverlay active={active} />
    </div>
  );
}



// ══ „3 czy 6 miesięcy?” z Test 16 (Main29, /wspolpraca#warianty) — na stronie głównej Wersji 1 pod sekcją na granacie.
// Kroje i układ jak w źródle (Bricolage + Hanken, etykieta z pulsującą kropką, dwie karty wariantów wychylające się do
// kursora z odblaskiem, 6 mies. na nocy z obracającą się ramką `c-conic`, lista wspólnych elementów). Osobny zakres.
const { VariantsSection } = (() => {
const NIGHT = "#061b2e";
const ON_NIGHT = "rgba(250,248,244,0.76)";
const LINE_DAY = "rgba(13,34,54,0.14)";
const C_DISPLAY = "font-urbanist font-bold tracking-[-0.03em]";
const COOP = content.pages.cooperation;
const PT = content.processTimeline;
const TIERS = content.packages.tiers;
const COMPARE = content.packages.comparisonRows;
const TIER_KEYS = ["3", "6"];
const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
const noBreakHyphen = (text) => text.replace(/(\d)-/g, "$1‑");

// Wariant C: elementy wspólne w samych kartach — sekcja „W cenie”; karta 6 mies. ma „wszystko z 3 miesięcy” i dodatkowo
// to, co wyróżnia ją w tabeli porównania (comparisonRows: praca wieloetapowa, praca nad samodzielnością — „rozszerzona”).
// „Ten wariant może być odpowiedni, jeśli…” — skrót tier.forWhom w jeden akapit (2026-10-14, sens bez zmian).
const FOR_WHOM = [
  "masz konkretny problem, który wymaga prowadzenia, chcesz wdrożyć lepszy sposób odżywiania lub zredukować masę ciała i zależy Ci na regularnej analizie postępów, ale bez półrocznego procesu.",
  "masz za sobą wiele prób i chcesz zmiany na dłużej, problem jest bardziej złożony albo celem jest większa redukcja masy ciała, a zależy Ci też na utrwaleniu efektów w kilku etapach.",
];

const IN_PRICE = [
  [
    ["✓", "Wywiad i szczegółowa analiza"],
    ["✓", "Indywidualny plan działania"],
    ["✓", "Jadłospis lub inne narzędzie dopasowane do Twoich potrzeb"], // brzmienie od klienta (komentarz, 2026-10-21)
    ["✓", "Cotygodniowe raporty i bieżący kontakt"],
    ["✓", "Aktualizacje planu i analiza nowych wyników"],
    ["✓", "Suplementacja, jeśli ma sens"],
  ],
  [
    // Komentarz (2026-10-30): checki zamiast plusów, ten sam znacznik co w karcie 3 mies. (było „+” w jaśniejszym kółku).
    ["✓", "Wszystko z wariantu 3-miesięcznego"],
    ["✓", "Praca wieloetapowa"],
    ["✓", "Praca nad samodzielnością"],
    ["✓", "Stała cena przez 6 miesięcy współpracy"], // dopisek od klienta (komentarz, 2026-10-21)
  ],
];

const OFFER_PAGE = content.offerPage;

// feedback v2: processOpen / onToggleProcess — przebieg („Jak wygląda proces?”) zwinięty, jeden przełącznik dla obu kart.
// more (2026-10-29, komentarz Sebastiana): na stronie głównej drugi przycisk „Dowiedz się więcej” → podstrona Oferta.
function VariantCard({ tier, index, offer = false, processOpen = false, more = false }) {
  const key = TIER_KEYS[index];
  const dark = index === 1;
  const ink = dark ? CREAM : INK;
  const sub = dark ? ON_NIGHT : MUTED;
  // Komentarz (2026-11-02): pomarańczowe akcenty w kartach — ramka wyróżnionej karty 6 mies., znaczniki „W cenie”,
  // kropki i etykiety przebiegu; na granacie jaśniejszy pomarańcz (czytelny na NIGHT), przycisk karty 6 mies. pomarańczowy.
  const hot = dark ? "#F4A07F" : HERO_CTA;
  return (
    // Kopia: karty bez wychylania do kursora, odblasku i obracającej się ramki (ramka 6 mies. stała, w błękicie koła).
    // Komentarz (2026-11-02): karta 6 mies. bez pomarańczowej ramki — wyróżnia ją podwójny miękki cień (bliski i daleki).
    <div className="h-full rounded-[32px]" style={dark ? { boxShadow: "0 2px 6px rgba(6,27,46,0.10), 0 30px 60px -18px rgba(6,27,46,0.32)" } : undefined}>
      <article aria-labelledby={`w1-wariant-${key}`} className="relative flex h-full flex-col overflow-hidden rounded-[32px] p-6 sm:p-10 md:max-lg:p-8 lg:p-8 xl:px-10" style={{ backgroundColor: dark ? NIGHT : "#ffffff", color: ink, boxShadow: dark ? "none" : `inset 0 0 0 1px ${LINE_DAY}` }}>
        {/* MAIN DZULA poprawki (2026-10-26): na Ofercie pełna nazwa karty z briefu („… 1:1 | 3 miesiące”). */}
        <h3 id={`w1-wariant-${key}`} className={`${C_DISPLAY} relative text-[28px] leading-[1.2] sm:text-[32px] lg:text-[36px] ${offer ? "" : "lg:whitespace-nowrap"}`}>
          {nbsp(offer ? tier.name : tier.name.replace(" 1:1", ""))}
        </h3>
        {offer && (
          <p className="font-urbanist relative mt-4 text-[16px] font-semibold" style={{ color: dark ? "#F4A07F" : "#C4522A" }}>
            {tier.duration}
          </p>
        )}
        {/* Komentarz (2026-11-17): na telefonie mniejszy tytuł karty (28 px) i cena (40 px) — były za duże przy 500 px. */}
        <p className={`${C_DISPLAY} relative mt-6 text-[40px] leading-none sm:text-[48px] lg:text-[52px]`}>{tier.price}</p>
        {/* feedback v2 (Oferta): płatność z briefu pod ceną, w karcie 6 mies. też porównanie z dwoma okresami po 3 mies.
            md:min-h — dwie linijki, żeby pola „Czas / Konsultacje” stały w obu kartach równo. */}
        {offer && (
          <p className="font-urbanist relative mt-4 text-[16px] leading-snug text-pretty md:min-h-[2.6rem]" style={{ color: sub }}>
            {nbsp(noBreakHyphen(tier.payment))}
            {tier.priceNote && <> {nbsp(tier.priceNote)}</>}
          </p>
        )}
        <dl className="relative mt-8 grid grid-cols-2 gap-4 lg:mt-8">
          {[
            ["Czas", COMPARE[0][index ? "long" : "short"]],
            ["Konsultacje online", COMPARE[1][index ? "long" : "short"]],
          ].map(([dt, dd]) => (
            <div key={dt} className="rounded-2xl px-4 py-4 lg:py-2" style={{ backgroundColor: dark ? "rgba(250,248,244,0.07)" : CARD_BG }}>
              <dt className="font-urbanist text-[16px] leading-tight font-medium" style={{ color: sub }}>
                {dt}
              </dt>
              <dd className={`${C_DISPLAY} mt-1 text-[20px] whitespace-nowrap sm:text-[24px]`}>{dd}</dd>
            </div>
          ))}
        </dl>
        {/* W cenie — ten sam styl co „Ten wariant może być odpowiedni” niżej (2026-10-14) */}
        <p className="font-urbanist relative mt-10 text-[16px] font-bold lg:mt-10">
          W cenie
        </p>
        {/* Komentarz (2026-11-02): znaczniki „W cenie” w obu kartach — szare kółko, pomarańczowy znak. */}
        {/* Komentarz (2026-11-02): znaczniki „W cenie” — szare kółko; znak granatowy w białej karcie, pomarańczowy w granatowej. */}
        <ul className="relative mt-4 grid gap-6 md:max-lg:min-h-[18rem] md:max-lg:content-start lg:min-h-[17rem] lg:content-start">
          {IN_PRICE[index].map(([mark, text]) => (
            <li key={text} className="font-urbanist flex items-start gap-4 text-[16px] leading-snug">
              <span
                className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full text-[12px] font-bold"
                style={{ backgroundColor: dark ? "rgba(250,248,244,0.12)" : "#e9edf1", color: dark ? "#ffffff" : ACCENT }}
                aria-hidden="true"
              >
                {mark}
              </span>
              <span style={mark === "+" ? { fontWeight: 600 } : undefined}>{text}</span>
            </li>
          ))}
        </ul>
        {/* Oferta (2026-10-21): „Jak wygląda proces?” z karty wariantu w briefie — oś z etapami; w karcie 6 mies. zdanie
            o 4 konsultacjach. Wysokość wyrównuje VariantsSection (data-timeline), żeby „Ten wariant…” stał w obu kartach równo. */}
        {offer && (
          <div data-timeline="" className="relative">
            {/* MAIN DZULA poprawki (2026-10-26): przebieg widoczny od razu, bez przełącznika — mail klienta: „bardziej statycznie”. */}
            <p className="font-urbanist mt-10 text-[16px] font-bold lg:mt-10">{OFFER_PAGE.processTitle}</p>
            <div id={`w1-przebieg-${key}`} inert={!processOpen} className="grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none" style={{ gridTemplateRows: processOpen ? "1fr" : "0fr" }}>
            <div className="overflow-hidden">
            <ol className="relative mt-6 px-1">
              {OFFER_PAGE.timelines[index].map((step, i, all) => (
                <li key={step.label} className="relative pb-6 pl-8 last:pb-0">
                  {i < all.length - 1 && <span className="absolute top-3 bottom-[-0.75rem] left-[4.5px] w-px" style={{ backgroundColor: dark ? "rgba(250,248,244,0.2)" : LINE_DAY }} aria-hidden="true" />}
                  <span className="absolute top-[0.45rem] left-0 h-3 w-3 rounded-full" style={{ backgroundColor: hot }} aria-hidden="true" />
                  <p className="font-urbanist text-[12px] font-bold tracking-[0.14em] uppercase" style={{ color: dark ? "#F4A07F" : "#C4522A" }}>
                    {step.label}
                  </p>
                  <p className="font-urbanist mt-1 text-[16px] leading-snug text-pretty" style={{ color: sub }}>
                    {nbsp(step.text)}
                  </p>
                </li>
              ))}
            </ol>
            {index === 1 && (
              <p className="font-urbanist mt-6 px-1 text-[16px] leading-snug text-pretty" style={{ color: ink }}>
                {nbsp(noBreakHyphen(OFFER_PAGE.sixNote))}
              </p>
            )}
            </div>
            </div>
          </div>
        )}
        <p className="font-urbanist relative mt-10 text-[16px] font-bold md:max-lg:min-h-[3em] lg:mt-10">{nbsp(noBreakHyphen(COOP.forWhomIntro[index].replace(/:$/, "")))}</p>
        {/* Dla kogo — na Ofercie pełna lista z briefu i wartość wariantu (MAIN DZULA poprawki, 2026-10-26); na stronie
            głównej skrót w jednym akapicie (2026-10-14). */}
        {offer ? (
          <>
            <ul className="relative mt-4 space-y-2">
              {OFFER_PAGE.variantDetails[index].forWhom.map((f) => (
                <li key={f} className="font-urbanist flex gap-4 text-[16px] leading-snug text-pretty" style={{ color: sub }}>
                  <span aria-hidden="true" className="mt-[0.55em] h-2 w-2 shrink-0 rounded-full" style={{ backgroundColor: hot }} />
                  {nbsp(noBreakHyphen(f))}
                </li>
              ))}
            </ul>
            <div className="relative mt-8 rounded-2xl px-6 py-4" style={{ backgroundColor: dark ? "rgba(250,248,244,0.07)" : CARD_BG }}>
              {OFFER_PAGE.variantDetails[index].valueTitle && <p className="font-urbanist text-[16px] font-bold">{OFFER_PAGE.variantDetails[index].valueTitle}</p>}
              {OFFER_PAGE.variantDetails[index].value.map((v, j) => (
                <p key={v} className={`font-urbanist text-[16px] leading-relaxed text-pretty ${j || OFFER_PAGE.variantDetails[index].valueTitle ? "mt-2" : ""}`} style={{ color: ink }}>
                  {nbsp(v)}
                </p>
              ))}
            </div>
          </>
        ) : (
          <p className="font-urbanist relative mt-4 text-[16px] leading-relaxed text-pretty" style={{ color: sub }}>
            {nbsp(FOR_WHOM[index].charAt(0).toUpperCase() + FOR_WHOM[index].slice(1))}
          </p>
        )}
        {/* Komentarz (2026-10-31): przyciski w kartach cenowych na całą szerokość karty, jeden pod drugim. */}
        <div className="relative mt-auto flex flex-col gap-2 pt-10 lg:pt-10">
          <Link
            to={`/kontakt?wariant=${key}#formularz`}
            className="font-urbanist group flex min-h-14 w-full items-center justify-center gap-2 rounded-full px-6 text-[16px] font-semibold whitespace-nowrap sm:px-8 sm:text-[16px] focus-visible:outline-2 focus-visible:outline-offset-[3px]"
            style={{ backgroundColor: dark ? CTA_BG : ACCENT, color: dark ? CTA_TEXT : CREAM }}
          >
            {/* Komentarz (2026-10-31): copy w kartach cenowych „Zarezerwuj miejsce” (zamiast „Dołącz do listy oczekujących”). */}
            Zarezerwuj miejsce
          </Link>
          {more && (
            <Link
              to="/oferta"
              className="font-urbanist flex min-h-14 w-full items-center justify-center rounded-full px-6 text-[16px] font-semibold whitespace-nowrap transition sm:px-8 sm:text-[16px] focus-visible:outline-2 focus-visible:outline-offset-[3px]"
              style={{ color: dark ? CREAM : INK, boxShadow: `inset 0 0 0 1.5px ${dark ? "rgba(250,248,244,0.45)" : "#d5dde6"}` }}
            >
              Szczegóły współpracy
            </Link>
          )}
        </div>
      </article>
    </div>
  );
}

// offer (Main - feedback, 2026-10-21): na podstronie Oferta — mniejsze odstępy, pod spodem „Dlaczego liczba miejsc jest ograniczona?”.
function VariantsSection({ offer = false }) {
  // Tło stoi od razu (data-no-reveal — wspólny reveal z App ukrywał całą sekcję razem z tłem i psuł przejście
  // gradientu z sekcji wyżej); po wejściu w widok pojawia się tylko treść.
  const innerRef = useRef(null);
  const [shown, setShown] = useState(false);
  useEffect(() => {
    const el = innerRef.current;
    if (!el) return undefined;
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true);
        io.disconnect();
      }
    }, offer ? { rootMargin: "0px 0px -20% 0px" } : { threshold: 0.12 });
    io.observe(el);
    return () => io.disconnect();
  }, [offer]);
  // Oferta (2026-10-26): wejście jak w „Czterech filarach” na stronie głównej — nagłówek, opis i karty kolejno
  // wypływają z dołu (28 px), gdy góra sekcji wjedzie na ekran po przewinięciu taśmy „Jak pracujemy?”.
  const rise = (delay) =>
    offer
      ? {
          opacity: shown ? 1 : 0,
          transform: shown ? "none" : "translate3d(0, 28px, 0)",
          transition: shown ? `opacity 0.9s cubic-bezier(0.22, 1, 0.36, 1) ${delay}s, transform 1.2s cubic-bezier(0.16, 1, 0.3, 1) ${delay}s` : "opacity 0.4s ease, transform 0.4s ease",
        }
      : undefined;
  // Oferta: bloki „Jak wygląda proces?” w obu kartach mają wysokość wyższego, gdy karty stoją obok siebie (5 i 6 etapów,
  // różne zawijanie tekstu) — dzięki temu „Ten wariant…” i przyciski stoją równo. Jedna pod drugą: bez wyrównania.
  useLayoutEffect(() => {
    const el = innerRef.current;
    if (!offer || !el) return undefined;
    const blocks = [...el.querySelectorAll("[data-timeline]")];
    if (blocks.length < 2) return undefined;
    const align = () => {
      blocks.forEach((b) => (b.style.minHeight = ""));
      const sideBySide = blocks.every((b) => Math.abs(b.getBoundingClientRect().top - blocks[0].getBoundingClientRect().top) < 2);
      if (!sideBySide) return;
      const max = Math.max(...blocks.map((b) => b.getBoundingClientRect().height));
      blocks.forEach((b) => (b.style.minHeight = `${Math.ceil(max)}px`));
    };
    align();
    const ro = new ResizeObserver(align);
    ro.observe(el);
    return () => ro.disconnect();
  }, [offer]);
  // feedback v2: wspólny stan przebiegu w obu kartach (rozwijają się razem i stoją równo).
  return (
    <section data-no-reveal id="warianty" aria-labelledby="w1-warianty" className={`relative overflow-x-clip px-6 md:max-lg:px-10 lg:px-[5vw] ${offer ? "scroll-mt-[calc(var(--nav-h,89px)+8px)] pt-24 pb-24 md:max-lg:pt-28 lg:pt-32 lg:pb-32 xl:pt-40 xl:pb-40" : "pt-24 pb-14 md:max-lg:pt-28 md:max-lg:pb-24 lg:pt-48 lg:pb-[22rem]"}`} style={{ backgroundColor: "#ffffff", color: INK }}>
      <div
        ref={innerRef}
        className={`mx-auto w-full max-w-[1480px] ${offer ? "" : "transition-[opacity,translate] duration-[1100ms] ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none"}`}
        style={offer ? undefined : { opacity: shown ? 1 : 0, translate: shown ? "0 0" : "0 12px" }}
      >
        <h2 id="w1-warianty" style={rise(0)} className={`${C_DISPLAY} text-[36px] leading-[1.2] sm:text-[48px] lg:text-[56px] xl:text-[60px] 2xl:text-[68px] text-balance text-center`}>
          {/* Komentarz (2026-11-02): nagłówek i wstęp wyśrodkowane. */}
          {/* MAIN (2026-10-14): zwykły tytuł zamiast „3 czy 6 miesięcy?” z briefu */}
          Wybierz wariant współpracy
        </h2>
        <p className="font-urbanist mx-auto mt-6 max-w-[54ch] text-center text-[20px] leading-relaxed text-pretty lg:mt-4 lg:text-[20px]" style={{ color: MUTED, ...rise(0.1) }}>
          {nbsp(PT.lead)}
        </p>
        {/* MAIN DZULA poprawki (2026-10-26): karty na Ofercie identyczne jak na stronie głównej (offer tylko dla odstępów sekcji). */}
        {/* Komentarz (2026-11-16): na tablecie (768-1023 px) karty jedna pod drugą — dwie kolumny były tam za wąskie i układ się psuł. */}
        <div className="mt-14 grid gap-6 md:max-lg:mt-12 lg:mt-16 lg:grid-cols-2">
          {TIERS.map((tier, i) => (
            offer ? (
              <div key={tier.duration} className="grid" style={rise(0.2 + i * 0.12)}>
                <VariantCard tier={tier} index={i} />
              </div>
            ) : (
              <VariantCard key={tier.duration} tier={tier} index={i} />
            )
          ))}
        </div>
        {/* Main (2026-10-29): jeden przycisk pod kartami (zamiast w każdej karcie) → podstrona Oferta; od 2026-11-03
            „Szczegóły współpracy” jak w hero (audyt P2), z dopiskiem, że zgłoszenie to zapis na listę oczekujących. */}
        {!offer && (
          <div className="mt-10 flex justify-center lg:mt-12">
            <Link to="/oferta" className="font-urbanist inline-flex min-h-14 items-center justify-center gap-2 rounded-full px-8 text-[16px] font-semibold whitespace-nowrap transition hover:bg-[#0d2236]/[0.05] focus-visible:outline-2 focus-visible:outline-offset-[3px]" style={{ color: INK, boxShadow: "inset 0 0 0 1.5px #d5dde6" }}>
              Szczegóły współpracy
            </Link>
          </div>
        )}
        {!offer && (
          <p className="font-urbanist mt-4 text-center text-[16px]" style={{ color: MUTED }}>
            {nbsp("„Zarezerwuj miejsce” to zapis na listę oczekujących, bez zobowiązań.")}
          </p>
        )}
      </div>
    </section>
  );
}

return { VariantsSection };
})();

// Plamy przy drodze od wysokości 2. punktu osi (ok. 96vh od góry) do ok. 200vh — kończą się przed „Celem jest
// samodzielność” i taśmą kroków, tam czysta biel), i znowu przy warstwach na dole; [x, y w vh, kolor, wysokość plamy w vh].
// Komentarz (2026-11-02): motyw strony — błękit i pomarańcz razem, żywsze niż dawny blady błękit z szałwią.
const GRADIENT_BG = [
  ["84%", 128, "rgba(84,150,225,0.10)", 62],
  ["10%", 150, "rgba(229,104,59,0.07)", 58],
  ["70%", 186, "rgba(229,104,59,0.06)", 52],
  ["20%", 200, "rgba(84,150,225,0.08)", 55],
]
  .map(([x, y, c, h = 75]) => `radial-gradient(ellipse 58vw ${h}vh at ${x} ${y}vh, ${c}, transparent 70%)`)
  .join(", ");


// Granatowy dymek z zasadami (desktop i szerokie okna w układzie tabletu): ref, klasy pozycji i styl z miejsca użycia.
// true: hero ze zdjęciem przy biurku (dzula4/HeroFullBleed.jsx); false: poprzednie hero (wycięta postać na kole) poniżej.
const HERO_PHOTO = true;

export function RuleBubble({ ref, className, style, ruleIndex, setRuleIndex, setBubblePaused, tailTop = false }) {
  return (
      <div
        ref={ref}
        className={className}
        style={style}
        onMouseEnter={() => setBubblePaused(true)}
        onMouseLeave={() => setBubblePaused(false)}
        onFocus={() => setBubblePaused(true)}
        onBlur={() => setBubblePaused(false)}
      >
        {/* Main (2026-10-29): biały dymek z obrysem (wcześniej ciemnogranatowy); zasady zmieniają się same.
            Skalowany od prawego dolnego rogu (1.15 × 0.9 = 1.035) — ten róg (i miejsce cypelka) zostaje w miejscu. */}
        <div
          className="relative rounded-2xl px-6 py-6"
          style={{ backgroundColor: "#ffffff", boxShadow: "inset 0 0 0 1px #d5dde6, 0 14px 34px -18px rgba(2,24,48,0.28)", transform: "scale(1.035)", transformOrigin: tailTop ? "0% 0%" : "100% 100%" }}
        >
          <div className="mb-4 flex items-center justify-between">
            <span className="font-urbanist text-[16px] font-medium" style={{ color: MUTED }}>{content.hero.name}</span>
            <div className="flex">
              {RULES.map((rule, i) => (
                <button
                  key={rule}
                  type="button"
                  aria-label={`Zasada ${i + 1}`}
                  aria-pressed={i === ruleIndex}
                  onClick={() => setRuleIndex(i)}
                  className="grid h-6 min-w-6 place-items-center rounded-full px-0.5 focus-visible:outline-2 focus-visible:outline-offset-1 focus-visible:outline-[#023055]"
                >
                  {/* Kropka zostaje mała, ale cel kliknięcia ma 24 px wysokości; nieaktywne kropki z kontrastem ok. 3:1 */}
                  <span
                    className="block h-2 rounded-full transition-all"
                    style={{ width: i === ruleIndex ? 16 : 6, backgroundColor: i === ruleIndex ? ACCENT : "#9fb0c2" }}
                  />
                </button>
              ))}
            </div>
          </div>
          <p key={ruleIndex} className="bubble-text-in font-urbanist min-h-[2.75em] text-[16px] leading-snug font-medium" style={{ color: INK }}>
            {RULES[ruleIndex]}
          </p>
          {/* Cypelek: osobny zaokrąglony trójkąt pod prawym dolnym rogiem, z małym odstępem od dymka,
              odchylony w prawo — w stronę Sebastiana */}
          {/* tailTop (hero ze zdjęciem): cypelek doklejony do górnej krawędzi, w lewo-w górę — bez szwu, obrys tylko po bokach. */}
          {tailTop && (
            <svg aria-hidden="true" width="26" height="15" viewBox="0 0 26 15" className="absolute -top-[14px] left-10">
              <path d="M0 15 C6 15 9 12 12 2 C12.6 0 13.4 0 14 2 C15 6 15 15 26 15 Z" fill="#ffffff" />
              <path d="M0 14.5 C6 14.5 9 11.5 12 2 C12.6 0 13.4 0 14 2 C15 6 15 14.5 26 14.5" fill="none" stroke="#d5dde6" strokeWidth="1" />
            </svg>
          )}
          <svg aria-hidden="true" width="23" height="20.7" viewBox="0 0 20 18" className={tailTop ? "hidden" : "absolute right-0 -bottom-[23px] -rotate-[14deg]"}>
            <path d="M4.5 3 L15.5 3 L10 12.5 Z" fill="#d5dde6" stroke="#d5dde6" strokeWidth="4" strokeLinejoin="round" />
            <path d="M5.4 3.6 L14.6 3.6 L10 11.4 Z" fill="#ffffff" stroke="#ffffff" strokeWidth="2.4" strokeLinejoin="round" />
          </svg>
        </div>
      </div>
  );
}

export default function Main67() {
  const navRef = useRef(null);
  const [navHeight, setNavHeight] = useState(0);
  const [navVisible, setNavVisible] = useState(true);
  const lastScrollY = useRef(0);
  const [ruleIndex, setRuleIndex] = useState(0);
  const [bubblePaused, setBubblePaused] = useState(false);
  const [reducedMotion] = useState(() => window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  // Wejście hero czeka na gaśnięcie intro (przy ograniczeniu ruchu intro nie ma, więc od razu).
  const [introReady, setIntroReady] = useState(reducedMotion);
  // Na desktopie arkusz żyje w przypiętym hero; osobną sekcję montujemy tylko poniżej lg (albo przy reduced motion),
  // żeby ukryta kopia nie przeliczała się przy każdym przewinięciu.
  const [isDesktop, setIsDesktop] = useState(() => window.matchMedia(HERO_DESKTOP_QUERY).matches);

  // Routing podstron: bieżąca lokalizacja (ścieżka, ?wariant, #kotwica). navigated = było już przejście w obrębie
  // strony — po powrocie na stronę główną wejście hero gra od razu, bez opóźnień liczonych pod intro.
  const [loc, setLoc] = useState(readLocation);
  const [navigated, setNavigated] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef(null);
  const baseTitle = HOME_TITLE;
  // Przewinięcie do wykonania po wyrenderowaniu nowej strony: { top } albo { hash }. Pierwsze wejście z kotwicą
  // w adresie (np. /faq#online otwarte w nowej karcie) — do tej kotwicy.
  const pendingScroll = useRef(window.location.hash ? { hash: window.location.hash, initial: true } : null);
  const isHome = loc.path === "/";
  const page = PAGES[loc.path];

  const heroWrapRef = useRef(null);
  // Hero = wysokość widocznego obszaru przewijania (pod paskiem wersji w dev), nie całego okna — inaczej dół hero
  // i postać są o wysokość paska niżej niż w wersjach z przypiętym hero (2026-10-13).
  const [heroH, setHeroH] = useState(null);
  useLayoutEffect(() => {
    const sc = heroWrapRef.current?.closest(".overflow-auto");
    if (!sc) return undefined;
    // MAIN DZULA poprawki (2026-10-26): od 2048 px hero ma najwyżej HERO_MAX_H wysokości — przy oddalaniu strony (bardzo
    // szeroki i wysoki ekran w px CSS) nie rozciąga się na cały ekran, tylko zachowuje się jak pozostałe sekcje.
    const measure = () => setHeroH(window.innerWidth >= 2048 ? Math.min(sc.clientHeight, HERO_MAX_H) : sc.clientHeight);
    measure();
    const ro = new ResizeObserver(measure);
    ro.observe(sc);
    return () => ro.disconnect();
  }, []);
  const discScaleRef = useRef(null);
  const floodRef = useRef(null);
  const peekRef = useRef(null);
  const fillOverlayRef = useRef(null);
  const approachApiRef = useRef(null); // ustawia go ApproachDocument — rysuje sekcję wg postępu 0→1
  const fadeRefs = useRef([]);
  const fadeRef = (i) => (el) => (fadeRefs.current[i] = el);
  // Tylko interaktywne części hero (CTA, chipy + "Przewiń", dymek i chip mediów) dostają inert po wygaszeniu.
  // Hasło, podpis i zdjęcie zostają w drzewie dostępności i w wyszukiwaniu na stronie (Ctrl+F).
  const inertRefs = useRef([]);
  const inertRef = (i) => (el) => (inertRefs.current[i] = el);
  const tabBubbleRef = useRef(null);
  const whiteBubbleRef = useRef(null);

  useEffect(() => {
    if (introReady) return undefined;
    const id = setTimeout(() => setIntroReady(true), INTRO_READY_MS);
    return () => clearTimeout(id);
  }, [introReady]);

  useEffect(() => {
    const query = window.matchMedia(HERO_DESKTOP_QUERY);
    const onChange = () => setIsDesktop(query.matches);
    query.addEventListener("change", onChange);
    return () => query.removeEventListener("change", onChange);
  }, []);

  // Dymek z zasadami (desktop) stoi przy zdjęciu, więc przy niektórych proporcjach ekranu (np. 1440×900, 1536×864)
  // nachodził na hasło lub akapit — wtedy chowamy go. Pozycja z offsetów, nie z getBoundingClientRect: animacja wejścia
  // (skalowanie) nie zafałszuje pomiaru (2026-10-19).
  useLayoutEffect(() => {
    const wrap = heroWrapRef.current;
    if (!wrap) return undefined;
    // Granatowy dymek w układzie tabletu: gdy nie ma na niego miejsca, zostaje biały dymek przy dłoni.
    const check = () => {
      // Wąski tablet (600–767 px): dół bloku tekstu względem hero — sekcja rośnie tak, żeby głowa stała pod przyciskami
      // (przy tej szerokości głowa jest w tej samej kolumnie co przyciski).
      const copy = wrap.querySelector(".hero-copy");
      const section = copy?.closest("section");
      if (copy && section) wrap.style.setProperty("--htb", `${Math.round(copy.getBoundingClientRect().bottom - section.getBoundingClientRect().top)}px`);
      const tabBox = fitTabFigure(copy, section);
      checkOne(inertRefs.current[2], true);
      const tabShown = checkOne(tabBubbleRef.current, false);
      if (whiteBubbleRef.current) {
        whiteBubbleRef.current.style.display = tabShown ? "none" : "";
        if (!tabShown && tabBox) checkOne(whiteBubbleRef.current, true, tabBox);
      }
    };
    // Prostokąty samych linii tekstu (bloki akapitów są szersze niż tekst) i przycisków.
    const textRects = (copy) => {
      const rects = [...copy.querySelectorAll("a, button")].filter((el) => el.offsetParent).map((el) => el.getBoundingClientRect());
      const walker = document.createTreeWalker(copy, NodeFilter.SHOW_TEXT);
      const range = document.createRange();
      for (let node = walker.nextNode(); node; node = walker.nextNode()) {
        if (!node.textContent.trim() || !node.parentElement?.offsetParent) continue;
        range.selectNodeContents(node);
        rects.push(...range.getClientRects());
      }
      return rects.filter((r) => r.width);
    };
    // Układ tabletu (np. 875×704): postać nie może wejść na tekst ani przyciski. Ramka zdjęcia (--hw) maleje, aż głowa
    // i tułów (przybliżone prostokąty: głowa ok. 54–75% szerokości zdjęcia, tułów od 21%) miną tekst; wynik w --hwfit.
    // Zwraca ramkę zdjęcia w układzie tabletu (do ustawienia białego dymka) albo null poza nim.
    const fitTabFigure = (copy, section) => {
      if (!copy || !section) return null;
      section.style.removeProperty("--hwfit");
      section.style.removeProperty("--hcfit");
      if (!getComputedStyle(section).getPropertyValue("--hw").trim()) return null;
      const box = section.querySelector('img[src*="hero-figma"]')?.parentElement;
      if (!box) return null;
      const rects = textRects(copy);
      const sec = section.getBoundingClientRect();
      const vw = window.innerWidth;
      const hits = (l, t, r, b) => rects.some((q) => q.right + 24 > l && q.left - 24 < r && q.bottom + 16 > t && q.top - 16 < b);
      const hw0 = box.offsetWidth;
      // Najpierw przesunięcie postaci w prawo (najwyżej tak, że za prawą krawędź wychodzi 10% zdjęcia — kawałek ramienia),
      // dopiero potem zmniejszanie (--hcfit: środek postaci).
      for (let hw = hw0; hw > 280; hw -= 8) {
        const c0 = Math.min(vw * 0.5 + hw * 0.44, vw - hw * 0.22);
        for (let c = c0; c <= Math.max(c0, vw - hw * 0.1); c += 8) {
          const x = sec.left + c;
          const top = sec.bottom - hw * 0.879;
          const neck = top + hw * 0.355;
          const head = hits(x - hw * 0.11, top + hw * 0.057, x + hw * 0.1, neck);
          const body = hits(x - hw * 0.44, neck, x + hw * 0.2, sec.bottom);
          if (!head && !body) {
            if (hw < hw0) section.style.setProperty("--hwfit", `${hw}px`);
            if (c > c0) section.style.setProperty("--hcfit", `${Math.round(c)}px`);
            return box;
          }
        }
      }
      return box;
    };
    // movable (dymek desktopowy): gdy domyślne miejsce koliduje z tekstem, dymek przesuwa się (właściwość translate —
    // nie miesza się z animacją wejścia na transform) w najbliższe wolne miejsce: nie na tekst, chip mediów ani twarz,
    // w obrębie ekranu i nad zanikaniem dołu hero. Chowa się dopiero, gdy wolnego miejsca nie ma wcale (2026-10-19).
    // faceEl: ramka zdjęcia, od której liczona jest twarz (domyślnie rodzic dymka — na desktopie to ramka zdjęcia).
    const checkOne = (bubble, movable, faceEl) => {
      // Cały blok tekstu (hasło, akapit, przyciski) — nie tylko hasło.
      const copy = wrap.querySelector(".hero-copy");
      if (!bubble || !copy || !bubble.offsetParent) return false;
      bubble.style.translate = "";
      const parent = bubble.offsetParent.getBoundingClientRect();
      const box = (faceEl ?? bubble.offsetParent).getBoundingClientRect();
      const b = { left: parent.left + bubble.offsetLeft, top: parent.top + bubble.offsetTop, w: bubble.offsetWidth, h: bubble.offsetHeight };
      const rects = textRects(copy);
      const free = (dx, dy, obstacles) => {
        const l = b.left + dx;
        const t = b.top + dy;
        return !obstacles.some((r) => r.width && r.right + 40 > l && r.left - 40 < l + b.w && r.bottom + 24 > t && r.top - 24 < t + b.h);
      };
      if (free(0, 0, rects)) {
        bubble.style.visibility = "";
        return true;
      }
      if (!movable) {
        bubble.style.visibility = "hidden";
        return false;
      }
      // Twarz w ramce zdjęcia (kadr od góry, szerokość zdjęcia = szerokość ramki): ok. 55–75% szerokości, 5–35% wysokości.
      const face = { left: box.left + box.width * 0.55, right: box.left + box.width * 0.75, top: box.top + box.height * 0.05, bottom: box.top + box.height * 0.35, width: 1 };
      const chip = inertRefs.current[3];
      const obstacles = [...rects, face, ...(chip && chip.offsetParent ? [chip.getBoundingClientRect()] : [])];
      const sec = copy.closest("section").getBoundingClientRect();
      const minL = 16;
      const maxL = Math.min(window.innerWidth, sec.right) - 16 - b.w;
      const minT = sec.top + (navRef.current?.offsetHeight ?? 89) + 16;
      const maxT = sec.bottom - 160 - b.h; // nad zanikaniem dołu postaci
      let best = null;
      for (let t = minT; t <= maxT; t += 16) {
        for (let l = minL; l <= maxL; l += 16) {
          const dx = l - b.left;
          const dy = t - b.top;
          const d = dx * dx + dy * dy;
          if ((!best || d < best.d) && free(dx, dy, obstacles)) best = { dx, dy, d };
        }
      }
      if (!best) {
        bubble.style.visibility = "hidden";
        return false;
      }
      bubble.style.translate = `${Math.round(best.dx)}px ${Math.round(best.dy)}px`;
      bubble.style.visibility = "";
      return true;
    };
    check();
    // Po wejściu hero (tekst wjeżdża z przesunięciem, hero dostaje docelową wysokość) — jeszcze raz, na ułożonym widoku.
    const timers = [setTimeout(check, INTRO_READY_MS + 1200), setTimeout(check, INTRO_READY_MS + 3000)];
    const ro = new ResizeObserver(check);
    ro.observe(wrap);
    document.fonts?.ready.then(check);
    return () => {
      ro.disconnect();
      timers.forEach(clearTimeout);
    };
  }, [isHome]);

  useEffect(() => {
    const node = navRef.current;
    if (!node) return undefined;
    const updateHeight = () => setNavHeight(node.offsetHeight);
    updateHeight();
    const observer = new ResizeObserver(updateHeight);
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    const scrollEl = navRef.current?.closest(".overflow-auto") ?? window;
    // Clamped: iOS rubber-band overscroll reports values past both ends, which read as a change of direction.
    const getY = () => {
      const y = scrollEl === window ? window.scrollY : scrollEl.scrollTop;
      const max = scrollEl === window ? document.documentElement.scrollHeight - window.innerHeight : scrollEl.scrollHeight - scrollEl.clientHeight;
      return Math.min(Math.max(y, 0), max);
    };
    lastScrollY.current = getY();

    const onScroll = () => {
      const y = getY();
      // Przewinięcie wykonane przez stronę (korekta po odpięciu sekcji z warstwami) — nie pokazuje ani nie chowa paska.
      if (scrollEl !== window && scrollEl.dataset.silentScroll) {
        delete scrollEl.dataset.silentScroll;
        lastScrollY.current = y;
        return;
      }
      // Pierwsze ok. dwa ruchy kółkiem (NAV_CALM_PX) pasek stoi — bez chowania (i bez cienia, patrz data-elevate-at),
      // żeby od razu było widać, że rusza koło w hero.
      if (y <= NAV_CALM_PX) {
        setNavVisible(true);
      } else if (y > lastScrollY.current + 4) {
        setNavVisible(false);
      } else if (y < lastScrollY.current - 4) {
        setNavVisible(true);
      }
      lastScrollY.current = y;
    };
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    return () => scrollEl.removeEventListener("scroll", onScroll);
  }, []);

  // Nieznany adres pokazuje stronę główną — poprawiamy go w pasku, żeby nie udawał podstrony; dawny adres
  // (/wspolpraca, /media) zamieniamy na nowy (/oferta, /o-mnie).
  useEffect(() => {
    const raw = fromUrl(window.location.pathname).replace(/\/+$/, "") || "/";
    if (raw !== normalizePath(raw)) window.history.replaceState(window.history.state, "", `${toUrl(normalizePath(raw))}${window.location.search}${window.location.hash}`);
  }, []);

  // "Wstecz" / "Dalej" w przeglądarce: nowa lokalizacja + zapamiętana pozycja przewinięcia (albo kotwica / góra).
  useEffect(() => {
    const onPop = (event) => {
      const next = readLocation();
      pendingScroll.current = typeof event.state?.scroll === "number" ? { top: event.state.scroll } : { hash: next.hash, top: 0 };
      setNavigated(true);
      setMenuOpen(false);
      setLoc(next);
    };
    window.addEventListener("popstate", onPop);
    return () => window.removeEventListener("popstate", onPop);
  }, []);

  // Po wyrenderowaniu nowej strony, przed pierwszym malowaniem: tytuł karty, przewinięcie i fokus.
  useLayoutEffect(() => {
    document.title = page ? `${page.title} | ${SITE_NAME}` : baseTitle;
    const pending = pendingScroll.current;
    if (!pending) return;
    pendingScroll.current = null;
    const scrollEl = navRef.current?.closest(".overflow-auto");
    const target = anchorTarget(pending.hash);
    if (target) target.scrollIntoView({ block: "start" });
    else if (scrollEl) scrollEl.scrollTop = pending.top ?? 0;
    // Przy pierwszym wejściu fokus zostaje tam, gdzie ustawia go przeglądarka (bez przejęcia strony przez skrypt).
    if (!pending.initial) focusAfterNavigation(target);
  }, [loc, page, baseTitle]);

  useEffect(() => () => void (document.title = baseTitle), [baseTitle]);

  // Menu na telefonie: Esc zamyka i oddaje fokus przyciskowi.
  useEffect(() => {
    if (!menuOpen) return undefined;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      setMenuOpen(false);
      menuButtonRef.current?.focus();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [menuOpen]);

  // Przejście w obrębie strony (Link). Na tę samą stronę (kotwica #formularz, logo na stronie głównej): płynne
  // przewinięcie bez nowej pozycji w historii. Na inną: zapamiętanie pozycji bieżącej (na "Wstecz") i nowy wpis.
  const navigate = (to) => {
    const url = new URL(to, window.location.href);
    const path = normalizePath(url.pathname);
    const scrollEl = navRef.current?.closest(".overflow-auto");
    setMenuOpen(false);
    if (path === loc.path && url.search === loc.search) {
      window.history.replaceState(window.history.state, "", `${toUrl(path)}${url.search}${url.hash}`);
      const target = anchorTarget(url.hash);
      const behavior = reducedMotion ? "auto" : "smooth";
      if (target) {
        target.scrollIntoView({ behavior, block: "start" });
        focusAfterNavigation(target);
      } else {
        scrollEl?.scrollTo({ top: 0, behavior });
      }
      return;
    }
    if (scrollEl) window.history.replaceState({ ...window.history.state, scroll: scrollEl.scrollTop }, "");
    window.history.pushState({}, "", `${toUrl(path)}${url.search}${url.hash}`);
    pendingScroll.current = { hash: url.hash, top: 0 };
    setNavigated(true);
    setLoc({ path, search: url.search, hash: url.hash });
  };
  // navigated: było przejście w obrębie strony — wtedy podstrona wchodzi z kurtyną.
  const router = { ...loc, navigate, navigated };

  // Jedna przypięta sekwencja: najpierw koło rozlewa się na cały ekran, zaraz potem na kolorze zalania (FLOOD)
  // pojawia się "Moje podejście", a arkusz odhacza się wiersz po wierszu — bez pustego przewijania pomiędzy.
  // Zależność od isHome: po powrocie z podstrony hero jest nowym elementem, więc efekt musi złapać go na nowo.
  useEffect(() => {
    const wrap = heroWrapRef.current;
    const disc = discScaleRef.current;
    const flood = floodRef.current;
    const overlay = fillOverlayRef.current;
    if (!wrap || !disc || !flood || !overlay || reducedMotion || !HERO_PIN) return undefined;

    const desktop = window.matchMedia(HERO_DESKTOP_QUERY);
    const scrollEl = wrap.closest(".overflow-auto") ?? window;
    let frame = 0;

    const update = () => {
      frame = 0;
      const fades = fadeRefs.current.filter(Boolean);
      const interactive = inertRefs.current.filter(Boolean);
      if (!desktop.matches) {
        disc.style.transform = "translate(-50%, -50%)";
        flood.style.opacity = "0";
        overlay.style.opacity = "0";
        fades.forEach((el) => (el.style.opacity = ""));
        interactive.forEach((el) => (el.inert = false));
        return;
      }

      const view =
        scrollEl === window
          ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight }
          : (() => {
              const r = scrollEl.getBoundingClientRect();
              return { left: r.left, top: r.top, width: scrollEl.clientWidth, height: scrollEl.clientHeight };
            })();
      const rect = wrap.getBoundingClientRect();
      const range = rect.height - view.height;
      const p = range > 0 ? Math.min(1, Math.max(0, (view.top - rect.top) / range)) : 0;

      const s = p * PIN_DVH; // przewinięta odległość w dvh
      const floodP = Math.min(1, s / FLOOD_DVH);
      const sRaw = ((view.top - rect.top) / view.height) * 100; // bez przycięcia do końca przypięcia
      const fillP = Math.min(1, Math.max(0, (sRaw - TEXT_IN_END) / ROWS_SPAN_DVH));

      // Kopia: koło nie rośnie — gaśnie razem z treścią hero, a tło przechodzi w kolor rozlania.
      disc.style.transform = "translate(-50%, -50%)";
      disc.style.opacity = String(1 - smoothstep(0.2, 0.7, floodP));
      flood.style.opacity = String(smoothstep(0.15, 0.6, floodP));
      // Po pełnym rozlaniu ogromnie przeskalowane koło znika, a kolor rozlania przejmuje tło hero (ten sam wygląd).
      // Bez tego przy szybkim przewijaniu tam i z powrotem przeglądarka trzyma gigantyczne warstwy GPU i strona zaczyna migać.
      const heroBg = wrap.querySelector("section");
      const covered = floodP >= 1;
      disc.style.visibility = covered ? "hidden" : "visible";
      if (heroBg) heroBg.style.backgroundColor = covered ? FLOOD : "#ffffff";
      const contentOpacity = 1 - smoothstep(0.3, 0.7, floodP);
      const gone = contentOpacity < HERO_INERT_BELOW;
      fades.forEach((el) => (el.style.opacity = String(contentOpacity)));
      // Wygaszone CTA i linki hero nie łapią kliknięć ani fokusu klawiatury (Tab nie ląduje na niewidocznych linkach).
      // Jeśli fokus był właśnie w nich, przechodzi na nagłówek arkusza zamiast spaść na <body>.
      interactive.forEach((el) => {
        if (el.inert === gone) return;
        if (gone && el.contains(document.activeElement)) focusApproachHeading();
        el.inert = gone;
      });
      const textIn = smoothstep(TEXT_IN_START, TEXT_IN_END, s);
      // Zapowiedź znika w chwili, gdy prawdziwy nagłówek sekcji dojedzie do jej miejsca (przejmuje ją bez skoku).
      const peek = peekRef.current;
      if (peek) {
        const real = document.getElementById("wnioski");
        const shown = peek.offsetParent !== null; // zapowiedź jest tylko od lg
        const taken = !real || !shown || real.getBoundingClientRect().top <= peek.getBoundingClientRect().top + 3;
        // W jednej klatce: albo widać zapowiedź, albo prawdziwy nagłówek — nigdy oba naraz (bez „dublowania” napisu).
        peek.style.opacity = taken ? "0" : String(textIn);
        if (real) real.style.opacity = taken ? "" : "0";
      }
      overlay.style.opacity = String(textIn);
      overlay.style.transform = `translateY(${((1 - textIn) * TEXT_IN_RISE_PX).toFixed(1)}px)`;
      approachApiRef.current?.(fillP);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };

    update();
    scrollEl.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      scrollEl.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (frame) cancelAnimationFrame(frame);
    };
  }, [reducedMotion, isHome]);

  useEffect(() => {
    if (bubblePaused || reducedMotion || !isHome) return undefined;
    // Dymek jest widoczny tylko na dużych ekranach — gdzie indziej nie ma czego przełączać (i re-renderować).
    const id = setInterval(() => {
      setRuleIndex((i) => (i + 1) % RULES.length);
    }, 4800);
    return () => clearInterval(id);
  }, [bubblePaused, reducedMotion, isHome]);

  // Opóźnienia wejść w hero liczone pod intro — tylko przy pierwszym pokazaniu strony głównej.
  const introDelay = (ms) => (reducedMotion || navigated ? undefined : `${ms}ms`);

  // "Poznaj moje podejście" / "Przewiń": płynny przejazd przewijanego kontenera do początku arkusza, żeby rozlanie
  // koła się odegrało (scroll-behavior z CSS działa tylko na html, a strona przewija się w kontenerze).
  const scrollToApproach = (event) => {
    const target = document.getElementById("wyroznia");
    const scrollEl = navRef.current?.closest(".overflow-auto");
    if (!target || !scrollEl) return;
    event.preventDefault();
    const top = target.getBoundingClientRect().top - scrollEl.getBoundingClientRect().top + scrollEl.scrollTop;
    scrollEl.scrollTo({ top, behavior: reducedMotion ? "auto" : "smooth" });
    // Fokus klawiatury idzie za przewinięciem: na nagłówek arkusza, bez dodatkowego skoku.
    focusApproachHeading();
  };

  const Page = page?.Component;

  return (
    <RouterContext.Provider value={router}>
    {/* Tło strony = kolor, na którym startuje pierwsza sekcja: sekcje z App.jsx startują z opacity 0 (reveal-on-scroll),
        więc to, co prześwituje pod nimi, musi mieć ten sam kolor, inaczej mignie pas innego koloru. Na stronie
        głównej to kolor rozlania (pod hero), na podstronach ciepła biel (pierwsza sekcja). */}
    <div
      className="min-h-screen selection:bg-[#023055] selection:text-[#faf8f4]"
      // Main – Satoshi (2026-10-14): ta sama strona co Main, krój Satoshi zamiast Urbanist — klasy font-urbanist czytają
      // zmienną --font-urbanist, więc podmiana jej wartości tutaj zmienia krój na całej stronie (też w sekcjach z ./alt).
      style={{ color: INK, backgroundColor: isHome ? FLOOD : "#ffffff", "--nav-h": navHeight ? `${navHeight}px` : undefined, "--font-urbanist": "\"Satoshi\", ui-sans-serif, system-ui, sans-serif" }}
    >
      {/* Pasek przyklejony (sticky) do góry przewijanego kontenera. Ujemny margines = nie zajmuje miejsca
          w układzie, bo miejsce rezerwuje spacer w hero — dzięki temu hero dalej ma pełną wysokość ekranu.
          has-[:focus-visible]: gdy fokus z klawiatury jest w pasku, pasek staje od razu (bez przejścia, więc przeglądarka
          nie przewija strony wstecz, żeby go odsłonić); klik myszą nie blokuje chowania paska. Przy otwartym menu
          (telefon) pasek się nie chowa. */}
      <div
        ref={navRef}
        // z-[35] (2026-10-28): nad tekstem drogi „Celem jest samodzielność” (RoadTrackOverlay, z-30) — wcześniej przy przewijaniu
        // w górę tekst rysował się na pasku nawigacji.
        className={`sticky top-0 z-[35] transition-transform duration-300 ease-out has-[:focus-visible]:translate-y-0 has-[:focus-visible]:transition-none ${navVisible || menuOpen ? "translate-y-0" : "-translate-y-full"}`}
        style={navHeight ? { marginBottom: -navHeight } : undefined}
      >
        {/* Main (2026-10-14): tło paska prawie nieprzezroczyste (0.94 zamiast 0.72) — przez 72% bieli prześwitywał błękitny spód strony (FLOOD) */}
        {/* Od 1645 px (2026-10-20): logo w linii z hasłem hero, przycisk w linii z prawą krawędzią zdjęcia hero. */}
        <header
          data-elevate-at={NAV_CALM_PX}
          className="flex w-full items-center justify-between gap-4 border-b px-6 py-4 backdrop-blur-md sm:gap-8 sm:py-6 md:px-10 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:px-[max(5vw,calc((100%-1480px)/2))] [@media(min-width:2048px)]:px-[calc((100vw-min(100vw,2600px))/2+min(100vw,2600px)*0.07)]"
          style={{ backgroundColor: "rgba(255,255,255,0.94)", borderColor: "#e0e8f0" }}
        >
          <Link to="/" className={`justify-self-start rounded-md ${FOCUS}`} aria-label="Dzuła, dietetyk kliniczny — strona główna">
            <BrandWordmark className="h-5 w-auto sm:h-[28px]" />
          </Link>
          <nav aria-label="Główna" className="hidden items-center gap-10 lg:flex">
            {NAV_ITEMS.map((item) => {
              const active = loc.path === item.href;
              return (
                <Link
                  key={item.href}
                  to={item.href}
                  aria-current={active ? "page" : undefined}
                  // Komentarz (2026-11-03): aktywna pozycja grubszym krojem i z pomarańczową kreską pod spodem.
                  className={`font-urbanist relative rounded-sm text-[20px] whitespace-nowrap transition-colors hover:text-[#e5683b] ${FOCUS} ${active ? "font-bold text-[#023055] after:absolute after:inset-x-0 after:-bottom-2 after:h-[2px] after:rounded-full after:bg-[#e5683b]" : "font-medium text-[#0d2236]"}`}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
          <div className="flex items-center gap-2 justify-self-end sm:gap-2">
            {/* Kopia 2 (2026-10-14): główna akcja strony zawsze pod ręką — do formularza na Kontakcie — delikatnie: cienki szary
                obrys, ciemny tekst (pełna terakota zostaje na przycisku w hero). 2026-10-22: „Dołącz do listy oczekujących” (główne
                CTA z briefu) zamiast „Umów konsultację”; dłuższy napis — na telefonie tylko w menu. */}
            {/* Komentarz (2026-10-31): przycisk w pasku „Zarezerwuj miejsce” → formularz na Kontakcie (zamiast „Dołącz do listy oczekujących”). */}
            <Link
              to="/kontakt#formularz"
              className={`font-urbanist inline-flex shrink-0 items-center justify-center rounded-full border-[1.5px] px-4 py-2 text-[16px] font-semibold whitespace-nowrap transition-opacity hover:opacity-90 sm:h-12 sm:px-8 sm:py-0 sm:text-[16px] ${FOCUS}`}
              // Wypełniony granat marki — jak przyciski w kartach cenowych (2026-10-31).
              style={{ backgroundColor: ACCENT, borderColor: ACCENT, color: CREAM }}
            >
              {/* Komentarz (2026-11-03): napis „Kontakt” (zakładka Kontakt usunięta z listy). 2026-11-16: widoczny też na telefonie,
                  bo przycisk „Kontakt” w menu mobilnym usunięty. */}
              Kontakt
            </Link>
            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMenuOpen((open) => !open)}
              aria-expanded={menuOpen}
              aria-controls="menu-mobilne"
              aria-label={menuOpen ? "Zamknij menu" : "Otwórz menu"}
              className={`grid h-10 w-10 shrink-0 place-items-center rounded-full text-[#0d2236] transition-colors duration-300 hover:bg-[#0d2236]/[0.05] sm:h-11 sm:w-11 lg:hidden ${FOCUS}`}
            >
              <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d={menuOpen ? "M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" : "M4.5 8 H19.5 M4.5 16 H19.5"} />
              </svg>
            </button>
          </div>
        </header>

        {/* Menu na telefonie i tablecie (poniżej lg): panel pod paskiem + przyciemnione tło (klik zamyka). Pozycja
            absolutna, więc nie zmienia wysokości paska (mierzonej do odstępu nad hero). */}
        <div id="menu-mobilne" hidden={!menuOpen} className="absolute inset-x-0 top-full lg:hidden">
          {/* Komentarz (2026-11-16): bez obrysu przycisku menu, bez kresek między pozycjami i bez strzałek, większe nazwy, bez
              przycisku „Kontakt” na dole (jest w pasku). Kropka aktywnej strony tuż obok nazwy, na środku małych liter (3 px niżej niż środek wiersza). */}
          <nav aria-label="Menu" className="border-b px-6 pt-4 pb-8 md:px-10" style={{ backgroundColor: "#ffffff", borderColor: "#e0e8f0" }}>
            <ul className="font-urbanist">
              {NAV_ITEMS.map((item) => {
                const active = loc.path === item.href;
                return (
                  <li key={item.href}>
                    <Link
                      to={item.href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-md py-3 text-[32px] leading-tight font-bold tracking-[-0.02em] ${FOCUS}`}
                      style={{ color: active ? ACCENT : INK }}
                    >
                      {item.label}
                      {active && <span className="h-3 w-3 translate-y-[3px] rounded-full" style={{ backgroundColor: HERO_CTA }} aria-hidden="true" />}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>
          <div className="h-[100dvh]" style={{ backgroundColor: "rgba(13,34,54,0.28)" }} onClick={() => setMenuOpen(false)} aria-hidden="true" />
        </div>
      </div>

      {/* key: każda strona to osobne drzewo — sekcje montują się od nowa (reveal-on-scroll, efekty hero) */}
      {/* overflow-x: clip — nic (zejście linii taśmy, zdjęcia wokół niego, pasy na całą szerokość) nie poszerza strony w bok;
          clip, nie hidden, żeby przyklejone sekcje dalej działały */}
      {/* Paleta Main (2026-10-19): sekcje wspólne z wersją 2 (alt/*) dostają kolory Main — granatowy tekst, niebieskawa szarość,
          jeden jasny błękit i jedna ciepła biel na granacie, chłodne linie. */}
      <main key={loc.path} className="overflow-x-clip" style={MAIN_PALETTE}>
      {Page ? (
        <Page />
      ) : (
      <>
      {/* Wrapper daje hero dodatkową wysokość przewijania, podczas której hero stoi (sticky):
          najpierw koło się rozlewa, potem na jego kolorze pojawia się arkusz "Moje podejście".
          id="start" jest tu, a nie na przypiętej sekcji — kotwica na elemencie sticky nie przewija w trakcie przypięcia. */}
      <div id="start" ref={heroWrapRef} className={reducedMotion || !HERO_PIN ? "relative" : "relative lg:h-[193dvh]"}>
        {/* Kotwica dla "Poznaj moje podejście" / "Przewiń": na desktopie ląduje dokładnie w momencie,
            gdy koło zalało ekran i pojawił się arkusz (TEXT_IN_END); na mobile — tuż pod hero, na sekcji z arkuszem. */}
        {!reducedMotion && HERO_PIN && <div id="wyroznia" aria-hidden="true" className="pointer-events-none absolute top-full h-px w-px lg:top-[115dvh]" />}
        {HERO_PHOTO ? (
          <FullBleed LinkAs={Link} />
        ) : (
        <section className={`relative overflow-hidden [@media(min-width:1645px)]:[--hx-r:3vw] [@media(min-width:2048px)]:[--hf:min(100vw,2600px)] [@media(min-width:2048px)]:[--hx-l:calc((100vw-var(--hf))/2+var(--hf)*0.07)] [@media(min-width:2048px)]:[--hx-r:var(--hx-l)] hd:min-h-[100dvh] [@media(min-width:2048px)_and_(min-aspect-ratio:5/4)]:min-h-0 ph:flex ph:flex-col tab:grid tab:min-h-[100svh] tab:[--hw:min(100vw,calc(114svh-125px),max(1040px,80svh),var(--hwfit,9999px))] tab:[--hc:var(--hcfit,min(50vw+var(--hw)*0.44,100vw-var(--hw)*0.22))] [@media(min-width:600px)_and_(max-width:767px)]:min-h-[max(100svh,calc(var(--htb,0px)+16px+var(--hw)*0.822))] tab:grid-cols-[minmax(0,1.25fr)_minmax(0,1fr)] tab:grid-rows-[auto_1fr] tab:items-center hd:flex hd:flex-col ${HERO_PIN ? "hd:sticky hd:top-0" : ""}`} style={{ backgroundColor: "#ffffff", ...(heroH && isDesktop ? { minHeight: heroH } : null) }}>
          {/* Kopia: miękkie przejście do sekcji z arkuszem — dolna część hero (kropki, koło i zdjęcie) przechodzi
              w jasny błękit sekcji. Nad zdjęciem (z-[19]), pod tekstem i chipami (z-20), więc te zostają ostre. */}
          {!HERO_PIN && (
            <div
              className="pointer-events-none absolute inset-x-0 bottom-0 z-[19] hidden h-[38%] hd:block"
              style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.6) 45%, #ffffff 100%)" }}
              aria-hidden="true"
            />
          )}

          {/* Spacer — rezerwuje miejsce pod nawigację nachodzącą na hero */}
          <div className="w-full ph:order-[-2] tab:col-span-2 hd:shrink-0" style={navHeight ? { height: navHeight } : undefined} aria-hidden="true" />

          {/* z-20 na całym kontenerze (nie tylko na dzieciach): gdy przy gaśnięciu opacity < 1 tworzy kontekst stosu,
              treść dalej leży nad kołem i zdjęciem — bez nagłego "połknięcia" słów i bez martwych CTA. */}
          <div ref={fadeRef(0)} className="relative z-20 w-full px-6 tab:col-span-2 tab:row-start-2 tab:self-start tab:pr-2 tab:pt-[9svh] tab:pb-20 tab:pl-10 hd:flex hd:flex-1 hd:flex-col hd:px-0 hd:pl-[var(--hx-l,var(--gx))]! hero-copy">
            <div
              className={`stagger-children relative max-w-3xl pt-2 pb-0 ph:flex ph:min-h-[min(calc(100svh-var(--nav-h,72px)-388px),480px)] ph:flex-col hd:py-0 hd:pt-[9vh] [@media(min-width:1024px)_and_(max-height:800px)]:pt-[6vh] ${introReady ? "" : "[&>*]:[transform:translateY(12px)]! [&>*]:opacity-0!"}`}
            >
              {/* Zatwierdzone hasło w całości w jednym h1; jeden kolor (2026-10-14). */}
              <h1
                tabIndex={-1}
                className="font-urbanist text-[40px] leading-[1.2] font-bold tracking-tight text-balance outline-none sm:text-[52px] tab:max-w-[9em] tab:text-[min(7.2vw,8.4svh,max(4.6rem,5.2svh))] hd:max-w-[9em] hd:text-[68px] hdxl:max-w-none hdxl:text-[76px] hd2xl:text-[80px]"
                style={{ color: INK }}
              >
                {/* Tablet: „Ostatni dietetyk,” zawsze w jednej linii (bez osamotnionych słów). */}
                <span className="tab:whitespace-nowrap">Ostatni dietetyk,</span> którego będziesz potrzebować
              </h1>
              {/* Telefon (2026-10-19): podtytuł pod hasłem — krótsza wersja akapitu z komputera. */}
              <p className="font-urbanist mt-4 text-[16px] leading-[1.6] tab:mt-6 tab:max-w-[25rem] tab:text-[20px] hd:hidden" style={{ color: MUTED }}>
                {nbsp("Pracuję 1:1 z osobami, które chcą poprawić zdrowie i sposób odżywiania, bez skrajnych diet i rozwiązań nie do utrzymania.")}
              </p>
              <p className="font-urbanist mt-8 hidden max-w-[36rem] text-[20px] leading-[1.6] hd:block [@media(min-width:1024px)_and_(max-width:1279px)]:max-w-[27rem]" style={{ color: MUTED }}>
                {nbsp("Pracuję 1:1 z osobami, które chcą poprawić zdrowie, sposób odżywiania lub masę ciała bez kolejnych skrajnych diet, przypadkowych eliminacji i rozwiązań, których nie da się utrzymać w normalnym życiu.")}
              </p>
              <div ref={inertRef(0)} className="mt-8 flex flex-wrap items-center gap-2 ph:mt-auto ph:pt-8 tab:mt-10 tab:gap-2 hd:mt-10 hd:gap-6">
                {/* Komentarz (2026-10-31): „Zarezerwuj miejsce” → formularz na Kontakcie, obok drugi przycisk „Szczegóły współpracy” → Oferta. */}
                <Link
                  to="/kontakt#formularz"
                  className={`font-urbanist inline-flex h-14 items-center justify-center rounded-full border-2 px-8 text-[16px] font-semibold ph:w-full hd:h-[64px] hd:px-10 hd:text-[20px] whitespace-nowrap transition hover:opacity-90 ${FOCUS}`}
                  style={{ backgroundColor: CTA_BG, borderColor: CTA_BG, color: CTA_TEXT }}
                >
                  Zarezerwuj miejsce
                </Link>
                <Link
                  to="/oferta"
                  className={`font-urbanist inline-flex h-14 items-center justify-center rounded-full border-2 px-8 text-[16px] font-semibold ph:w-full hd:h-[64px] hd:px-10 hd:text-[20px] whitespace-nowrap transition-colors hover:bg-[#0d2236]/[0.05] ${FOCUS}`}
                  style={{ borderColor: "#d5dde6", color: INK }}
                >
                  Szczegóły współpracy
                </Link>
              </div>
              {/* Komentarz (2026-11-03, audyt P2): „Zarezerwuj miejsce” to zapis na listę oczekujących — dopowiedziane od razu. */}
              <p className="font-urbanist mt-3 text-[16px]" style={{ color: MUTED }}>
                {nbsp("Zgłoszenie to zapis na listę oczekujących, bez zobowiązań.")}
              </p>
            </div>

            {/* Pasek informacji + wskaźnik przewijania — dolna lewa część ekranu */}
            <div
              ref={inertRef(1)}
              className="pop-in relative mt-10 flex flex-wrap items-center gap-x-6 gap-y-4 pb-4 nothd:hidden hd:mt-auto hd:max-w-[calc(25vw+220px)] hd:pt-10 hd:pb-8 [@media(min-width:1024px)_and_(max-height:900px)]:pt-6 [@media(min-width:1024px)_and_(max-height:900px)]:pb-6"
              style={{ animationDelay: introDelay(INTRO_READY_MS - 150) }}
            >
              <div className="flex gap-2 nothd:-mx-6 nothd:overflow-x-auto nothd:px-6 nothd:[scrollbar-width:none] hd:flex-wrap">
                {TRUST_CHIPS.map((chip) => (
                  // Komentarz (2026-11-02): plakietki tylko informują — bez linku do podstron i bez hovera.
                  <span
                    key={chip.label}
                    className="font-urbanist rounded-full border border-[#e0e8f0] bg-white/80 px-4 py-2 text-[16px] font-medium whitespace-nowrap text-[#0d2236]"
                  >
                    {chip.label}
                  </span>
                ))}
              </div>
              <a href="#wyroznia" onClick={scrollToApproach} className={`font-urbanist hidden items-center gap-2 rounded-md text-[16px] font-medium hd:flex ${FOCUS}`} style={{ color: MUTED }}>
                <span className="flex h-9 w-6 justify-center rounded-full border-[1.5px]" style={{ borderColor: "#d5dde6" }}>
                  <span className="animate-scroll-cue mt-2 h-2 w-1 rounded-full" style={{ backgroundColor: ACCENT }} />
                </span>
                Przewiń
              </a>
            </div>
          </div>

          {/* hd:pointer-events-none: warstwa zdjęcia nie jest interaktywna i nie może przechwytywać kliknięć CTA
              (dzieci, które mają być klikalne — dymek i chip mediów — mają pointer-events-auto). */}
          <div className="relative mt-2 flex justify-center px-6 pb-0 ph:order-[-1] nothd:overflow-hidden tab:pointer-events-none tab:absolute tab:inset-0 tab:mt-0 tab:block tab:px-0 hd:pointer-events-none hd:absolute hd:inset-0 hd:mt-0 hd:block hd:px-0 hd:pb-0">
            {/* Telefon (2026-10-19): dół koła i postaci rozpływa się w biel na całej szerokości — koło jest niżej niż zdjęcie,
                więc jego dolny łuk jest ucięty krawędzią i przykryty tym gradientem, a nie wystaje pod postacią. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] h-28 nph:hidden" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0), #ffffff 85%)" }} />
            {/* Tablet: długie, łagodne zanikanie dołu postaci w biel. */}
            <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 z-[15] hidden h-[34%] tab:block" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0) 0%, rgba(255,255,255,0.18) 25%, rgba(255,255,255,0.5) 50%, rgba(255,255,255,0.82) 72%, #ffffff 92%)" }} />
            {/* Układ tabletu na szerokich oknach (≥1100 px, np. 1422×1222): granatowy dymek jak na komputerze, w wolnym miejscu
                między tekstem a głową (głowa: --hc − 0,11·--hw; góra ramki zdjęcia: 100svh − 0,879·--hw). */}
            <RuleBubble ref={tabBubbleRef} className="pop-in pointer-events-auto absolute z-30 hidden w-[296px] tabwide:block tabwide:left-[calc(var(--hc)-var(--hw)*0.11-315px)] tabwide:top-[calc(100svh-var(--hw)*0.879*0.86)]" style={{ transformOrigin: "right center", animationDelay: introDelay(INTRO_READY_MS) }} ruleIndex={ruleIndex} setRuleIndex={setRuleIndex} setBubblePaused={setBubblePaused} />
            {/* A (telefon): dymek z zasadą przy postaci — twarz i „głos” Sebastiana od pierwszego ekranu. */}
            <div ref={whiteBubbleRef} className="absolute bottom-6 left-4 z-30 w-[62%] max-w-[260px] tab:bottom-[12%] tab:left-[calc(var(--hc)-var(--hw)*0.44-120px)] tab:w-[252px] hd:hidden">
              <div className="rounded-2xl border bg-white/95 px-4 py-4 backdrop-blur-sm" style={{ borderColor: "#e0e8f0", boxShadow: "0 2px 6px rgba(2,48,85,0.06), 0 10px 24px -10px rgba(2,48,85,0.22)" }}>
                <p key={ruleIndex} className="bubble-text-in font-urbanist min-h-[2.8em] text-[16px] leading-[1.4] font-medium" style={{ color: INK }}>
                  „{RULES[ruleIndex]}”
                </p>
                <p className="font-urbanist mt-2 text-[12px] font-medium" style={{ color: MUTED }}>{content.hero.name}</p>
              </div>
            </div>
            {/* Telefon (2026-10-19): jasne koło za postacią jak na komputerze — zdjęcie nie wisi w pustej bieli. */}
            <div aria-hidden="true" className="pointer-events-none absolute top-[60%] left-1/2 aspect-square w-[min(80vw,316px)] -translate-x-1/2 -translate-y-1/2 rounded-full nph:hidden" style={{ background: "radial-gradient(circle at 50% 35%, #ffffff 0%, #eef2f6 58%, #e0e8f0 100%)" }} />
            {/* Scena za postacią: fale dźwięku od mikrofonu POD kołem (rozlewające się koło je przykrywa)
                + jasne, granatowo-szare koło skalowane przy scrollu (gradient koła z Hero - 9) */}
            <div aria-hidden="true" className={`pointer-events-none absolute hidden hd:block ${PHOTO_BOX} hero-photo`}>
              <div ref={fadeRef(1)} className="absolute inset-0">
                <div className="intro-fade absolute inset-0">
                  {[0, 6].map((offset) => (
                    <div
                      key={offset}
                      className="sound-ring absolute top-[49%] left-[61%] aspect-square w-[150%] rounded-full"
                      style={{ border: `1px solid ${ACCENT}`, animationDelay: `${-offset}s` }}
                    />
                  ))}
                </div>
              </div>
              <div
                ref={discScaleRef}
                className="absolute top-[49%] left-[61%] aspect-square w-[72%]"
                style={{ transform: "translate(-50%, -50%)" }}
              >
                <div
                  className="stage-disc-pop h-full w-full rounded-full"
                  style={{
                    background: "radial-gradient(circle at 50% 35%, #ffffff 0%, #eef2f6 58%, #e0e8f0 100%)",
                    animationDelay: introDelay(INTRO_READY_MS - 350),
                  }}
                />
                <div ref={floodRef} className="absolute inset-0 rounded-full" style={{ backgroundColor: FLOOD, opacity: 0 }} />
              </div>
            </div>

            <div ref={fadeRef(2)} className={`relative h-[276px] w-[376px] overflow-hidden sm:h-[460px] sm:w-[504px] tab:absolute tab:bottom-0 tab:left-[calc(var(--hc)-var(--hw)*0.65)] tab:aspect-[1456/1280] tab:overflow-visible tab:h-auto tab:w-[var(--hw)] ${PHOTO_BOX} hero-photo`}>
              {/* Tablet: jasne koło za głową, liczone od ramki zdjęcia. */}
              <div aria-hidden="true" className="pointer-events-none absolute top-[34%] left-[62%] hidden aspect-square w-[84%] -translate-x-1/2 -translate-y-1/2 rounded-full tab:block" style={{ background: "radial-gradient(circle at 50% 38%, #f6f8fb 0%, #eaf0f5 55%, #dde6ef 100%)" }} />
              {/* origin-top: powolne przybliżenie rośnie w dół i na boki, więc głowa nie podjeżdża pod nawigację */}
              <img
                src={asset("/photos/hero-figma.png")}
                alt={content.hero.name}
                className="animate-ken-burns absolute inset-0 h-full w-full origin-top object-cover object-top"
              />
              {/* Telefon: miękkie przejście dołu zdjęcia w biel zamiast ostrego cięcia na krawędzi sekcji */}
              <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-0 h-20 nph:hidden" style={{ background: "linear-gradient(to bottom, rgba(255,255,255,0), #ffffff)" }} />
            </div>

            {/* Nakładki współgrające z postacią — tylko na dużych ekranach, gdzie nie nachodzą na tekst */}
            <div ref={fadeRef(3)} className={`pointer-events-none absolute z-20 hidden hd:block ${PHOTO_BOX} hero-photo`}>
              <RuleBubble ref={inertRef(2)} className="hero-bubble-only pop-in pointer-events-auto absolute top-[15%] right-[57%] w-[332px] [@media(max-height:1112px)]:right-[52%] [@media(max-height:1112px)]:w-[296px] [@media(max-width:1859px)]:right-[52%] [@media(max-width:1859px)]:w-[296px] hero-bubble" style={{ transformOrigin: "right center", animationDelay: introDelay(INTRO_READY_MS) }} ruleIndex={ruleIndex} setRuleIndex={setRuleIndex} setBubblePaused={setBubblePaused} />

              {/* Chip „Konferencje, podcasty, media” usunięty 2026-10-22 (feedback). */}
            </div>
          </div>

          {/* Arkusz "Moje podejście" na zalanym kolorze koła — pojawia się, gdy koło pokryje ekran (tylko desktop). */}
          {!reducedMotion && HERO_PIN && (
            <div ref={fillOverlayRef} className="pointer-events-none absolute inset-0 z-30 hidden items-center hd:flex" style={{ opacity: 0 }}>
              <ApproachDocument apiRef={approachApiRef} />
            </div>
          )}
          {/* Zapowiedź następnej sekcji: „…abyśmy mogli ustalić:” wystaje u dołu ekranu, gdy odhacza się notes. Stoi dokładnie
              tam, gdzie po odpięciu znajdzie się prawdziwy nagłówek sekcji (nachodzi 13dvh + pt-12), więc przejście jest bez skoku. */}
          {!reducedMotion && HERO_PIN && (
            <div ref={peekRef} className="pointer-events-none absolute inset-x-0 top-[calc(87dvh+48px)] z-30 hidden px-[5vw] hd:block" style={{ opacity: 0 }} aria-hidden="true">
              <p className="font-urbanist mx-auto w-full max-w-[1480px] text-[36px] leading-[1.3] font-bold tracking-[-0.02em]" style={{ color: INK }}>
                …abyśmy mogli ustalić:
              </p>
            </div>
          )}
        </section>
        )}
      </div>

      {/* Pierwsza sekcja pod hero (2026-10-13): arkusz „Wspólnie przeanalizujemy…” przeniesiony z kopii 2 (Main49) w miejsce
          sekcji „Dlaczego „ostatni”?” (usunięta). */}
      {reducedMotion || !HERO_PIN ? (
        <ApproachSection id="wyroznia" Visual={ApproachDocument} pinned={HERO_PIN} />
      ) : (
        !isDesktop && <ApproachSection Visual={ApproachDocument} />
      )}
      {/* „…abyśmy mogli ustalić:” pod arkuszem (jak w Main49), na białym tle. */}
      <OutcomesSection />
      {/* Wspólne tło od drogi „Jak pomagam?” do warstw: subtelny gradient z miękkich, bardzo jasnych plam błękitu koła,
          szałwii i terakoty (pozycje liczone od góry w vh — kurczenie warstw na dole ich nie przesuwa); sekcje po drodze
          są przezroczyste. */}
      <div style={{ backgroundColor: "#ffffff", backgroundImage: `linear-gradient(to bottom, transparent calc(100% - 70vh), #ffffff), ${GRADIENT_BG}` }}>
      <RoadAndTrack />
      {/* Cztery filary jak w „Main – poprzedni” (2026-10-14): po drodze „Jak pomagam?” i taśmie „Jak pracujemy?”,
          z kreską schodzącą do filarów; 35dvh odstępu, żeby taśma była jeszcze widoczna, gdy filary wjeżdżają. */}
      {/* feedback v2: odstęp nad filarami 6dvh zamiast 35dvh — po usunięciu falistej linii zostawało ok. 540 px pustej bieli. */}
      {/* Main (2026-10-29): większy odstęp nad filarami (16dvh) po zamianie przypiętej taśmy na pasek kart. */}
      <div className="lg:pt-[16dvh]">
        {/* Telefon (2026-10-19): łagodne przejście tła strony w kolor sekcji filarów — bez ostrej krawędzi nad „Czterema filarami”. */}
        <div aria-hidden="true" className="h-28 lg:hidden" style={{ background: "linear-gradient(to bottom, rgba(245,247,249,0), #f5f7f9)" }} />
        <OutcomesWithPillars urbanist bare roomyBottom />
      </div>
      </div>
      {/* Kopia 2 (2026-10-14): nowa kolejność po „Jak pracujemy?” — bez „Czterech filarów” (powtarzały drogę „Jak pomagam?”);
          dowód → filozofia → oferta → Instagram → O mnie → stopka. */}
      <div id="sekcja-1" tabIndex={-1} className="font-urbanist text-ink outline-none">
        {/* Pas Instagrama nad „W pracy łączę trzy rzeczy” (2026-10-14) — białe tło, jak sąsiednie sekcje. */}
        <LogoMarquee />
        <PillarsLayers />
        <VariantsSection />
        {/* Opinie tuż nad „Kilka słów ode mnie” (2026-10-14) */}
        <div className="contents" style={{ "--color-navy": "#061b2e" }}>
          {/* Pas Instagrama na dole opinii — próba z 2026-10-14 cofnięta; pas stoi nad „W pracy łączę trzy rzeczy”, jak w „Main – poprzedni”. */}
          <TestimonialsSection rounded mainType cardBg="rgba(22,64,99,0.85)" />
        </div>
        {/* Przedostatnia (2026-10-14): ręce ze zdjęcia znów opierają się o krawędź stopki. */}
        <AboutSection mainType />
        <div className="contents" style={{ "--color-navy": "#061b2e" }}>
          <Footer mainType link={Link} />
        </div>
      </div>


      </>
      )}
      </main>

      {/* Intro ładowania: granatowy pierścień-talerz wokół logo na ciepłej bieli (krótsze tempo niż w Main) */}
      {/* Komentarz (2026-11-03): ekran ładowania „Słowa” (Analiza. Priorytety. Samodzielność.) zamiast pierścienia — szkic
          scratch/loader/r01.html #v3. */}
      {!reducedMotion && <WordsLoader />}
    </div>
    </RouterContext.Provider>
  );
}
