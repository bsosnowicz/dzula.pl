// Kopia x16/data.js dla Main Projekt Dzuła (2026-10-26) — wersja samodzielna, zmiany nie dotykają innych wersji.
import { briefContent as content } from "../../../data/content-brief";

// ══ Wspólne dane 16 podstron (Main100–Main103, 2026-10-22) ═══════════════════════════════════════════════════════════
// Treści z content-brief (brief.pdf + mail klienta). Copy lekko przeredagowane tylko tam, gdzie oznaczono („redakcja”):
// krótsze leady hero i zdania wstępu — sens bez zmian, bez nowych twierdzeń. Reszta 1:1.

export const content_ = content;
export const OFFER = content.offerPage;
export const ABOUT = content.aboutPage;
export const SPEAK = content.offerPage.speaking;
export const MEDIA_PHOTOS = content.pages.media.photos;
export const FAQ = content.faq;
export const FAQ_PAGE = content.pages.faq;
export const CONTACT = content.contact;
export const CAP = content.pages.contact.capacity;
export const CTA = content.packages.cta; // „Dołącz do listy oczekujących”
export const NAME = content.hero.name;
export const ROLE = content.hero.title;
export const MOTTO = content.hero.motto;
export const PROCESS_STEPS = content.process.steps;
export const CREDENTIALS = content.about.credentials;

export const TITLES = {
  oferta: content.pages.cooperation.title,
  oMnie: ABOUT.title,
  faq: FAQ.title,
  kontakt: CONTACT.title,
};

// Redakcja: krótsze leady (sens z briefu).
export const LEADS = {
  oferta: "To nie jest zakup jadłospisu, tylko okres wspólnej pracy: analizujemy Twoją sytuację, ustalamy priorytety, wdrażamy zmiany i na bieżąco dostosowujemy plan.",
  oMnie: ABOUT.lead,
  faq: "Krótkie odpowiedzi widzisz od razu, szczegóły rozwiniesz jednym kliknięciem.",
  kontakt: "Liczba osób, które mogę prowadzić jednocześnie, jest ograniczona. Jeśli teraz nie ma wolnego miejsca, dołączysz do listy oczekujących.",
};

export const SECONDARY = {
  oferta: { label: content.hero.ctaPrimary, to: "#jak-pracujemy" },
  oMnie: { label: content.hero.ctaSecondary, to: "#dlaczego" },
  faq: { label: FAQ_PAGE.unsureCta, to: "/kontakt#formularz" },
  kontakt: null,
};

// Fakty o współpracy (jak plakietki pod hero strony głównej).
export const TRUST = ["Współpraca online", "Odpowiedź zwykle w 24 h", "3 lub 6 miesięcy"];

// Brief: „Możemy przejść pełny cykl: analiza → wdrożenie → ocena → korekta”.
export const CYCLE = ["analiza", "wdrożenie", "ocena", "korekta"];

// Grupy „Co zawiera współpraca?” (nazwy grup — krótkie etykiety, jak w Main).
export const INCLUDE_GROUPS = [
  { title: "Analiza", from: 0, to: 5 },
  { title: "Konsultacje i plan", from: 5, to: 11 },
  { title: "Prowadzenie", from: 11, to: 15 },
  { title: "Zmiany w trakcie", from: 15, to: 17 },
];

export const FAQ_BY_ID = Object.fromEntries(FAQ.items.map((it) => [it.id, it]));

// „7 pytań”, „3 pytania”.
export const questions = (n) => `${n} ${n === 1 ? "pytanie" : n % 10 >= 2 && n % 10 <= 4 && (n % 100 < 10 || n % 100 >= 20) ? "pytania" : "pytań"}`;

// Krótka odpowiedź = pierwsze zdanie z briefu („Tak.”, „Nie.”, „Nie zawsze.” …), reszta = szczegóły.
export function splitAnswer(text) {
  const m = text.match(/^(.+?[.?!])\s+([\s\S]+)$/);
  return m ? [m[1], m[2]] : [text, ""];
}

// Tekst nad formularzem: pierwsze zdanie jako nagłówek, reszta jako akapit.
const [noteFirst, ...noteTail] = CONTACT.formNote.split(". ");
export const FORM_HEAD = `${noteFirst}.`;
export const FORM_REST = noteTail.join(". ");
// „Co dalej?” po wysłaniu — krok 3 i druga część komunikatu z briefu.
export const AFTER_SEND = `${CONTACT.steps[2].text} ${CONTACT.form.sentText.split(". ").slice(1).join(". ")}`;

export const asset = (path) => `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
// Zdjęcia (TYMCZASOWE — do podmiany na neutralne od klienta).
export const PHOTO = {
  studio: { src: asset("photos/portret-studio.jpg"), pos: "50% 25%", alt: "Sebastian Dzuła" },
  cutout: { src: asset("photos/hero-figma.png"), pos: "50% 0%", alt: "Sebastian Dzuła" },
  mysliciel: { src: asset("photos/portret-mysliciel.webp"), pos: "50% 20%", alt: "Sebastian Dzuła" },
  gala: { src: asset("photos/gala-red-carpet.jpg"), pos: "50% 18%", alt: "Sebastian Dzuła na gali" },
  stage: { src: asset("photos/stage-konferencja.jpg"), pos: "50% 85%", alt: "Sebastian Dzuła na scenie podczas wykładu" },
  podcast: { src: asset("photos/podcast-cityfit.jpg"), pos: "50% 40%", alt: "Sebastian Dzuła w studiu podcastu" },
  panel: { src: asset("photos/panel-dyskusyjny.jpg"), pos: "50% 0%", alt: "Sebastian Dzuła mówi do mikrofonu na scenie" },
  studioZero: { src: asset("photos/studio-zero.jpg"), pos: "50% 0%", alt: "Sebastian Dzuła w studiu nagraniowym" },
  podpis: { src: asset("brand/podpis.webp"), alt: `Podpis: ${content.hero.name}` },
};
