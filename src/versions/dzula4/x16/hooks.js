// Kopia x16/hooks.js dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useRef, useState } from "react";
import { FAQ_BY_ID } from "./data";

// ══ Hooki 16 podstron (Main100–Main103) — osobno od komponentów, żeby odświeżanie modułów działało ═══════════════

const reduced = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

// Pojawienie się w widoku przewijanego kontenera strony (raz). Ograniczenie ruchu: od razu.
export function useInView(threshold = 0.15) {
  const ref = useRef(null);
  const [inView, setInView] = useState(reduced);
  useEffect(() => {
    const el = ref.current;
    if (!el || inView) return undefined;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setInView(true);
          io.disconnect();
        }
      },
      { root: el.closest(".overflow-auto"), threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold, inView]);
  return [ref, inView];
}

// Otwarte pytania FAQ; /faq#id otwiera pytanie przy wejściu.
// extra — dodatkowe pytania spoza briefu (FAQ: „co-zawiera”, 2026-11-03), też otwierane kotwicą z adresu.
export function useFaqOpen(extra = []) {
  const [open, setOpen] = useState(() => {
    const id = typeof window !== "undefined" ? decodeURIComponent(window.location.hash.slice(1)) : "";
    return new Set(FAQ_BY_ID[id] || extra.includes(id) ? [id] : []);
  });
  const toggle = (id) =>
    setOpen((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  return [open, toggle];
}

// Formularz zgłoszeniowy — wysyłka przez POST /api/contact (functions/api/contact.js → Worker workers/mailer). Wymagane: imię i nazwisko, e-mail, wariant, „Z czym się
// zgłaszasz?” (założenie do potwierdzenia z klientem). ?wariant=3|6 w adresie zaznacza wariant.
// external — wariant wybrany poza formularzem (np. w hero); zmiana zaznacza go w formularzu.
export function useContactForm(form, prefix, external = "") {
  const [values, setValues] = useState(() => {
    const v = typeof window !== "undefined" ? new URLSearchParams(window.location.search).get("wariant") : "";
    return { variant: form.variants.some((o) => o.value === v) ? v : "", source: "" };
  });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);
  const [status, setStatus] = useState("idle"); // idle | sending | error
  const sentRef = useRef(null);
  useEffect(() => {
    if (external) setValues((s) => ({ ...s, variant: external })); // eslint-disable-line react-hooks/set-state-in-effect
  }, [external]);
  const set = (key) => (e) => {
    const value = e.target.value;
    setValues((s) => ({ ...s, [key]: value }));
    setErrors((er) => (er[key] ? { ...er, [key]: undefined } : er));
  };
  const submit = async (e) => {
    e.preventDefault();
    if (status === "sending") return;
    const er = {};
    for (const [key, field] of Object.entries(form.fields)) if (field.required && !values[key]?.trim()) er[key] = "To pole jest wymagane.";
    if (values.email?.trim() && !/^\S+@\S+\.\S+$/.test(values.email.trim())) er.email = "Wpisz poprawny adres e-mail.";
    if (!values.variant) er.variant = "Wybierz jedną z opcji.";
    // Komentarz (2026-11-03, audyt P1): formularz zbiera informacje o zdrowiu — bez zaznaczonej zgody nie da się go wysłać.
    if (!values.consent) er.consent = "Zaznacz zgodę, aby wysłać zgłoszenie.";
    setErrors(er);
    const first = Object.keys(er)[0];
    if (first) {
      document.getElementById(`${prefix}-${first}`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch(`${import.meta.env.BASE_URL}api/contact`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...values, consent: values.consent === "tak" }),
        // a request that hangs counts as failed, so the button never stays blocked
        signal: AbortSignal.timeout(15000),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
    } catch {
      setStatus("error");
      return;
    }
    setSent(true);
    requestAnimationFrame(() => sentRef.current?.focus());
  };
  return { values, errors, sent, sentRef, set, submit, sending: status === "sending", failed: status === "error" };
}
