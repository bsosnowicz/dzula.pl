// Stopka podstron (2026-11-03): ten sam układ co na stronie głównej (FooterBody z fb2/Footer.jsx), bez dodatkowego
// odstępu u góry na dłonie ze zdjęcia. Wcześniej osobna kopia z tą samą treścią.
import { FooterBody } from "./fb2/Footer";

export default function Footer({ link }) {
  return <FooterBody link={link} />;
}
