// Contact form -> e-mail to Sebastian. Called only by the site's Pages Function (service binding), with the form
// as JSON: { variant, name, age, email, occupation, reason, health, source, sourceOther, consent, website }.
// Replies go straight to the person who filled in the form (replyTo).

const TO = "kontakt@dzula.pl";
const FROM = { email: "formularz@dzula.pl", name: "Strona dzula.pl" };
// the form's variant values (contact.form.variants in src/data/content-brief.js)
const VARIANTS = { 3: "Współpraca 3-miesięczna", 6: "Współpraca 6-miesięczna", "nie-wiem": "Nie wiem, która będzie odpowiednia" };
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const json = (status, body = { ok: status === 200 }) =>
  new Response(JSON.stringify(body), { status, headers: { "content-type": "application/json" } });

// single-line field: no line breaks (they end up in the subject), trimmed, capped
const line = (v, max) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim().slice(0, max) : "");
const block = (v) => (typeof v === "string" ? v.trim().slice(0, 5000) : "");

export default {
  async fetch(request, env) {
    if (request.method !== "POST") return json(405, { ok: false });

    let form;
    try {
      form = await request.json();
    } catch {
      return json(400, { ok: false, error: "invalid" });
    }

    // honeypot: the hidden "website" field is only ever filled in by bots - pretend it went through
    if (form.website) return json(200);

    const name = line(form.name, 100);
    const email = line(form.email, 200);
    const variant = Object.hasOwn(VARIANTS, form.variant) ? VARIANTS[form.variant] : "";
    const reason = block(form.reason);
    if (!name || !EMAIL_RE.test(email) || !variant || !reason || form.consent !== true) {
      return json(400, { ok: false, error: "invalid" });
    }
    const source = line(form.source, 100);

    const text = [
      `Nowe zgłoszenie ze strony dzula.pl`,
      ``,
      `Imię i nazwisko: ${name}`,
      `E-mail: ${email}`,
      `Wiek: ${line(form.age, 20) || "-"}`,
      `Czym się zajmuje: ${line(form.occupation, 200) || "-"}`,
      `Interesuje mnie: ${variant}`,
      `Skąd wie o stronie: ${source === "Inne" ? `Inne: ${line(form.sourceOther, 200) || "-"}` : source || "-"}`,
      `Zgoda (regulamin, polityka prywatności, informacje o zdrowiu): tak (${new Date().toISOString()})`,
      ``,
      `Z czym się zgłasza:`,
      reason,
      ``,
      `Zdrowie:`,
      block(form.health) || "(brak)",
      ``,
      `Odpowiedz na tego maila, aby napisać bezpośrednio do ${name}.`,
    ].join("\n");

    try {
      await env.EMAIL.send({
        to: TO,
        from: FROM,
        replyTo: { email, name },
        subject: `Zgłoszenie: ${variant} | ${name}`,
        text,
      });
    } catch (e) {
      console.error("send failed", e.code, e.message);
      return json(502, { ok: false, error: "send_failed" });
    }
    return json(200);
  },
};
