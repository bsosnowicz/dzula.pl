// MAIN DZULA poprawki (2026-10-26): „O mnie” skopiowane z „Main – nakładka” (src/versions/x16d/nakladka.jsx, OMniePage),
// bez efektu nakładki — hero nie jest przyklejone ani nie przygasa, treść nie wjeżdża na nie jako karta, tylko strona
// przewija się normalnie. Zmiany tutaj nie dotykają Main115.
import { useEffect, useRef, useState } from "react";
import { ACCENT, ANCHOR, CREAM, DOT_BG, FLOOD, INK, MUTED, NAV_PAD, SKY, WRAP_X, nbsp, scrollParent, useEntered } from "./heroes/tokens";
import { ABOUT, CTA, LEADS, MEDIA_PHOTOS, PHOTO, SPEAK, TITLES } from "./x16/data";
import { Doodle } from "./heroes/common";
import { Btn, Check } from "./x16/shared";
import { BODY, H2, H3, HERO_H1, HERO_H1_SIZE } from "./x16/styles";

const ON_DARK = "rgba(250,248,244,0.8)";
const SECTION = `${WRAP_X} ${ANCHOR} py-24 lg:py-32 xl:py-40`; // 2026-10-30: jak na Ofercie (było py-20 lg:py-28)

function PageWrap({ children }) {
  return (
    <div className="font-urbanist bg-white" style={{ color: INK }}>
      {children}
    </div>
  );
}

// Hero (MAIN DZULA poprawki, 2026-10-28 — przywrócone): tytuł, pod nim lead i jeden przycisk, po prawej odręczny kompas
// rysowany przy wejściu. Bez przyklejenia i przygasania z „Nakładki”, bez ścieżki „Start • …”.
function Hero({ Link, delay, title, lead, side }) {
  const on = useEntered(delay + 0.1);
  return (
    <section className={`${WRAP_X} pb-6 lg:pb-16`} style={{ ...DOT_BG, ...NAV_PAD }}>
      <div className={`grid gap-12 ${side ? "lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-center lg:gap-[5vw]" : ""}`} style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: "opacity 1s, transform 1.1s cubic-bezier(0.22,1,0.36,1)" }}>
        <div>
          <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE}`}>
            {nbsp(title)}
          </h1>
          <p className={`${BODY} mt-8 max-w-[36rem]`} style={{ color: MUTED }}>
            {nbsp(lead)}
          </p>
          <div className="mt-10 flex flex-wrap gap-4 lg:gap-4">
            {/* Komentarz Sebastiana (2026-10-28): ten sam odnośnik, ale napis „Szczegóły współpracy” — samo „Dołącz do listy
                oczekujących” w tym miejscu nie mówiło, o jaką listę chodzi. */}
            <Btn Link={Link} to="/kontakt#formularz">
              Szczegóły współpracy
            </Btn>
          </div>
        </div>
        {side && <div>{typeof side === "function" ? side(on) : side}</div>}
      </div>
    </section>
  );
}

// Treść pod hero — zwykła biała część strony (w „Nakładce” była kartą wjeżdżającą na przyklejone hero).
function Sheet({ children }) {
  return <div className="bg-white">{children}</div>;
}

// Sekcja: tytuł, pod nim treść na pełną szerokość (MAIN DZULA poprawki: bez zdania obok tytułu — jak w innych sekcjach).
function Block({ id, labelId, title, children, label }) {
  return (
    <section id={id} aria-labelledby={labelId} aria-label={label} className={SECTION}>
      {title && (
        <h2 id={labelId} tabIndex={-1} data-anchor-focus="" className={`${H2} max-w-[28ch] outline-none`}>
          {typeof title === "string" ? nbsp(title) : title}
        </h2>
      )}
      {/* Main (2026-10-29): większy odstęp między tytułem a treścią. */}
      <div className={title ? "mt-10 lg:mt-14" : ""}>{children}</div>
    </section>
  );
}

const Muted = ({ children, className = "", dark }) => (
  <p className={`${BODY} ${className}`} style={{ color: dark ? ON_DARK : MUTED }}>
    {children}
  </p>
);
const Checks = ({ items, className = "", dark }) => (
  <ul className={`space-y-4 ${className}`}>
    {items.map((x) => (
      <li key={x} className={`flex gap-4 ${BODY}`}>
        <span className="shrink-0" style={{ color: dark ? SKY : ACCENT }}>
          <Check className="mt-2 h-4 w-4" />
        </span>
        {nbsp(x)}
      </li>
    ))}
  </ul>
);

// Napis wypełniany przy przewijaniu (MAIN DZULA poprawki, 2026-10-26): słowa przechodzą z jasnoszarego w docelowy kolor
// po kolei, w tempie przewijania — od wejścia napisu w dolną część ekranu do ok. 40% wysokości. lines: [{ text, color }],
// każda linia od nowej linijki. Przy ograniczeniu ruchu napis od razu pełny.
const FILL_FROM = "#d5dde6";
function FillText({ lines, className = "" }) {
  const ref = useRef(null);
  const [p, setP] = useState(() => (window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 1 : 0));
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const sc = scrollParent(el) ?? window;
    let raf = 0;
    const update = () => {
      raf = 0;
      const vh = sc === window ? window.innerHeight : sc.clientHeight;
      const top0 = sc === window ? 0 : sc.getBoundingClientRect().top;
      const r = el.getBoundingClientRect();
      const start = top0 + vh * 0.9;
      const end = top0 + vh * 0.4;
      const mid = r.top + r.height / 2;
      setP(Math.min(1, Math.max(0, (start - mid) / (start - end))));
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    update();
    sc.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      sc.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);
  const words = lines.flatMap((l, li) => l.text.split(" ").map((w, wi) => ({ w, li, wi, color: l.color })));
  const lit = p * words.length;
  return (
    <p ref={ref} className={className}>
      {lines.map((l, li) => (
        <span key={li} className="block">
          {words
            .map((x, k) => ({ ...x, k }))
            .filter((x) => x.li === li)
            .map((x) => (
              <span key={x.k} style={{ color: x.k < lit ? x.color : FILL_FROM, transition: "color 0.35s ease" }}>
                {x.w}
                {x.wi < l.text.split(" ").length - 1 ? " " : ""}
              </span>
            ))}
        </span>
      ))}
    </p>
  );
}

// Finał jak w „Main – tonacja” (duży napis na środku, tekst i przycisk pod nim), ale na bieli zamiast granatowego pasa
// (MAIN DZULA poprawki, 2026-10-26).
function Finale({ Link, title, text, cta = CTA, second }) {
  return (
    <section aria-label="Podsumowanie" className={`${WRAP_X} py-24 lg:py-36`}>
      <div className="mx-auto flex max-w-[60rem] flex-col items-start lg:items-center lg:text-center">
        <FillText lines={title} className="max-w-[24ch] text-[36px] leading-[1.2] font-bold tracking-[-0.035em] text-balance lg:text-[64px]" />
        {text && <Muted className="mt-8 max-w-[38rem]">{nbsp(text)}</Muted>}
        <div className="mt-10 flex flex-wrap gap-4 lg:justify-center">
          <Btn Link={Link} to="/kontakt#formularz">
            {cta}
          </Btn>
          {second}
        </div>
      </div>
    </section>
  );
}

// ══ O MNIE ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function OMniePage({ Link, delay = 0 }) {
  // Sekcja: zdjęcie i tekst obok siebie (i = 1 — zdjęcie po prawej).
  const twoUp = (id, b, ph, i) => (
        <section id={id} aria-labelledby={`nk-${id}`} className={SECTION}>
          <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-[5vw]">
            <div className={`relative aspect-[4/3] overflow-hidden rounded-[32px] ${i ? "lg:order-2" : ""}`} style={{ backgroundColor: FLOOD }}>
              <img src={ph.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.pos }} />
            </div>
            <div className="max-w-[36rem]">
              <h2 id={`nk-${id}`} className={H2}>
                {b.title}
              </h2>
              {b.text.map((t, k) => (
                <Muted key={t} className={k ? "mt-4" : "mt-8"}>
                  {nbsp(t)}
                </Muted>
              ))}
              <p className="mt-8 text-[20px] leading-[1.35] font-bold text-pretty lg:text-[24px]" style={{ color: ACCENT }}>
                {nbsp(b.highlight)}
              </p>
            </div>
          </div>
        </section>
  );
  return (
    <PageWrap>
      <Hero
        Link={Link}
        delay={delay}
        title={TITLES.oMnie}
        lead={LEADS.oMnie}
        side={(on) => <Doodle name="compass" draw={on} delay={0.3} className="mx-auto w-[280px] sm:w-[360px] lg:w-full lg:max-w-[560px]" />}
      />
      <Sheet>

        <Block id="dlaczego" labelId="nk-dlaczego" title={ABOUT.whyTitle}>
          {/* MAIN DZULA poprawki (2026-10-26): równe karty na jasnym tle (jak zatwierdzone wcześniej na O mnie) zamiast
              kolumn z kreską — wszystkie o wysokości najwyższej. */}
          <ul className="grid gap-4 md:auto-rows-fr md:grid-cols-2">
            {ABOUT.why.map((item) => (
              <li key={item.title} className="flex flex-col rounded-[32px] p-8 lg:p-10" style={{ backgroundColor: FLOOD }}>
                <h3 className={H3}>{item.title}</h3>
                <div className="mt-6 space-y-4">
                  {item.text.map((t) => (
                    <p key={t} className="text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                      {nbsp(t)}
                    </p>
                  ))}
                </div>
                {item.list && (
                  <ul className="mt-4 space-y-1">
                    {item.list.map((l) => (
                      <li key={l} className="text-[16px] leading-relaxed font-semibold">
                        {nbsp(l)}
                      </li>
                    ))}
                  </ul>
                )}
                {item.after && (
                  <p className="mt-4 text-[16px] leading-relaxed text-pretty" style={{ color: MUTED }}>
                    {nbsp(item.after)}
                  </p>
                )}
                {item.highlight && (
                  // Komentarz Sebastiana (2026-10-28): puenta wyróżniona tłem — biała wstawka z granatową kreską z lewej, jak cytat
                  // (2026-10-29: zamiast terakoty, która wyglądała jak przycisk).
                  <p className="mt-6 border-l-[3px] bg-white px-6 py-4 text-[16px] leading-[1.4] font-bold text-pretty lg:text-[16px]" style={{ borderColor: ACCENT, color: ACCENT }}>
                    {nbsp(item.highlight)}
                  </p>
                )}
              </li>
            ))}
          </ul>
        </Block>

        <Block id="jak-mysle" label={ABOUT.principlesTitle}>
          <div className="rounded-[32px] p-8 sm:p-12 lg:p-16" style={{ backgroundColor: ACCENT, color: CREAM }}>
            {/* MAIN DZULA poprawki (2026-10-26): bez widocznego tytułu — sekcję nazywa aria-label bloku. */}
            <div className="grid gap-10 lg:grid-cols-2 lg:items-center lg:gap-[5vw]">
              <p className="text-[24px] leading-[1.3] font-bold tracking-[-0.02em] text-pretty lg:text-[32px]">
                {nbsp(ABOUT.principlesClosing[0])} <span className="block" style={{ color: SKY }}>{nbsp(ABOUT.principlesClosing[1])}</span>
              </p>
              <Checks items={ABOUT.principles} dark />
            </div>
          </div>
        </Block>

        {/* MAIN DZULA poprawki (2026-10-26): „Nauka” i „Poza gabinetem” jako dwie osobne sekcje — zdjęcie i tekst obok siebie,
            strony zamienione w drugiej. Main (2026-10-29): wystąpienia pomiędzy nimi, z wyśrodkowanym tytułem i tekstem. */}
        {/* Main (2026-10-29): inne zdjęcie przy „Nauce” — portret ze studia zamiast czarno-białego. */}
        {twoUp("nauka", ABOUT.science, PHOTO.studio, 0)}

        <section id="media" aria-labelledby="nk-media" className={SECTION}>
          <h2 id="nk-media" tabIndex={-1} data-anchor-focus="" className={`${H2} mx-auto max-w-[28ch] text-center outline-none`}>
            {nbsp(SPEAK.title)}
          </h2>
          {/* Main (2026-10-29): oba akapity z briefu (SPEAK.text) połączone w jeden i skrócone o ok. 15%, sens bez zmian. */}
          <Muted className="mx-auto mt-8 max-w-[46rem] text-center lg:mt-10">
            {nbsp("Poza pracą z pacjentami występuję na konferencjach, w telewizji i w internecie. W programach, podcastach i innych formatach edukacyjnych mówię o zdrowiu i odżywianiu bez mitów, w oparciu o naukę. Zależy mi, żeby wiedza była zrozumiała i użyteczna: suche dane są ważne, ale dopiero ich interpretacja pokazuje, co wynika z nich dla konkretnego człowieka.")}
          </Muted>
          <ul className="mt-12 grid grid-cols-2 gap-4 lg:mt-14 lg:grid-cols-4">
            {MEDIA_PHOTOS.map((ph) => (
              <li key={ph.src}>
                <div className="relative aspect-[3/4] overflow-hidden rounded-[28px]" style={{ backgroundColor: FLOOD }}>
                  <img src={ph.src} alt={ph.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.position }} />
                </div>
                <p className="mt-4 text-[16px] font-bold">{ph.caption}</p>
              </li>
            ))}
          </ul>
          {/* Main (2026-10-29): pytanie nad przyciskiem, przycisk drugorzędny (obrys) z krótszym napisem. */}
          <div className="mt-12 flex flex-col items-center gap-4">
            <p className="text-[16px]" style={{ color: MUTED }}>
              {nbsp("Chcesz, żebym wystąpił u Ciebie?")}
            </p>
            <Btn Link={Link} to="/kontakt#formularz" tone="ghost">
              Skontaktuj się
            </Btn>
          </div>
        </section>

        {twoUp("poza-gabinetem", ABOUT.outside, PHOTO.gala, 1)}

        <Finale
          Link={Link}
          title={[
            // Komentarz (2026-10-30): po wypełnieniu cały napis jednym granatem marki (ACCENT #023055) — INK wyglądał prawie na czarny.
            { text: ABOUT.brand.lines[0], color: ACCENT },
            { text: ABOUT.brand.lines[1], color: ACCENT },
          ]}
        />
      </Sheet>
    </PageWrap>
  );
}
