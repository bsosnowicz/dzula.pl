// MAIN DZULA (2026-10-26): kopia podstrony/FaqKarta.jsx („Podstrony”) — używane tylko FaqPage.
import { useEffect, useState } from "react";
import { PageTop } from "./heroes/PageTop";
import { IncludesGroups as OfferIncludes } from "./szyna";
import { ACCENT, ANCHOR, CREAM, DOT_BG, FLOOD, FOCUS, HERO_CTA, INK, MUTED, NAV_PAD, SKY, WRAP_X, nbsp, useEntered } from "./heroes/tokens";
import { ABOUT, AFTER_SEND, CAP, CONTACT, CTA, FAQ, FAQ_BY_ID, FAQ_PAGE, FORM_HEAD, FORM_REST, LEADS, MEDIA_PHOTOS, NAME, OFFER, PHOTO, PROCESS_STEPS, ROLE, SECONDARY, SPEAK, TITLES, TRUST, splitAnswer } from "./x16/data";
import { useFaqOpen } from "./x16/hooks";
import { Arrow, Btn, Check, Collapse, CompareTable, ContactForm, HelpIcon, IncludesGroups, Plus, Rich } from "./x16/shared";
import { BODY, H2, H3, HERO_H1, HERO_H1_SIZE } from "./x16/styles";
import { briefContent as content } from "../../data/content-brief";

// Podstrony (2026-10-23): kopia x16f/karta.jsx (rodzina „Karta boczna”, Main123) — w Podstronach używane tylko FaqPage
// (FAQ z przyklejoną kartą „Nie wiesz, czy to dla Ciebie?”). Zmiany tutaj nie dotykają Main123.
// ══ Rodzina „Karta boczna” (Main123, 2026-10-22) ═════════════════════════════════════════════════════════════════════
// Jak strona produktu: treść w szerokiej lewej kolumnie, po prawej przyklejona karta, która towarzyszy od hero do
// końca. Oferta — przełącznik 3 / 6 miesięcy z ceną i płatnością z kart wariantów; O mnie — portret, imię i tytuł;
// FAQ — „Nie wiesz, czy to dla Ciebie?” i skróty do grup; Kontakt — kto prowadzi i co dalej. W karcie zawsze główne
// CTA. Karty wariantów i tabela na pełną szerokość (karta wraca pod nimi). Na telefonie karta pod treścią bloku.

const LINE = "#e0e8f0";
const ON_DARK = "rgba(250,248,244,0.8)";
const SECTION = `${ANCHOR} py-16 lg:py-24`;
const TIERS = content.packages.tiers;

function PageWrap({ children }) {
  return (
    <div className="font-urbanist bg-white" style={{ color: INK }}>
      {children}
    </div>
  );
}

// Treść | przyklejona karta. first — pierwszy blok (z hero, karta od wysokości nagłówka).
function WithCard({ card, children, first = false, mobileCard = true }) {
  return (
    <div className={`${WRAP_X} grid gap-12 lg:grid-cols-[minmax(0,1fr)_22rem] lg:gap-[5vw] xl:grid-cols-[minmax(0,1fr)_24rem]`}>
      <div className="min-w-0">{children}</div>
      <aside className={mobileCard ? "pb-16 lg:pb-24" : "hidden lg:block lg:pb-24"} style={first ? NAV_PAD : { paddingTop: 64 }}>
        <div className="lg:sticky lg:top-[calc(var(--nav-h,89px)+32px)]">{card}</div>
      </aside>
    </div>
  );
}

function CardShell({ children }) {
  return (
    <div className="rounded-[32px] bg-white p-8 shadow-[0_24px_60px_-30px_rgba(2,48,85,0.35)] lg:p-8" style={{ boxShadow: `inset 0 0 0 1px ${LINE}, 0 24px 60px -30px rgba(2,48,85,0.35)` }}>
      {children}
    </div>
  );
}

// Karta Oferty: przełącznik wariantu.
function OfferCard({ Link }) {
  const [i, setI] = useState(1);
  const t = TIERS[i];
  return (
    <CardShell>
      <div role="radiogroup" aria-label="Wariant współpracy" className="grid grid-cols-2 gap-1 rounded-full p-1" style={{ backgroundColor: FLOOD }}>
        {TIERS.map((x, k) => (
          <button
            key={x.duration}
            type="button"
            role="radio"
            aria-checked={k === i}
            onClick={() => setI(k)}
            className={`min-h-11 rounded-full text-[16px] font-semibold transition-colors ${FOCUS}`}
            style={k === i ? { backgroundColor: ACCENT, color: CREAM } : { color: INK }}
          >
            {x.duration}
          </button>
        ))}
      </div>
      <p className="mt-8 text-[16px] font-semibold" style={{ color: MUTED }}>
        {t.name}
      </p>
      <p className="mt-1 text-[40px] leading-none font-bold tracking-[-0.03em]">{t.price}</p>
      <p className="mt-4 text-[16px] leading-snug" style={{ color: MUTED }}>
        {t.payment}
      </p>
      {t.priceNote && (
        <p className="mt-2 text-[16px] leading-snug font-semibold" style={{ color: ACCENT }}>
          {t.priceNote}
        </p>
      )}
      <Btn Link={Link} to="/kontakt#formularz" className="mt-8 w-full justify-center">
        {CTA}
      </Btn>
      <Link to="#warianty" className={`mt-4 flex items-center justify-center gap-2 text-[16px] font-semibold underline decoration-[#023055]/30 underline-offset-[4px] ${FOCUS}`} style={{ color: ACCENT }}>
        Porównaj warianty
        <Arrow down className="h-4 w-4" />
      </Link>
      <ul className="mt-8 space-y-2 border-t pt-6" style={{ borderColor: LINE }}>
        {[CAP.lead, ...TRUST.slice(0, 2)].map((f) => (
          <li key={f} className="flex gap-4 text-[16px] leading-snug">
            <span className="shrink-0" style={{ color: ACCENT }}>
              <Check className="mt-0.5 h-4 w-4" />
            </span>
            {f}
          </li>
        ))}
      </ul>
    </CardShell>
  );
}

function AboutCard({ Link }) {
  return (
    <CardShell>
      <div className="relative -mx-4 -mt-4 aspect-[4/5] overflow-hidden rounded-[24px] lg:-mx-4 lg:-mt-4" style={{ backgroundColor: FLOOD }}>
        <img src={PHOTO.studio.src} alt={PHOTO.studio.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: PHOTO.studio.pos }} />
      </div>
      <p className="mt-6 text-[20px] font-bold tracking-tight">{NAME}</p>
      <p className="mt-1 text-[16px]" style={{ color: MUTED }}>
        {ROLE}
      </p>
      <Btn Link={Link} to="/kontakt#formularz" className="mt-6 w-full justify-center">
        {CTA}
      </Btn>
      <Link to="/oferta" className={`mt-4 flex items-center justify-center gap-2 text-[16px] font-semibold underline decoration-[#023055]/30 underline-offset-[4px] ${FOCUS}`} style={{ color: ACCENT }}>
        {SECONDARY.oferta.label}
        <Arrow className="h-4 w-4" />
      </Link>
    </CardShell>
  );
}

function ContactCard() {
  return (
    <CardShell>
      <div className="flex items-center gap-4">
        <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full" style={{ backgroundColor: FLOOD }}>
          <img src={PHOTO.studio.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: "50% 20%" }} />
        </div>
        <div>
          <p className="text-[16px] font-bold">{NAME}</p>
          <p className="text-[16px]" style={{ color: MUTED }}>
            {ROLE}
          </p>
        </div>
      </div>
      <p className="mt-6 text-[16px] leading-snug font-semibold">{CAP.lead}</p>
      <ol className="mt-6 space-y-4 border-t pt-6" style={{ borderColor: LINE }}>
        {CONTACT.steps.map((s, i) => (
          <li key={s.title} className="flex gap-4 text-[16px] leading-snug">
            <span aria-hidden="true" className="font-bold" style={{ color: ACCENT }}>
              {i + 1}
            </span>
            <span className="font-semibold">{s.title}</span>
          </li>
        ))}
      </ol>
      <p className="mt-6 border-t pt-6 text-[16px] leading-relaxed text-pretty" style={{ borderColor: LINE, color: MUTED }}>
        {nbsp(AFTER_SEND)}
      </p>
    </CardShell>
  );
}

function Hero({ delay, title, lead }) {
  const on = useEntered(delay + 0.1);
  return (
    // Komentarz (2026-11-03): hero w szarym pasie PageTop — bez własnego odstępu od nawigacji i bez znaku zapytania obok.
    <div className={WRAP_X}>
      {/* Komentarz (2026-11-03): układ lewo-prawo — tytuł po lewej, tekst po prawej, wyrównane do dołu. */}
      <div className="grid gap-8 lg:grid-cols-2 lg:items-end lg:gap-[5vw]" style={{ opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: "opacity 1s, transform 1.1s cubic-bezier(0.22,1,0.36,1)" }}>
        {/* Podstrony (2026-10-23): bez ścieżki „Start • …” nad tytułem — jak na wszystkich podstronach tej wersji. */}
        <h1 tabIndex={-1} className={`${HERO_H1} ${HERO_H1_SIZE} max-w-[16ch]`}>
          {nbsp(title)}
        </h1>
        <p className={`${BODY} max-w-[38rem] lg:pb-2`} style={{ color: MUTED }}>
          {nbsp(lead)}
        </p>
        {/* MAIN DZULA (2026-10-26): bez przycisków w hero FAQ — ktoś przyszedł po odpowiedzi; „Dołącz…” jest w nawigacji,
            a „Opisz swoją sytuację” w granatowym finale pod pytaniami. */}
      </div>
    </div>
  );
}

// MAIN DZULA (2026-10-26): pytanie FAQ z wyraźną hierarchią — pytanie pogrubione w INK, krótka odpowiedź zwykłym krojem
// w szarym (wcześniej obie linie były pogrubione i prawie w tym samym kolorze, lista się zlewała). Szczegóły po kliknięciu
// w tym samym szarym, większe odstępy między pytaniami.
// MAIN DZULA (2026-10-26): krótkie odpowiedzi widoczne od razu — każda odpowiada wprost na pytanie (samo pierwsze
// zdanie briefu bywało tylko „Tak.” albo wstępem bez odpowiedzi). Treść wyłącznie z odpowiedzi w briefie, bez nowych
// twierdzeń. Po kliknięciu — pełna odpowiedź z briefu (bez pierwszego zdania, gdy to samo „Tak.” / „Nie.”).
// Komentarz (2026-11-03, audyt P2): bez długich myślników (kropka, dwukropek albo przecinek).
const FAQ_SHORT = {
  online: "Tak. Wywiad, analiza badań, konsultacje i raporty działają online równie dobrze.",
  jadlospis: "Nie. Jadłospis to tylko jedno z możliwych narzędzi.",
  kalorie: "Nie zawsze. To zależy od Twojego celu i sytuacji.",
  kontakt: "Raz w tygodniu raport z informacją zwrotną, a między raportami pytania na bieżąco.",
  minimum: "Bo zalecenia trzeba wdrożyć, sprawdzić w życiu i poprawić: 3 miesiące to jeden pełny cykl.",
  "szesc-miesiecy": "Przy bardziej złożonych problemach i długoterminowych celach.",
  "po-zakonczeniu": "Oceniamy efekty i razem decydujemy: działasz samodzielnie albo kontynuujemy.",
  badania: "Nie. Jeśli masz aktualne wyniki, prześlij je, a jeśli nie, nie rób ich na zapas.",
  leczenie: "Nie. Wspieram leczenie żywieniem, ale nie zastępuję lekarza.",
  choroby: "Tak, jeśli problem może być wspierany żywieniowo. Każdy przypadek oceniam indywidualnie.",
  pierwszenstwo: "Tak. Mogą zarezerwować kolejny etap przed osobami z listy.",
  miejsca: "Dołączasz do listy oczekujących, a ja odezwę się, gdy zwolni się miejsce.",
  raty: "Tak: 3 miesiące w 2 ratach, 6 miesięcy w 2 lub 3 ratach.",
};
// Pierwsze zdanie briefu pomijane w rozwinięciu, gdy to samo „Tak.” / „Nie.” / „Nie zawsze.” (powiedziane już w skrócie).
const restOf = (a) => {
  const [first, rest] = splitAnswer(a);
  return rest && first.split(" ").length <= 2 ? rest : a;
};

// Pełna odpowiedź: krótkie zdanie + reszta z briefu.
function FaqAnswer({ item, className = "" }) {
  if (item.body) return <div className={className}>{item.body}</div>;
  const short = FAQ_SHORT[item.id] ?? splitAnswer(item.a)[0];
  const rest = restOf(item.a).replace(/(d)-/g, "$1‑");
  return (
    <div className={`text-[16px] leading-relaxed text-pretty lg:text-[20px] ${className}`} style={{ color: MUTED }}>
      <p>{nbsp(short)}</p>
      {rest && <p className="pt-4">{nbsp(rest)}</p>}
    </div>
  );
}

// Pytanie z rozwijaną odpowiedzią. Telefon/tablet: wiersze rozdzielone liniami w białej ramce. Desktop (wide, 2026-10-27,
// wg wzoru): wiersze rozdzielone cienkimi liniami, bez tła i ramek, odpowiedź pod pytaniem, ikona „+” zmienia się w „×”.
function FaqItem({ item, open, onToggle, last, wide }) {
  const panel = `${item.id}-odp`;
  const q = <span className={`block font-bold text-pretty ${wide ? "text-[20px] leading-[1.35] tracking-[-0.01em] xl:text-[20px]" : "text-[20px] leading-[1.3] tracking-[-0.015em]"}`}>{nbsp(item.q)}</span>;
  if (wide)
    return (
      <li id={item.id} className={`${ANCHOR} border-b`} style={{ borderColor: LINE }}>
        <h3>
          <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panel} className={`grid w-full grid-cols-[minmax(0,1fr)_28px] items-center gap-6 py-6 text-left transition-colors hover:text-[#C4522A] ${FOCUS}`}>
            {q}
            {/* Komentarz (2026-11-03): otwarte pytanie — ikona w pomarańczu. */}
            <span aria-hidden="true" className="grid h-7 w-7 place-items-center transition-colors" style={{ color: open ? HERO_CTA : MUTED }}>
              <Plus open={open} />
            </span>
          </button>
        </h3>
        <Collapse id={panel} open={open}>
          <FaqAnswer item={item} className="max-w-[64ch] pr-10 pb-8" />
        </Collapse>
      </li>
    );
  return (
    <li id={item.id} className={`${ANCHOR} ${last ? "" : "border-b"}`} style={{ borderColor: LINE }}>
      {/* 2026-10-27: na starcie same pytania — cała odpowiedź (krótka i dłuższa część) dopiero po rozwinięciu. */}
      <h3>
        <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panel} className={`group grid w-full grid-cols-[minmax(0,1fr)_40px] items-center gap-6 py-8 text-left transition-colors hover:text-[#C4522A] ${FOCUS}`}>
          {q}
          <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full transition-colors duration-500" style={{ backgroundColor: open ? HERO_CTA : "transparent", color: open ? CREAM : INK, boxShadow: open ? "none" : `inset 0 0 0 1.5px ${LINE}` }}>
            <Plus open={open} />
          </span>
        </button>
      </h3>
      <Collapse id={panel} open={open}>
        <FaqAnswer item={item} className="max-w-[64ch] pr-16 pb-8" />
      </Collapse>
    </li>
  );
}

function useWide() {
  const query = "(min-width: 1024px)";
  const [wide, setWide] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const change = () => setWide(mq.matches);
    mq.addEventListener("change", change);
    return () => mq.removeEventListener("change", change);
  }, []);
  return wide;
}

// Grupa pytań (2026-10-27): na desktopie lewo-prawo — nagłówek grupy po lewej (stoi w miejscu, nie przykleja się), pytania po prawej.
// Komentarz (2026-11-03): „Co zawiera współpraca?” z Oferty jako pierwsze pytanie w grupie „Jak wygląda współpraca”
// (etapy 1–4 z listą tego, co obejmuje współpraca, w dwóch kolumnach).
const EXTRA_ITEMS = {
  "co-zawiera": {
    id: "co-zawiera",
    q: OFFER.includesTitle,
    body: <OfferIncludes cols="md:grid-cols-2" className="pt-2" />,
  },
};
const FAQ_GROUPS = FAQ.groups.map((g) => (g.id === "pytania-wspolpraca" ? { ...g, items: ["co-zawiera", ...g.items] } : g));

function FaqGroup({ g, open, toggle, heading }) {
  const wide = useWide();
  const items = g.items.map((id, i) => <FaqItem key={id} item={FAQ_BY_ID[id] ?? EXTRA_ITEMS[id]} open={open.has(id)} onToggle={() => toggle(id)} last={i === g.items.length - 1} wide />);
  // Komentarz (2026-11-16): telefon i tablet wyglądają jak desktop — pytania w wierszach rozdzielonych liniami, bez białej
  // ramki, z tą samą ikoną „+”; różni się tylko układ (nagłówek grupy nad pytaniami zamiast po lewej).
  if (!wide)
    return (
      <>
        {heading}
        <ul className="mt-6 max-w-[60rem]">
          {items}
        </ul>
      </>
    );
  return (
    <div className="grid grid-cols-[minmax(0,0.8fr)_minmax(0,1.2fr)] items-start gap-[5vw]">
      <div>{heading}</div>
      <ul>{items}</ul>
    </div>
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
const Title = ({ id, children, className = "" }) => (
  <h2 id={id} tabIndex={-1} data-anchor-focus="" className={`${H2} max-w-[20ch] outline-none ${className}`}>
    {children}
  </h2>
);
const Lead = ({ children, className = "", style }) => (
  <p className={`mt-8 max-w-[40rem] text-[20px] leading-[1.4] font-semibold text-pretty lg:text-[24px] ${className}`} style={style}>
    {children}
  </p>
);
const Soft = ({ children, className = "", dark }) => (
  <div className={`rounded-[32px] p-8 lg:p-10 ${className}`} style={dark ? { backgroundColor: ACCENT, color: CREAM } : { backgroundColor: FLOOD }}>
    {children}
  </div>
);

function Finale({ Link, title, text, cta = CTA, second }) {
  return (
    <section aria-label="Podsumowanie" className={`${WRAP_X} pt-8 pb-24 lg:pb-36`}>
      <div className="grid gap-8 rounded-[32px] p-8 sm:p-12 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)] lg:items-center lg:p-16" style={{ backgroundColor: ACCENT, color: CREAM }}>
        <div>
          <p className="max-w-[22ch] text-[32px] leading-[1.3] font-bold tracking-[-0.03em] text-balance lg:text-[44px]">{title}</p>
          {text && (
            <Muted dark className="mt-6 max-w-[38rem]">
              {nbsp(text)}
            </Muted>
          )}
        </div>
        <div className="flex flex-wrap gap-4 lg:justify-end">
          <Btn Link={Link} to="/kontakt#formularz">
            {cta}
          </Btn>
          {second}
        </div>
      </div>
    </section>
  );
}

// ══ OFERTA ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function OfertaPage({ Link, delay = 0, Variants }) {
  const q = OFFER.qualification;
  const p = OFFER.process;
  const w = OFFER.whyLonger;
  const a = OFFER.afterEnding;
  const [open, setOpen] = useState(false);
  const card = <OfferCard Link={Link} />;
  return (
    <PageWrap>
      <div style={DOT_BG}>
        <WithCard card={card} first>
          <Hero Link={Link} delay={delay} label={OFFER.label} title={TITLES.oferta} lead={LEADS.oferta} page="oferta" />

          <section id="pomagam" aria-labelledby="kb-pomagam" className={SECTION}>
            <Title id="kb-pomagam">{OFFER.helpAreas.title}</Title>
            <ul className="mt-12 grid gap-4 md:grid-cols-2">
              {OFFER.helpAreas.items.map((it, i) => (
                <li key={it.title}>
                  <Soft className="h-full bg-white">
                    <span style={{ color: ACCENT }}>
                      <HelpIcon index={i} className="h-11 w-11" />
                    </span>
                    <h3 className="mt-6 text-[20px] font-bold tracking-tight lg:text-[24px]">{it.title}</h3>
                    {it.text.map((t) => (
                      <Muted key={t} className="mt-4">
                        {nbsp(t)}
                      </Muted>
                    ))}
                  </Soft>
                </li>
              ))}
            </ul>
          </section>

          <section id="dla-kogo" aria-labelledby="kb-dla-kogo" className={SECTION}>
            <Title id="kb-dla-kogo">{q.title}</Title>
            <Lead>
              {nbsp(q.closing[0])} <span style={{ color: ACCENT }}>{nbsp(q.closing[1])}</span>
            </Lead>
            <div className="mt-12 grid gap-10 md:grid-cols-2 md:gap-[4vw]">
              <div>
                <p className={H3}>{q.notForIntro.replace(":", "")}</p>
                <ul className="mt-6 space-y-4">
                  {q.notFor.map((x) => (
                    <li key={x} className={BODY} style={{ color: MUTED }}>
                      {nbsp(x)}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <p className={H3}>{q.rulesTitle}</p>
                <Checks items={q.rules} className="mt-6" />
              </div>
            </div>
            <p className="mt-10 max-w-[48rem] text-[16px] leading-relaxed font-semibold text-pretty lg:text-[20px]">
              {nbsp(q.bridge.split("sprawdź poniższe warunki")[0])}
              <Link to="#warianty" className={`underline decoration-[#023055]/35 underline-offset-[4px] hover:decoration-[#e5683b] ${FOCUS}`} style={{ color: ACCENT }}>
                sprawdź poniższe warunki
              </Link>
              {q.bridge.split("sprawdź poniższe warunki")[1]}
            </p>
          </section>

          <section id="jak-pracujemy" aria-labelledby="kb-proces" className={SECTION}>
            <Soft dark className="lg:p-14">
              <h2 id="kb-proces" className={H2}>
                {p.title}
              </h2>
              <Lead style={{ color: SKY }}>{nbsp(p.lead)}</Lead>
              {p.text.map((t) => (
                <Muted key={t} dark className="mt-4 max-w-[44rem]">
                  {nbsp(t)}
                </Muted>
              ))}
              <ol className="mt-10 grid gap-x-8 gap-y-8 sm:grid-cols-2 xl:grid-cols-3">
                {PROCESS_STEPS.map((s, i) => (
                  <li key={s.title} className="grid grid-cols-[2.2rem_minmax(0,1fr)] gap-2">
                    <span aria-hidden="true" className="text-[24px] leading-none font-bold" style={{ color: SKY }}>
                      {i + 1}
                    </span>
                    <div>
                      <p className="text-[16px] font-bold">{s.title}</p>
                      <p className="mt-1 text-[16px] leading-snug text-pretty" style={{ color: ON_DARK }}>
                        {nbsp(s.text)}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>
              <Btn tone="light" onClick={() => setOpen((o) => !o)} aria-expanded={open} aria-controls="kb-zawiera" className="mt-10">
                {p.cta}
                <Arrow down className={`h-4 w-4 transition-transform duration-300 ${open ? "rotate-180" : ""}`} />
              </Btn>
            </Soft>
            <Collapse id="kb-zawiera" open={open}>
              <Soft className="mt-6">
                <p className={H3}>{OFFER.includesTitle}</p>
                <IncludesGroups className="mt-8" columns="md:grid-cols-2" />
              </Soft>
            </Collapse>
          </section>
        </WithCard>
      </div>

      <Variants offer />

      <WithCard card={card} mobileCard={false}>
        <section id="dlaczego-6" aria-labelledby="kb-6" className={SECTION}>
          <Title id="kb-6">{w.title}</Title>
          <Lead style={{ color: ACCENT }}>{nbsp(w.lead)}</Lead>
          <div className="mt-8 grid gap-6 md:grid-cols-2 md:gap-x-[4vw]">
            {w.paragraphs.map((parts, i) => (
              <p key={i} className={BODY} style={{ color: MUTED }}>
                <Rich parts={parts} boldColor={INK} />
              </p>
            ))}
          </div>
          <p className="mt-8 text-[20px] leading-[1.4] font-bold text-pretty">{nbsp(w.closing)}</p>
        </section>

        <section id="po-zakonczeniu" aria-labelledby="kb-po" className={SECTION}>
          <Title id="kb-po">{a.title}</Title>
          <Lead>{nbsp(a.lead)}</Lead>
          <div className="mt-10 grid gap-4 md:grid-cols-2">
            <Soft>
              <p className={`${BODY} font-semibold`}>{a.checksIntro}</p>
              <Checks items={a.checks} className="mt-6" />
            </Soft>
            <Soft>
              <p className={`${BODY} font-semibold`}>{nbsp(a.self)}</p>
              <p className={`${BODY} mt-4`} style={{ color: MUTED }}>
                <Rich parts={a.next} boldColor={INK} />
              </p>
            </Soft>
          </div>
        </section>

        <section id="porownanie" aria-labelledby="kb-por" className={SECTION}>
          <Title id="kb-por">{OFFER.comparison.title}</Title>
          <CompareTable className="mt-10" />
        </section>

        <section id="miejsca" aria-labelledby="kb-miejsca" className={SECTION}>
          <Title id="kb-miejsca">{OFFER.whyLimited.title}</Title>
          <Lead>{nbsp(OFFER.whyLimited.text[0])}</Lead>
          <Muted className="mt-6 max-w-[44rem]">{nbsp(OFFER.whyLimited.text[1])}</Muted>
        </section>
      </WithCard>

      <Finale Link={Link} title={nbsp(LEADS.kontakt.split(". ")[0] + ".")} text={LEADS.kontakt.split(". ").slice(1).join(". ")} />
    </PageWrap>
  );
}

// ══ O MNIE ════════════════════════════════════════════════════════════════════════════════════════════════════════════
export function OMniePage({ Link, delay = 0 }) {
  return (
    <PageWrap>
      <div style={DOT_BG}>
        <WithCard card={<AboutCard Link={Link} />} first>
          <Hero Link={Link} delay={delay} label="O mnie" title={TITLES.oMnie} lead={LEADS.oMnie} page="oMnie" />

          <section id="trzy-rzeczy" aria-labelledby="kb-trzy" className={SECTION}>
            <Title id="kb-trzy" className="max-w-[24ch]">
              {nbsp(ABOUT.threeIntro)}
            </Title>
            <ul className="mt-10 space-y-2">
              {ABOUT.three.map((t, i) => (
                <li key={t} className="text-[32px] leading-[1.3] font-bold tracking-[-0.02em] first-letter:uppercase lg:text-[40px]" style={{ color: i === 2 ? ACCENT : INK }}>
                  {t}
                </li>
              ))}
            </ul>
            <Muted className="mt-8 max-w-[44rem]">{nbsp(ABOUT.threeClosing)}</Muted>
          </section>

          <section id="dlaczego" aria-labelledby="kb-dlaczego" className={SECTION}>
            <Title id="kb-dlaczego">{ABOUT.whyTitle}</Title>
            <div className="mt-12 space-y-4">
              {ABOUT.why.map((item) => (
                <Soft key={item.title} className="bg-white">
                  <div className="grid gap-6 xl:grid-cols-[minmax(0,0.7fr)_minmax(0,1.3fr)] xl:gap-10">
                    <h3 className={H3}>{item.title}</h3>
                    <div>
                      {item.text.map((t) => (
                        <Muted key={t} className="[&+p]:mt-4">
                          {nbsp(t)}
                        </Muted>
                      ))}
                      {item.list && <Checks items={item.list} className="mt-4" />}
                      {item.after && <Muted className="mt-4">{nbsp(item.after)}</Muted>}
                      {item.highlight && (
                        <p className="mt-6 text-[16px] leading-[1.35] font-bold text-pretty" style={{ color: ACCENT }}>
                          {nbsp(item.highlight)}
                        </p>
                      )}
                    </div>
                  </div>
                </Soft>
              ))}
            </div>
          </section>

          <section id="jak-mysle" aria-labelledby="kb-jak-mysle" className={SECTION}>
            <Soft dark className="lg:p-14">
              <h2 id="kb-jak-mysle" className={H2}>
                {ABOUT.principlesTitle}
              </h2>
              <Checks items={ABOUT.principles} dark className="mt-10" />
              <p className="mt-10 text-[24px] leading-[1.3] font-bold tracking-[-0.02em] text-balance lg:text-[32px]">
                {nbsp(ABOUT.principlesClosing[0])} <span style={{ color: SKY }}>{nbsp(ABOUT.principlesClosing[1])}</span>
              </p>
            </Soft>
          </section>

          <section id="poza-gabinetem" aria-label={`${ABOUT.science.title} i ${ABOUT.outside.title}`} className={SECTION}>
            <div className="grid gap-12 md:grid-cols-2 md:gap-[4vw]">
              {[
                [ABOUT.science, PHOTO.mysliciel],
                [ABOUT.outside, PHOTO.gala],
              ].map(([b, ph]) => (
                <div key={b.title}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[32px]" style={{ backgroundColor: FLOOD }}>
                    <img src={ph.src} alt="" className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.pos }} />
                  </div>
                  <h2 className={`${H3} mt-8`}>{b.title}</h2>
                  {b.text.map((t) => (
                    <Muted key={t} className="mt-4">
                      {nbsp(t)}
                    </Muted>
                  ))}
                  <p className="mt-6 text-[20px] leading-[1.35] font-bold text-pretty" style={{ color: ACCENT }}>
                    {nbsp(b.highlight)}
                  </p>
                </div>
              ))}
            </div>
          </section>

          <section id="media" aria-labelledby="kb-media" className={SECTION}>
            <Title id="kb-media">{SPEAK.title}</Title>
            {SPEAK.text.map((t, i) => (i === 0 ? <Lead key={t}>{nbsp(t)}</Lead> : <Muted key={t} className="mt-4 max-w-[44rem]">{nbsp(t)}</Muted>))}
            <ul className="mt-10 grid grid-cols-2 gap-4">
              {MEDIA_PHOTOS.map((ph) => (
                <li key={ph.src}>
                  <div className="relative aspect-[4/3] overflow-hidden rounded-[24px]" style={{ backgroundColor: FLOOD }}>
                    <img src={ph.src} alt={ph.alt} className="absolute inset-0 h-full w-full object-cover" style={{ objectPosition: ph.position }} />
                  </div>
                  <p className="mt-4 text-[16px] font-semibold">{ph.caption}</p>
                </li>
              ))}
            </ul>
          </section>
        </WithCard>
      </div>

      <Finale
        Link={Link}
        title={
          <>
            {nbsp(ABOUT.brand.lines[0])} <span style={{ color: SKY }}>{nbsp(ABOUT.brand.lines[1])}</span>
          </>
        }
        text={ABOUT.brand.text[0]}
      />
    </PageWrap>
  );
}

// ══ FAQ ═══════════════════════════════════════════════════════════════════════════════════════════════════════════════
// MAIN DZULA poprawki (2026-10-26): lead hero FAQ mówi, czego dotyczą pytania (zamiast instrukcji obsługi listy).
const FAQ_LEAD = "Odpowiedzi na pytania, które najczęściej pojawiają się przed rozpoczęciem współpracy: o przebieg, kontakt, badania, czas trwania i płatności.";

export function FaqPage({ Link, delay = 0 }) {
  const [open, toggle] = useFaqOpen(Object.keys(EXTRA_ITEMS));
  return (
    <PageWrap>
      {/* Komentarz (2026-11-03): w pasie FAQ duże znaki zapytania zamiast ilustracji z innych podstron; pas wyższy, żeby
          zmieściły się nad tekstem. */}
      <PageTop questions>
        <Hero Link={Link} delay={delay} label={FAQ_PAGE.label} title={FAQ.title} lead={FAQ_LEAD} page="faq" />
      </PageTop>
      <div>
        {/* MAIN DZULA (2026-10-26): bez przyklejonej karty bocznej — pytania na całą szerokość, z marginesami strony jak strona główna. */}
        <div className={WRAP_X}>
          <div id="pytania" className={`${ANCHOR} pt-8 pb-16 lg:pt-12`}>
            {FAQ_GROUPS.map((g) => (
              <section key={g.id} id={g.id} aria-labelledby={`kb-${g.id}`} className={`${ANCHOR} py-12 lg:py-16`}>
                {/* MAIN DZULA (2026-10-26): bez licznika „7 pytań” przy nagłówku grupy.
                    2026-10-27: na desktopie lewo-prawo — nagłówek grupy po lewej, pytania (akordeon) po prawej. */}
                <FaqGroup g={g} open={open} toggle={toggle} heading={<Title id={`kb-${g.id}`}>{g.title}</Title>} />
              </section>
            ))}
          </div>
        </div>
      </div>
      <Finale
        Link={Link}
        title={FAQ_PAGE.unsureTitle}
        text={FAQ_PAGE.unsureText}
        cta={FAQ_PAGE.unsureCta}
      />
    </PageWrap>
  );
}

// ══ KONTAKT ═══════════════════════════════════════════════════════════════════════════════════════════════════════════
export function KontaktPage({ Link, delay = 0 }) {
  return (
    <PageWrap>
      <div style={DOT_BG}>
        <WithCard card={<ContactCard />} first>
          <Hero Link={Link} delay={delay} label="Kontakt" title={CONTACT.title} lead={LEADS.kontakt} page="kontakt" />
          <section id="jak-to-wyglada" aria-labelledby="kb-kroki" className={SECTION}>
            <Title id="kb-kroki">{CONTACT.stepsTitle}</Title>
            <ol className="mt-12 grid gap-4 md:grid-cols-3">
              {CONTACT.steps.map((s, i) => (
                <li key={s.title}>
                  <Soft className="h-full bg-white" dark={i === 2}>
                    <span aria-hidden="true" className="text-[40px] leading-none font-bold" style={{ color: i === 2 ? SKY : ACCENT }}>
                      {i + 1}
                    </span>
                    <p className="mt-6 text-[20px] font-bold">{s.title}</p>
                    <Muted dark={i === 2} className="mt-2">
                      {nbsp(s.text)}
                    </Muted>
                  </Soft>
                </li>
              ))}
            </ol>
          </section>
          <section id="formularz" aria-labelledby="kb-formularz" className={`${SECTION} pb-24 lg:pb-36`}>
            <Title id="kb-formularz">{nbsp(FORM_HEAD)}</Title>
            <Muted className="mt-6 max-w-[40rem]">{nbsp(FORM_REST)}</Muted>
            <div className="mt-12 rounded-[32px] bg-white p-6 sm:p-10 lg:p-12" style={{ boxShadow: `inset 0 0 0 1px ${LINE}` }}>
              <ContactForm look="soft" prefix="kb" />
            </div>
          </section>
        </WithCard>
      </div>
    </PageWrap>
  );
}
