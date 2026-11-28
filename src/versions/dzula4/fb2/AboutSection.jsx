// Kopia fb2/AboutSection.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { briefContent as content } from "./data/content-brief";

// Tekst skierowany do klienta — przeredagowany z about.text1/text2 z briefu (fakty bez zmian), do akceptacji klienta.
const PARAGRAPHS = [
  "Wiem, że dieta mogła do tej pory wyglądać jak coś nie do zrobienia: sztywna rozpiska, lista zakazów i poczucie, że wystarczy jeden gorszy tydzień, żeby wszystko się posypało. Sam przez to przechodziłem. Zmagałem się z otyłością i trudną relacją z jedzeniem, więc wiem, że nie chodzi tylko o wiedzę o kaloriach i silną wolę.",
  "Dziś jestem dietetykiem klinicznym, absolwentem Pomorskiego Uniwersytetu Medycznego w Szczecinie. Zanim cokolwiek zaproponuję, patrzę na całą Twoją sytuację: wyniki badań, objawy, leki, sen i to, jak naprawdę wygląda Twój dzień. Sam lubię dobrze zjeść i podróżować, dlatego plan ma pasować do Twojego życia, a nie odwrotnie.",
];

// Portret wycięty z tła (czarno-biały), przycięty do sylwetki — ręce opierają się o krawędź stopki.
// Main (2026-10-29): zdjęcie od Sebastiana „nowastopka3” (sesja 2026-10, zwężone proporcje), czarno-białe, przycięte do sylwetki.
// Zdjęcie schodzi na stopkę o 11,7% szerokości — łokcie stykają się z jej górną krawędzią (postać się o nią opiera).
const PHOTO = `${import.meta.env.BASE_URL}photos/portret-stopka3-bw.webp`;

// mainType (MAIN, 2026-10-14): nagłówek jako chip jak „Jak pomagam?” zamiast Bebas Neue.
// mainType na telefonie (2026-10-19): najpierw tekst, pod nim zdjęcie w skali hero (do 300 px), które opiera się o stopkę — jak na komputerze.
// mainType na tablecie (2026-10-19): tekst na całą szerokość, pod nim zdjęcie (lewa kolumna, oparte o stopkę) i podpis (prawa).
// onLine (MAIN – kopia 2, 2026-10-14): sekcja nie stoi nad stopką — zdjęcie opiera się o cienką linię na dole sekcji zamiast nachodzić na następną.
export default function AboutSection({ mainType = false, onLine = false }) {
  return (
    <section id="o-mnie" aria-labelledby="o-mnie-title" className={`relative z-10 bg-white ${onLine ? "border-b border-[#e0e8f0]" : ""}`}>
      <div className={`mx-auto grid max-w-[1400px] items-end gap-10 px-6 lg:max-w-[var(--gx-maxw,1400px)] lg:px-[var(--gx,2.5rem)] ${mainType ? "pt-20" : "pt-28"} md:grid-cols-[7fr_5fr] md:gap-16 md:px-10 md:pt-44 short:grid-cols-[22rem_1fr] short:gap-16 short:pt-10 ${mainType ? "md:max-lg:grid-cols-[1.1fr_1fr] md:max-lg:gap-x-10 md:max-lg:gap-y-0 md:max-lg:pt-32" : ""}`}>
        {/* Dolna ręka opiera się o stopkę: zaokrąglony spód rękawa (ok. 5% wysokości zdjęcia) wchodzi na stopkę.
            Sekcja ma z-10, więc zdjęcie leży nad stopką. */}
        <div className={`mx-auto w-full max-w-lg md:mx-0 md:max-w-none short:flex short:justify-end ${mainType ? "max-md:order-2 max-md:max-w-[300px] md:max-lg:col-start-1 md:max-lg:row-start-2 md:max-lg:mt-12 md:max-lg:max-w-[400px]" : ""}`}>
          <img src={PHOTO} alt={`${content.footer.name}, ${content.footer.title}`} width="1400" height="1239" className={`${onLine ? "" : "-mb-[11.7%] short:-mb-[5.8vh]"} block h-auto w-full short:h-[calc(100dvh-22rem)] short:w-auto`} />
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
