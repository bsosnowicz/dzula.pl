// Kopia heroes/tokens.js dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { useEffect, useState } from "react";

// ══ Stałe, pomocnicze funkcje i hooki hero podstron (Main76–Main83) — osobno od komponentów (common.jsx), żeby
// odświeżanie modułów w trakcie pracy działało. Wszystkie wartości 1:1 ze strony głównej Main.

export const ACCENT = "#023055";
export const INK = "#0d2236";
export const MUTED = "#5c6b78";
export const CREAM = "#faf8f4";
export const NIGHT = "#061b2e";
// Tło kart podstron (Oferta, O mnie, FAQ, Kontakt). Komentarz (2026-10-30): subtelniejsza szarość (było #eef2f6 —
// kolor rozlania koła ze strony głównej, który zostaje w Main133).
export const FLOOD = "#f5f7f9";
export const SOFT_LINE = "#e0e8f0";
// Komentarz (2026-11-03, audyt P1): tło przycisków w ciemniejszym pomarańczu — #e5683b z napisem ma ok. 3,1:1.
// Od 2026-11-03 (komentarz): jaśniejszy, żywszy #D34317 z BIAŁYM napisem (CTA_TEXT) — 4,58:1, WCAG AA dla zwykłego tekstu
// (z kremowym byłoby 4,3:1). HERO_CTA zostaje do akcentów (kropki, węzły, kreski, ikony).
export const CTA_BG = "#D34317";
export const CTA_TEXT = "#ffffff";
export const HERO_CTA = "#e5683b"; // Main (2026-10-29): koral z „Main – nowa paleta” (było #B5533A) — tła, ikony, akcenty
// Ciemniejszy koral tylko do drobnego tekstu na jasnym tle (komunikaty błędów) — HERO_CTA na bieli ma za mały kontrast (3,2:1).
export const CORAL_TEXT = "#c9552b";
export const SKY = "#9CC3E6";
// Odcienie granatu z ekranu ładowania i logo-talerza (LOADER_SEGMENTS w Main) + najjaśniejszy błękit koła.
export const PLATE_TONES = ["#023055", "#2d5a82", "#6f93b5", "#b8cbdd", "#d9e4ee", "#4a76a0"];
export const DOT_BG = { backgroundImage: "radial-gradient(rgba(2,48,85,0.07) 1px, transparent 1px)", backgroundSize: "26px 26px" };
// Koło za zdjęciem w hero strony głównej.
export const DISC_BG = "radial-gradient(circle at 50% 35%, #ffffff 0%, #eef2f6 58%, #e0e8f0 100%)";
export const FOCUS = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#023055]";
export const FOCUS_LIGHT = "focus-visible:outline-2 focus-visible:outline-offset-[3px] focus-visible:outline-[#faf8f4]";
export const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";
// Lewa i prawa krawędź treści jak w sekcjach strony głównej (--gx z MAIN_PALETTE).
export const WRAP_X = "px-6 md:max-lg:px-10 lg:px-[var(--gx)]";
// Odstęp od góry: pod przezroczystą nawigacją (jak NPageTop).
export const NAV_PAD = { paddingTop: "calc(var(--nav-h, 89px) + clamp(28px, 5vh, 64px))" };
export const ANCHOR = "scroll-mt-[calc(var(--nav-h,89px)+24px)]";

// Komentarz (2026-11-02): twarda spacja zapisana kodem u00a0 — wcześniej w pliku stała zwykła spacja i sierotki nie były przyklejane.
export const nbsp = (text) => text.replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ").replace(/(^|[\s(„])([aiouwzAIOUWZ]) +/g, "$1$2 ");
export const pad2 = (n) => String(n).padStart(2, "0");
export const prefersReducedMotion = () => typeof window !== "undefined" && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

export function useReducedMotion() {
  const [reduced] = useState(prefersReducedMotion);
  return reduced;
}

// true po pierwszej klatce (+ opóźnienie po kurtynie) — jednorazowe wejścia elementów hero.
export function useEntered(delay = 0) {
  const [on, setOn] = useState(prefersReducedMotion);
  useEffect(() => {
    if (on) return undefined;
    const id = setTimeout(() => setOn(true), 60 + delay * 1000);
    return () => clearTimeout(id);
  }, [on, delay]);
  return on;
}

// Przewijany kontener strony (strona przewija się w .overflow-auto, nie w oknie).
export const scrollParent = (el) => el?.closest(".overflow-auto") ?? null;

// ── Tekst ──────────────────────────────────────────────────────────────────────────────────────────────────────────
// Tytuł podstrony: krój i kolor jak h1 strony głównej; rozmiar zależny od długości tytułu (Oferta ma najdłuższy).
export function heroTitleSize(title) {
  return title.length > 44
    ? "text-[36px] sm:text-[48px] lg:text-[56px] xl:text-[64px]"
    : "text-[40px] sm:text-[52px] lg:text-[68px] xl:text-[76px]";
}
export const TITLE = "font-urbanist leading-[1.2] font-bold tracking-tight text-balance outline-none";
export const LEAD = "font-urbanist text-[16px] leading-[1.6] text-pretty lg:text-[20px]";

// ── Odręczne ilustracje (kreska z filarów: kontur + drżenie z filtra szumu), rysowane raz przy wejściu ────────────────
const SPARKLE = (x, y, r) => `M${x} ${y - r} Q${x + r * 0.12} ${y - r * 0.12} ${x + r} ${y} Q${x + r * 0.12} ${y + r * 0.12} ${x} ${y + r} Q${x - r * 0.12} ${y + r * 0.12} ${x - r} ${y} Q${x - r * 0.12} ${y - r * 0.12} ${x} ${y - r}Z`;
// [ścieżki w granacie, akcenty w terakocie] w polu 160×120 (jak ilustracje filarów).
export const DOODLES = {
  // Kompas z filaru „Celem jest samodzielność”
  compass: [
    ["M80 26 A37 37 0 1 0 80.01 26", "M80 32 A31 31 0 1 0 80.01 32", "M80 36 L88 63 L80 90 L72 63 Z", "M72 63 L88 63", "M80 26 L80 31", "M80 95 L80 100", "M43 63 L48 63", "M112 63 L117 63", "M76 20 L76 10 L84 20 L84 10", "M38 33 L29 26", "M34 45 L24 43", "M122 33 L131 26", "M126 45 L136 43"],
    [SPARKLE(132, 90, 7), SPARKLE(28, 88, 5)],
  ],
  // Notes z odhaczonym punktem i ołówek (dawny filar „Nie zmieniamy wszystkiego naraz”)
  notes: [
    ["M36 22 L101 18.5 L104 103 L39 106 Z", "M50 24 Q48 14 54 14 Q59 14 57 23", "M64 23 Q62 13 68 13 Q73 13 71 22", "M78 22 Q76 12 82 12 Q87 12 85 21", "M49 39 L62 38.5 L62.5 51 L49.5 51.5 Z", "M50.5 45 L55 50 L66 34", "M70 45 L93 43.5", "M50 62 L63 61.5 L63.5 74 L50.5 74.5 Z", "M70 68.5 L88 67.5", "M51 84 L64 83.5 L64.5 96 L51.5 96.5 Z", "M71 90.5 L85 90"],
    ["M112 93 L134 42 L145 47 L123 98 Z", "M112 93 L113 107 L123 98", SPARKLE(118, 22, 6)],
  ],
  // Znak zapytania (FAQ) — kreska jak w dużym znaku z hero FAQ
  question: [
    ["M58 34 C58 16 72 9 84 10 C98 11 106 22 104 35 C102 48 84 51 82 66 V74"],
    ["M82 93 A4.5 4.5 0 1 0 82.01 93", SPARKLE(126, 30, 7), SPARKLE(36, 80, 5)],
  ],
  // Koperta z ołówkiem (Kontakt) — nowy rysunek w tym samym stylu
  envelope: [
    ["M30 34 L118 30 L121 96 L33 100 Z", "M30 34 L76 70 L118 30", "M33 100 L64 66", "M121 96 L90 64"],
    ["M128 100 L146 58 L154 62 L136 104 Z", "M128 100 L129 110 L136 104", SPARKLE(28, 22, 6)],
  ],
  // ── „W czym najczęściej pomagam?” na Ofercie (2026-10-30), po jednym rysunku na obszar ──
  // Zdrowie i wyniki badań: podkładka z wynikami i linią tętna, kropla krwi
  badania: [
    ["M34 20 L96 18 L98 108 L36 110 Z", "M54 20 L54 12 L76 11 L76 19", "M46 38 L84 37", "M46 48 L72 47.5", "M44 72 L56 72 L61 60 L68 86 L74 64 L78 72 L88 72", "M46 96 L74 95"],
    ["M126 44 C118 56 113 63 113 71 A13 13 0 0 0 139 71 C139 63 134 56 126 44 Z", "M120 72 Q121 78 126 80", SPARKLE(132, 20, 6)],
  ],
  // Przewód pokarmowy: przełyk, żołądek i pętle jelit, bąbelki
  jelita: [
    ["M58 6 L58 22", "M70 6 L70 20", "M58 22 C52 28 46 36 46 46 C46 60 58 66 72 64 C90 62 104 52 102 38 C100 26 88 22 80 28 C74 32 70 28 70 20", "M62 72 C50 74 42 80 44 90 C46 100 60 100 62 92 C64 84 78 82 80 92 C82 102 96 104 100 94 C104 84 98 76 90 74"],
    ["M120 34 A6 6 0 1 0 120.01 34", "M132 58 A4 4 0 1 0 132.01 58", "M116 78 A3 3 0 1 0 116.01 78", SPARKLE(26, 30, 6)],
  ],
  // Masa ciała i redukcja: waga łazienkowa ze wskazówką, taśma krawiecka
  waga: [
    ["M30 50 Q30 40 40 40 L98 40 Q108 40 108 50 L108 100 Q108 108 98 108 L40 108 Q30 108 30 100 Z", "M50 68 A19 19 0 0 1 88 68", "M50 68 L88 68", "M69 68 L77 55", "M46 90 L92 90"],
    ["M118 26 C136 34 140 58 128 72 C118 84 122 100 140 104", "M124 30 L120 36", "M134 44 L128 46", "M132 62 L126 60", SPARKLE(24, 24, 6)],
  ],
  // Codzienny sposób odżywiania: talerz ze sztućcami, listek, zegar
  talerz: [
    ["M80 32 A34 34 0 1 0 80.01 32", "M80 43 A23 23 0 1 0 80.01 43", "M34 44 L34 104", "M27 44 L27 56 Q27 62 34 62 Q41 62 41 56 L41 44", "M126 44 Q138 56 132 72 L126 72", "M126 44 L126 104"],
    ["M68 80 Q78 60 94 64 Q88 82 68 80 Z", "M72 76 Q80 70 88 68", "M140 14 A10 10 0 1 0 140.01 14", "M140 24 L140 18", "M140 24 L145 26"],
  ],
};
