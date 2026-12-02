// Kopia x16/shared.jsx dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useId } from "react";
import { ACCENT, CORAL_TEXT, CREAM, CTA_BG, CTA_TEXT, EASE, FOCUS, FOCUS_LIGHT, HERO_CTA, INK, MUTED, nbsp } from "../heroes/tokens";
import { CONTACT, INCLUDE_GROUPS, OFFER, splitAnswer } from "./data";
import { useContactForm, useInView } from "./hooks";

// ══ Wspólne komponenty 16 podstron (Main100–Main103, 2026-10-22) ═════════════════════════════════════════════════════
// Budulec dla czterech rodzin („Pola”, „Redakcja”, „Zdjęcia”, „Środek”); każda rodzina ubiera je po swojemu (tone/look).
// Zasady użytkownika: bez tagów nad nagłówkami, bez numeracji „01 02”, bez falistych podkreśleń, bez ruchomych kół,
// bez pastelowych pól terakota/szałwia, bez nawarstwionych ozdobników na kafelkach. Terakota tylko na przyciskach.

// ── Przyciski jak w hero strony głównej ───────────────────────────────────────────────────────────────────────────
const BTN = "font-urbanist inline-flex h-14 items-center justify-center gap-2 rounded-full px-8 text-[16px] font-semibold whitespace-nowrap transition max-sm:w-full lg:h-[64px] lg:px-10 lg:text-[16px]";
const TONES = {
  terra: { cls: `hover:opacity-90 ${FOCUS}`, style: { backgroundColor: CTA_BG, color: CTA_TEXT } },
  navy: { cls: `hover:opacity-90 ${FOCUS}`, style: { backgroundColor: ACCENT, color: CREAM } },
  ghost: { cls: `hover:bg-[#0d2236]/[0.05] ${FOCUS}`, style: { color: INK, boxShadow: "inset 0 0 0 1.5px #d5dde6" } },
  light: { cls: `hover:opacity-90 ${FOCUS_LIGHT}`, style: { backgroundColor: CREAM, color: INK } },
  ghostLight: { cls: `hover:bg-[#faf8f4]/10 ${FOCUS_LIGHT}`, style: { color: CREAM, boxShadow: "inset 0 0 0 1.5px rgba(250,248,244,0.45)" } },
};
export function Btn({ Link, to, tone = "terra", className = "", children, ...rest }) {
  const t = TONES[tone];
  if (!to)
    return (
      <button type="button" className={`${BTN} ${t.cls} ${className}`} style={t.style} {...rest}>
        {children}
      </button>
    );
  return (
    <Link to={to} className={`${BTN} ${t.cls} ${className}`} style={t.style} {...rest}>
      {children}
    </Link>
  );
}

export function Rise({ as: As = "div", delay = 0, className = "", style, children, ...rest }) {
  const [ref, on] = useInView(0.12);
  return (
    <As ref={ref} className={className} style={{ ...style, opacity: on ? 1 : 0, transform: on ? "none" : "translateY(22px)", transition: `opacity 0.9s ${EASE} ${delay}s, transform 1s ${EASE} ${delay}s` }} {...rest}>
      {children}
    </As>
  );
}

export function Rich({ parts, boldColor }) {
  return parts.map((part, i) =>
    typeof part === "string" ? (
      <span key={i}>{nbsp(part)}</span>
    ) : (
      <strong key={i} className="font-bold" style={boldColor ? { color: boldColor } : undefined}>
        {nbsp(part.bold)}
      </strong>
    )
  );
}

export function Arrow({ className = "h-4 w-4", down = false }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      {down ? <path d="M12 5 V19 M6 13 L12 19 L18 13" /> : <path d="M5 12 H19 M13 6 L19 12 L13 18" />}
    </svg>
  );
}

export function Check({ className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 ${className}`} fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 12.5 10 17 19 7.5" />
    </svg>
  );
}

export function Plus({ open, className = "h-4 w-4" }) {
  return (
    <svg viewBox="0 0 24 24" className={`shrink-0 transition-transform duration-500 ${className}`} style={{ transform: open ? "rotate(135deg)" : "none", transitionTimingFunction: EASE }} fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true">
      <path d="M12 5 V19 M5 12 H19" />
    </svg>
  );
}

export function Collapse({ id, open, children, className = "" }) {
  return (
    <div id={id} inert={!open} className={`grid transition-[grid-template-rows] duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none ${className}`} style={{ gridTemplateRows: open ? "1fr" : "0fr" }}>
      <div className="relative overflow-hidden">{children}</div>
    </div>
  );
}

// ── Odręczne ikony obszarów pomocy (kreska jak ilustracje filarów) ────────────────────────────────────────────────
const HELP_ICONS = [
  <>
    <path d="M18 6c-5.4 6.6-9.5 11.8-9.5 16.5a9.5 9.5 0 0 0 19 0C27.5 17.8 23.4 12.6 18 6Z" />
    <path d="M13.6 23.8a4.6 4.6 0 0 0 4.2 4.2" />
    <path d="M33 14v17a4 4 0 0 0 8 0V14" />
    <path d="M31.5 14h11" />
    <path d="M33 24h8" />
  </>,
  <>
    <path d="M17 5v6.4c0 2.8-1.9 4.5-4.3 5.6C9.6 18.5 7.5 21.5 7.5 26a11 11 0 0 0 11 11h3.7A14 14 0 0 0 36 23c0-4.9-3.4-8.6-8-8.6-3.2 0-5.4 1.9-6.4 4.5" />
    <path d="M28.5 5v3.4" />
    <path d="M14 27c1.6 2.6 4.4 4 7.5 4" />
  </>,
  <>
    <rect x="6" y="6" width="32" height="32" rx="8.5" />
    <path d="M14 17.5a8 8 0 0 1 16 0" />
    <path d="M22 17.5 25.3 13.2" />
    <path d="M15.5 30.5h13" />
  </>,
  <>
    <circle cx="20" cy="22" r="14" />
    <path d="M20 14.5V22l5 3.4" />
    <path d="M40 8v9.5a2.5 2.5 0 0 1-2.5 2.5M37.5 8v28" />
  </>,
];
export function HelpIcon({ index, className = "h-11 w-11" }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg viewBox="0 0 44 44" className={className} fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <defs>
        <filter id={`x16-${id}`} x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed={index + 5} />
          <feDisplacementMap in="SourceGraphic" scale="1.4" />
        </filter>
      </defs>
      <g filter={`url(#x16-${id})`}>{HELP_ICONS[index]}</g>
    </svg>
  );
}

// ── „Co zawiera współpraca?” — 17 punktów w czterech grupach (bez numerów) ───────────────────────────────────────
export function IncludesGroups({ dark = false, columns = "md:grid-cols-2 lg:grid-cols-4", className = "" }) {
  const soft = dark ? "rgba(250,248,244,0.78)" : MUTED;
  const line = dark ? "rgba(250,248,244,0.18)" : "#e0e8f0";
  return (
    <div className={`grid gap-10 ${columns} lg:gap-10 ${className}`}>
      {INCLUDE_GROUPS.map((g) => (
        <div key={g.title} className="border-t pt-6" style={{ borderColor: line }}>
          <p className="font-urbanist text-[20px] font-bold tracking-tight lg:text-[20px]">{g.title}</p>
          <ul className="mt-6 space-y-6">
            {OFFER.includes.slice(g.from, g.to).map((item) => (
              <li key={item.title}>
                <p className="font-urbanist text-[16px] leading-snug font-semibold">{nbsp(item.title)}</p>
                {item.text.map((t) => (
                  <p key={t} className="font-urbanist mt-2 text-[16px] leading-relaxed text-pretty" style={{ color: soft }}>
                    {nbsp(t)}
                  </p>
                ))}
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}

// ── Tabela „3 czy 6 miesięcy?” — kolumna 6 mies. podkreślona granatem ─────────────────────────────────────────────
function CompareValue({ v }) {
  if (v === true)
    return (
      <span style={{ color: ACCENT }}>
        <Check className="h-5 w-5" />
        <span className="sr-only">tak</span>
      </span>
    );
  if (v === false)
    return (
      <span style={{ color: "rgba(13,34,54,0.3)" }}>
        <span aria-hidden="true">—</span>
        <span className="sr-only">nie</span>
      </span>
    );
  return <span>{nbsp(v)}</span>;
}
export function CompareTable({ className = "" }) {
  const c = OFFER.comparison;
  return (
    <div className={`overflow-x-auto ${className}`}>
      <table className="font-urbanist w-full min-w-[600px] border-collapse text-left">
        <thead>
          <tr className="border-b" style={{ borderColor: INK }}>
            <th scope="col" className="w-[46%] pb-6">
              <span className="sr-only">Element</span>
            </th>
            {c.columns.map((col, i) => (
              <th key={col} scope="col" className="pb-6 pl-6 text-[20px] font-bold tracking-tight lg:text-[28px]" style={{ color: i ? ACCENT : INK }}>
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {c.rows.map((row) => {
            const strong = row[0] === "Cena";
            return (
              <tr key={row[0]} className="border-b" style={{ borderColor: "#e0e8f0" }}>
                <th scope="row" className={`py-6 pr-6 font-semibold ${strong ? "text-[20px]" : "text-[16px] lg:text-[16px]"}`}>
                  {row[0]}
                </th>
                {row.slice(1).map((v, i) => (
                  <td key={i} className={`py-6 pl-6 ${strong ? "text-[28px] font-bold tracking-tight lg:text-[32px]" : "text-[16px] lg:text-[16px]"}`} style={{ color: strong && i ? ACCENT : INK }}>
                    <CompareValue v={v} />
                  </td>
                ))}
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

// ── Pytanie FAQ: krótka odpowiedź od razu, szczegóły po kliknięciu ────────────────────────────────────────────────
// size: "l" (duże pytanie) | "m"; dark — na ciemnym tle.
export function FaqRow({ item, open, onToggle, size = "l", dark = false, line = "#e0e8f0", answerColor = ACCENT }) {
  const [short, rest] = splitAnswer(item.a.replace(/(\d)-/g, "$1‑"));
  const panel = `${item.id}-odp`;
  const qClass = size === "l" ? "text-[20px] leading-[1.3] sm:text-[24px] lg:text-[28px]" : "text-[20px] leading-[1.35] lg:text-[20px]";
  const fg = dark ? CREAM : INK;
  const soft = dark ? "rgba(250,248,244,0.78)" : MUTED;
  const q = (
    <span className={`font-urbanist font-bold tracking-[-0.02em] text-pretty ${qClass}`} style={{ color: fg }}>
      {nbsp(item.q)}
    </span>
  );
  return (
    <li id={item.id} className="scroll-mt-[calc(var(--nav-h,89px)+24px)] border-b" style={{ borderColor: line }}>
      <h3>
        {rest ? (
          <button type="button" onClick={onToggle} aria-expanded={open} aria-controls={panel} className={`grid w-full grid-cols-[minmax(0,1fr)_40px] items-start gap-4 pt-6 pb-2 text-left lg:pt-8 ${dark ? FOCUS_LIGHT : FOCUS}`}>
            {q}
            <span aria-hidden="true" className="grid h-10 w-10 place-items-center rounded-full transition-colors duration-500" style={{ backgroundColor: open ? (dark ? CREAM : ACCENT) : "transparent", color: open ? (dark ? INK : CREAM) : fg, boxShadow: open ? "none" : `inset 0 0 0 1.5px ${line}` }}>
              <Plus open={open} />
            </span>
          </button>
        ) : (
          <span className="block pt-6 pb-2 lg:pt-8">{q}</span>
        )}
      </h3>
      <p className="font-urbanist pr-14 pb-6 text-[16px] leading-snug font-semibold lg:text-[20px]" style={{ color: dark ? "#9CC3E6" : answerColor }}>
        {nbsp(short)}
      </p>
      {rest && (
        <Collapse id={panel} open={open}>
          <p className="font-urbanist -mt-2 max-w-[62ch] pr-14 pb-8 text-[16px] leading-relaxed text-pretty lg:text-[20px]" style={{ color: soft }}>
            {nbsp(rest)}
          </p>
        </Collapse>
      )}
    </li>
  );
}

// ── Formularz zgłoszeniowy z briefu w grupach: wariant → O Tobie → Twoja sytuacja → skąd ─────────────────────────
// look: "boxed" (białe pola z obrysem) | "lines" (pola jako linie) | "soft" (pola w kolorze rozlania koła).
const F = CONTACT.form;
export function ContactForm({ look = "boxed", prefix = "kf", groupClass = "font-urbanist text-[20px] font-bold tracking-tight lg:text-[24px]", variant = "" }) {
  const { values, errors, sent, sentRef, set, submit, sending, failed } = useContactForm(F, prefix, variant);
  if (sent)
    return (
      <div ref={sentRef} tabIndex={-1} role="status" className="rounded-[32px] p-8 outline-none sm:p-10 lg:p-14" style={{ backgroundColor: ACCENT, color: CREAM }}>
        <p className="font-urbanist text-[28px] leading-[1.3] font-bold tracking-[-0.02em] lg:text-[40px]">{F.sentTitle}</p>
        <p className="font-urbanist mt-6 max-w-[40rem] text-[16px] leading-relaxed text-pretty lg:text-[20px]" style={{ color: "rgba(250,248,244,0.82)" }}>
          {nbsp(F.sentText)}
        </p>
      </div>
    );
  const field = (key, extra = {}) => <Field id={`${prefix}-${key}`} look={look} field={F.fields[key]} value={values[key]} onChange={set(key)} error={errors[key]} {...extra} />;
  const sep = look === "lines" ? "mt-14 pt-2" : "mt-10 border-t pt-10";
  return (
    <form noValidate onSubmit={submit} className="font-urbanist">
      {/* honeypot: hidden from people, bots fill it in and the mailer drops the message */}
      <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" value={values.website ?? ""} onChange={set("website")} />
      <Choices id={`${prefix}-variant`} look={look} legend={F.variantLabel} legendClass={groupClass} required fill options={F.variants} value={values.variant} onChange={set("variant")} error={errors.variant} />
      <fieldset className={sep} style={{ borderColor: "#e0e8f0" }}>
        <legend className={`${groupClass} float-left w-full`}>O Tobie</legend>
        <div className="clear-both grid gap-6 pt-6 sm:grid-cols-2">
          {field("name", { autoComplete: "name" })}
          {field("age", { inputMode: "numeric" })}
          {field("email", { type: "email", autoComplete: "email", className: "sm:col-span-2" })}
          {field("occupation", { className: "sm:col-span-2" })}
        </div>
      </fieldset>
      <fieldset className={sep} style={{ borderColor: "#e0e8f0" }}>
        <legend className={`${groupClass} float-left w-full`}>Twoja sytuacja</legend>
        <div className="clear-both grid gap-6 pt-6">
          {field("reason", { multiline: true })}
          {field("health", { multiline: true })}
          {/* 2026-10-27: bez pól „Jakie są Twoje oczekiwania i cele współpracy?” i „Dodatkowe informacje…” (do usunięcia na życzenie). */}
        </div>
      </fieldset>
      <div className={sep} style={{ borderColor: "#e0e8f0" }}>
        <Choices id={`${prefix}-source`} look={look} legend={F.sourceLabel} legendClass={groupClass} options={F.sources.map((s) => ({ value: s, label: s }))} value={values.source} onChange={set("source")} />
        {values.source === "Inne" && <Field id={`${prefix}-sourceOther`} look={look} field={{ label: F.sourceOther }} value={values.sourceOther} onChange={set("sourceOther")} className="mt-6" />}
      </div>
      <p className="mt-10 text-[16px]" style={{ color: MUTED }}>
        {F.requiredNote}
      </p>
      {/* Komentarz (2026-11-03, audyt P1): zgoda z linkami do regulaminu i polityki prywatności (dane o zdrowiu = dane
          szczególnej kategorii w RODO). Linki otwierają się w nowej karcie, żeby nie zgubić wpisanych danych. */}
      <div className="mt-8">
        <label htmlFor={`${prefix}-consent`} className="flex cursor-pointer items-start gap-3 text-[16px] leading-snug text-pretty" style={{ color: INK }}>
          <input
            id={`${prefix}-consent`}
            type="checkbox"
            checked={!!values.consent}
            onChange={(e) => set("consent")({ target: { value: e.target.checked ? "tak" : "" } })}
            aria-invalid={errors.consent ? "true" : undefined}
            aria-describedby={errors.consent ? `${prefix}-consent-err` : undefined}
            className="mt-0.5 h-5 w-5 shrink-0 cursor-pointer accent-[#B84A24]"
          />
          <span>
            Akceptuję{" "}
            <a href={`${import.meta.env.BASE_URL}regulamin#regulamin-wspolpracy`} target="_blank" rel="noreferrer" className="underline decoration-[#023055]/35 underline-offset-[4px] hover:decoration-[#e5683b]">
              Regulamin współpracy
            </a>{" "}
            i{" "}
            <a href={`${import.meta.env.BASE_URL}polityka-prywatnosci`} target="_blank" rel="noreferrer" className="underline decoration-[#023055]/35 underline-offset-[4px] hover:decoration-[#e5683b]">
              Politykę prywatności
            </a>{" "}
            {nbsp("oraz wyrażam zgodę na przetwarzanie podanych informacji o zdrowiu w celu oceny zgłoszenia.")}
            <span aria-hidden="true" style={{ color: HERO_CTA }}>
              {" "}
              *
            </span>
          </span>
        </label>
        {errors.consent && (
          <p id={`${prefix}-consent-err`} className="mt-3 text-[16px] font-medium" style={{ color: CORAL_TEXT }}>
            {errors.consent}
          </p>
        )}
      </div>
      <div className="mt-6 flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
        <button type="submit" disabled={sending} className={`inline-flex h-14 shrink-0 items-center justify-center rounded-full px-10 text-[16px] font-semibold whitespace-nowrap transition hover:opacity-90 disabled:cursor-wait disabled:opacity-60 max-sm:w-full lg:h-[64px] lg:px-10 lg:text-[16px] ${FOCUS}`} style={{ backgroundColor: CTA_BG, color: CTA_TEXT }}>
          {sending ? "Wysyłanie…" : CONTACT.cta}
        </button>
        <p role="alert" className="max-w-[30rem] text-[16px] leading-snug font-medium text-pretty" style={{ color: CORAL_TEXT }}>
          {failed && nbsp("Nie udało się wysłać zgłoszenia. Spróbuj ponownie za chwilę albo napisz na kontakt@dzula.pl.")}
        </p>
      </div>
    </form>
  );
}

const INPUT = {
  boxed: { cls: "rounded-2xl border bg-white px-6 focus:border-[#023055] focus:ring-2 focus:ring-[#023055]/15", style: (err) => ({ borderColor: err ? HERO_CTA : "#d5dde6" }) },
  soft: { cls: "rounded-2xl border-0 px-6 focus:shadow-[inset_0_0_0_2px_#023055]", style: (err) => ({ backgroundColor: "#f5f7f9", boxShadow: err ? `inset 0 0 0 2px ${HERO_CTA}` : undefined }) },
  lines: { cls: "border-0 border-b-[1.5px] bg-transparent px-0 focus:border-[#023055]", style: (err) => ({ borderColor: err ? HERO_CTA : "rgba(13,34,54,0.22)" }) },
};
function Field({ id, look, field, value = "", onChange, error, multiline = false, className = "", ...rest }) {
  const hintId = useId();
  const errId = useId();
  const st = INPUT[look];
  const props = {
    id,
    value,
    onChange,
    "aria-invalid": error ? true : undefined,
    "aria-describedby": [field.hint && hintId, error && errId].filter(Boolean).join(" ") || undefined,
    "aria-required": field.required || undefined,
    className: `font-urbanist w-full text-[16px] transition outline-none lg:text-[16px] ${st.cls} ${multiline ? "min-h-28 resize-y py-4" : "h-14"}`,
    style: { color: INK, ...st.style(error) },
    ...rest,
  };
  return (
    <div className={className}>
      <label htmlFor={id} className="block text-[16px] font-semibold" style={{ color: INK }}>
        {field.label}
        {field.required && (
          <span aria-hidden="true" style={{ color: HERO_CTA }}>
            {" "}
            *
          </span>
        )}
      </label>
      {field.hint && (
        <p id={hintId} className="mt-1 text-[16px] leading-snug" style={{ color: MUTED }}>
          {nbsp(field.hint)}
        </p>
      )}
      <div className="mt-2">{multiline ? <textarea rows={3} {...props} /> : <input type="text" {...props} />}</div>
      {error && (
        <p id={errId} className="mt-2 text-[16px] font-medium" style={{ color: CORAL_TEXT }}>
          {error}
        </p>
      )}
    </div>
  );
}

// fill: pills fill the form width (one per row on phones, two per row from sm, an odd last pill spans the row).
function Choices({ id, look, legend, legendClass, options, value, onChange, error, required = false, fill = false }) {
  const errId = useId();
  return (
    <fieldset aria-describedby={error ? errId : undefined}>
      <legend className={legendClass} style={{ color: INK }}>
        {legend}
        {required && (
          <span aria-hidden="true" style={{ color: HERO_CTA }}>
            {" "}
            *
          </span>
        )}
      </legend>
      <div className={`mt-6 gap-2 ${fill ? "grid sm:grid-cols-2" : "flex flex-wrap"}`}>
        {options.map((o, i) => {
          // Komentarz (2026-11-03): wybrana opcja w ciemnym granacie (INK).
          const checked = value === o.value;
          const idle = look === "soft" ? { backgroundColor: "#f5f7f9", color: INK } : { backgroundColor: "#ffffff", color: INK, boxShadow: `inset 0 0 0 1px ${error ? HERO_CTA : "#d5dde6"}` };
          const span = fill ? `justify-center text-center${i === options.length - 1 && options.length % 2 ? " sm:col-span-2" : ""}` : "";
          return (
            <label key={o.value} className={`inline-flex min-h-12 cursor-pointer items-center rounded-full px-6 text-[16px] font-medium transition-colors ${span} has-[:focus-visible]:outline-2 has-[:focus-visible]:outline-offset-[3px] has-[:focus-visible]:outline-[#023055]`} style={checked ? { backgroundColor: INK, color: CREAM } : idle}>
              <input id={i === 0 ? id : undefined} type="radio" name={id} value={o.value} checked={checked} onChange={onChange} className="sr-only" />
              {o.label}
            </label>
          );
        })}
      </div>
      {error && (
        <p id={errId} className="mt-4 text-[16px] font-medium" style={{ color: CORAL_TEXT }}>
          {error}
        </p>
      )}
    </fieldset>
  );
}
