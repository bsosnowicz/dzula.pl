// Kopia fb2/AboutSection.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { briefContent as content } from "./data/content-brief";

// Tekst skierowany do klienta — przeredagowany z about.text1/text2 z briefu (fakty bez zmian), do akceptacji klienta.
const PARAGRAPHS = [
  "Wiem, że dieta mogła do tej pory wyglądać jak coś nie do zrobienia: sztywna rozpiska, lista zakazów i poczucie, że wystarczy jeden gorszy tydzień, żeby wszystko się posypało. Sam przez to przechodziłem. Zmagałem się z otyłością i trudną relacją z jedzeniem, więc wiem, że nie chodzi tylko o wiedzę o kaloriach i silną wolę.",
  "Dziś jestem dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie. Zanim cokolwiek zaproponuję, patrzę na całą Twoją sytuację: wyniki badań, objawy, leki, sen i to, jak naprawdę wygląda Twój dzień. Sam lubię dobrze zjeść i podróżować, dlatego plan ma pasować do Twojego życia, a nie odwrotnie.",
];

// Portret wycięty z tła (czarno-biały), przycięty do sylwetki — ręce opierają się o krawędź stopki.
// Main (2026-10-29): zdjęcie od Sebastiana „nowastopka3” (sesja 2026-10, zwężone proporcje), czarno-białe, przycięte do sylwetki.
// 2026-12-09: ściana dosztukowana po lewej (rozciągnięty pas ściany), więc szare tło sięga lewego marginesu, a postać jest
// mniejsza niż wcześniej (ok. 86% szerokości kolumny). Na stopkę wchodzi dolne 19,3% szerokości zdjęcia.
// Zdjęcie schodzi na stopkę o 11,7% szerokości — łokcie stykają się z jej górną krawędzią (postać się o nią opiera).
// 2026-12-09: nowe zdjęcie od Sebastiana (ręce na stole), czarno-białe; ściana przemalowana na jasną chłodną szarość jak w Hero 2
// i miękko gasnąca w prawo. Wycięcie (2026-12-15): maska z modelu BiRefNet (rembg) jako kształt + odtworzona czysta ściana za postacią (różnica obrazu i ściany daje miękkie
// krawędzie włosów, rękawów i palców), ręcznie obrysowane ucho i prześwity pod pachami. Pod linią stołu zostały tylko ręce.
// 2026-12-16: postać podmieniona na wycięcie z Figmy (P&O Main File, node 974:694), złożone na tej samej ścianie (pas + górny
// wiersz), łokcie na linii stołu jak wcześniej.
// Poprzednie: portret-stopka3-bw.webp (zachodziło 11,7%).
const PHOTO = `${import.meta.env.BASE_URL}photos/portret-o-mnie-2026-12-15.png`;
// Pas 2 px z lewej krawędzi zdjęcia (ta sama ściana i ten sam profil zanikania u góry i przy stole), rozciągnięty od zdjęcia
// do lewej krawędzi ekranu — szare tło wypełnia też lewy margines (2026-12-09). Main ma overflow-x: clip, więc nic nie wystaje.
const PHOTO_EDGE = `${import.meta.env.BASE_URL}photos/portret-o-mnie-2026-12-15-pas.png`;
// Górny wiersz zdjęcia (z tym samym zanikaniem w prawo), rozciągnięty w górę do górnej krawędzi sekcji; róg nad paskiem z lewej
// ma kolor ściany. Tylko od lg (zdjęcie obok tekstu) — niżej tekst stoi nad zdjęciem, więc tam zdjęcie łagodnie gaśnie u góry.
const PHOTO_TOP = `${import.meta.env.BASE_URL}photos/portret-o-mnie-2026-12-15-gora.png`;
const WALL = "#e8ebef";
// Zanikanie u góry poniżej lg (na zdjęciu i pasku z lewej), zamiast wypełnienia do góry sekcji.
const TOP_FADE = "max-lg:[mask-image:linear-gradient(to_bottom,transparent,#000_17%)]";

// mainType (MAIN, 2026-10-14): nagłówek jako chip jak „Jak pomagam?” zamiast Bebas Neue.
// mainType na telefonie (2026-10-19): najpierw tekst, pod nim zdjęcie w skali hero (do 300 px), które opiera się o stopkę — jak na komputerze.
// mainType na tablecie (2026-10-19): tekst na całą szerokość, pod nim zdjęcie (lewa kolumna, oparte o stopkę) i podpis (prawa).
// onLine (MAIN – kopia 2, 2026-10-14): sekcja nie stoi nad stopką — zdjęcie opiera się o cienką linię na dole sekcji zamiast nachodzić na następną.
export default function AboutSection({ mainType = false, onLine = false }) {
  return (
    // clip-path przycina tylko u góry: ściana nie wchodzi na sekcję wyżej, a ręce dalej wychodzą na stopkę.
    <section id="o-mnie" aria-labelledby="o-mnie-title" className={`relative z-10 bg-white ${onLine ? "border-b border-[#e0e8f0]" : ""}`} style={{ clipPath: "inset(0 -100vw -100vh -100vw)" }}>
      <div className={`mx-auto grid max-w-[1400px] items-end gap-10 px-6 lg:max-w-[var(--gx-maxw,1400px)] lg:px-[var(--gx,2.5rem)] ${mainType ? "pt-20" : "pt-28"} md:grid-cols-[7fr_5fr] md:gap-16 md:px-10 md:pt-44 short:grid-cols-[22rem_1fr] short:gap-16 short:pt-10 ${mainType ? "md:max-lg:grid-cols-[1.1fr_1fr] md:max-lg:gap-x-10 md:max-lg:gap-y-0 md:max-lg:pt-32" : ""}`}>
        {/* Dolna ręka opiera się o stopkę: zaokrąglony spód rękawa (ok. 5% wysokości zdjęcia) wchodzi na stopkę.
            Sekcja ma z-10, więc zdjęcie leży nad stopką. */}
        <div className={`relative mx-auto w-full max-w-lg md:mx-0 md:max-w-none short:flex short:justify-end ${mainType ? "max-md:order-2 max-md:mx-0 max-md:max-w-none md:max-lg:col-start-1 md:max-lg:row-start-2 md:max-lg:mt-12 md:max-lg:max-w-[465px]" : ""}`}>
          {/* Feedback (2026-12-09): za portretem subtelne, mocno rozmyte plamy błękitu i terakoty — jak miękkie tło „Jak pomagam” (GRADIENT_BG).
              Kończą się na dole sekcji, więc nie wchodzą na stopkę. */}
          <div aria-hidden="true" className="pointer-events-none absolute -inset-x-[12%] -top-[10%] bottom-0" style={{ background: "radial-gradient(ellipse 60% 55% at 32% 36%, rgba(84,150,225,0.16), transparent 70%), radial-gradient(ellipse 55% 50% at 72% 62%, rgba(229,104,59,0.12), transparent 70%)", filter: "blur(48px)" }} />
          <div className={`${onLine ? "" : "-mb-[19.3%] short:-mb-[calc((100dvh-22rem)*0.208)]"} relative`}>
            <div aria-hidden="true" className={`pointer-events-none absolute inset-y-0 right-full w-screen ${TOP_FADE}`} style={{ backgroundImage: `url(${PHOTO_EDGE})`, backgroundSize: "100% 100%" }} />
            <div aria-hidden="true" className="pointer-events-none absolute bottom-full left-0 hidden h-[200vh] w-full lg:block" style={{ backgroundImage: `url(${PHOTO_TOP})`, backgroundSize: "100% 100%" }} />
            <div aria-hidden="true" className="pointer-events-none absolute right-full bottom-full hidden h-[200vh] w-screen lg:block" style={{ backgroundColor: WALL }} />
            <img src={PHOTO} alt={`${content.footer.name}, ${content.footer.title}`} width="1400" height="1300" className={`relative block h-auto w-full short:h-[calc(100dvh-22rem)] short:w-auto ${TOP_FADE}`} />
          </div>
        </div>
        <div className={`max-w-xl self-center pb-16 md:pb-28 short:max-w-3xl short:pb-6 ${mainType ? "max-md:order-1 max-md:pb-0 md:max-lg:contents" : ""}`}>
          <div className={mainType ? "md:max-lg:col-span-2 md:max-lg:row-start-1 md:max-lg:max-w-[40rem]" : ""}>
            <h2 id="o-mnie-title" className={mainType ? "inline-flex rounded-full border border-[var(--chip-line,#e0e8f0)] bg-white px-4 py-2 text-[16px] font-medium whitespace-nowrap text-[#0d2236]" : "font-display text-[32px] leading-none tracking-[0.02em] text-accent short:text-[28px]"}>
              Kilka słów ode mnie
            </h2>
            {PARAGRAPHS.map((text, i) => (
              <p key={i} className={`${i ? "mt-4" : "mt-4"} text-[20px] leading-[1.65] text-ink short:text-[16px] short:leading-[1.6] ${mainType ? "max-lg:text-[16px]" : ""}`}>
                {text}
              </p>
            ))}
          </div>
          <div className={mainType ? "md:max-lg:col-start-2 md:max-lg:row-start-2 md:max-lg:self-center md:max-lg:pb-20" : ""}>
            <img src={`${import.meta.env.BASE_URL}brand/podpis.webp`} alt={`Podpis: ${content.footer.name}`} width="900" height="259" className="mt-8 h-auto w-56 short:mt-4 short:w-32" />
            <p className="mt-2 text-[16px] text-muted">
              {content.footer.name}, {content.footer.title}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
