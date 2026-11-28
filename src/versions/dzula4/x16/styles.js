// Kopia x16/styles.js dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
// ══ Klasy typografii podstron — jedna skala jak na stronie głównej (Main133) ══════════════════════════════════════════
// Komentarz (2026-10-30): hierarchia ujednolicona na wszystkich stronach wg strony głównej — duży nagłówek sekcji, mniejsze
// tytuły kart, treść 16–18 px. Przy 1920 px: H1 ≈ 82 px, H2 68 px, H3 32 px, BODY 18 px.
// Interlinia (2026-11-17): tak, żeby polskie znaki (Ą, Ę pod linią, Ś, Ź, Ż, Ó nad nią) nie nachodziły na siebie między
// wierszami — H1/H2 120%, H3 i tytuły kart 130%, mniejsze nagłówki i pytania 135-140%, treść ok. 160%.
// Nagłówek sekcji — jak h2 sekcji strony głównej („Cztery filary…”, „Wybierz wariant współpracy”).
export const H2 = "font-urbanist text-[36px] leading-[1.2] font-bold tracking-[-0.03em] text-balance sm:text-[48px] lg:text-[56px] xl:text-[60px] 2xl:text-[68px]";
// Tytuł karty / podsekcji — jak tytuły kart kroków („Analiza sytuacji”) na stronie głównej.
export const H3 = "font-urbanist text-[24px] leading-[1.3] font-bold tracking-tight lg:text-[32px]";
export const BODY = "font-urbanist text-[16px] leading-relaxed text-pretty lg:text-[20px]";
// Duży tytuł hero (jak h1 strony głównej).
export const HERO_H1 = "font-urbanist leading-[1.2] font-bold tracking-[-0.035em] text-balance outline-none";
// Rozmiar h1 hero podstron — progi jak h1 strony głównej (2.6 → 3.3 → 4.2 → 4.7 → 5.1 rem), ten sam na każdej podstronie.
export const HERO_H1_SIZE = "text-[40px] sm:text-[52px] lg:text-[68px] xl:text-[76px] 2xl:text-[80px]";
