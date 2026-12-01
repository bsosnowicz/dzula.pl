// Runs before `vite` / `vite build`: reads the published `strona` document from Sanity with a read-only token and
// writes src/data/cms.json. Any problem fails the build, so a broken or empty CMS never reaches production.
import { writeFileSync } from "node:fs";
import { createClient } from "@sanity/client";

try {
  process.loadEnvFile(".env.local");
} catch {
  // No .env.local (CI / Cloudflare): the token comes from the environment.
}

const token = process.env.SANITY_READ_TOKEN;
if (!token) {
  console.error("Missing SANITY_READ_TOKEN (sanity.io/manage → API → Tokens, role Viewer). See README → Panel CMS.");
  process.exit(1);
}

const client = createClient({
  projectId: "07aze2ue",
  dataset: "production",
  apiVersion: "2025-01-01",
  token,
  useCdn: false,
  perspective: "published",
});

// Image -> CDN url (resized, modern format) + hotspot for object-position.
const img = `{ "url": asset->url + "?w=1600&fit=max&auto=format", hotspot }`;
const query = `*[_id == "strona"][0]{
  prices,
  faqGroups[]{ id, title, items[]{ id, q, short, a } },
  testimonials[]{ name, topic, quote },
  google,
  patientCases[]{ name, problem, goal, change, effect },
  homeStats[]{ value, unit, label },
  aboutStats[]{ value, unit, label },
  photos{ "studio": studio${img}, "mysliciel": mysliciel${img}, "gala": gala${img}, "stage": stage${img}, "podcast": podcast${img} },
  mediaPhotos[]{ caption, alt, "image": image${img} }
}`;

const doc = await client.fetch(query);

const required = ["prices", "faqGroups", "testimonials", "google", "patientCases", "homeStats", "aboutStats", "photos", "mediaPhotos"];
const missing = doc ? required.filter((key) => doc[key] == null || (Array.isArray(doc[key]) && !doc[key].length)) : required;
if (missing.length) {
  console.error(`Sanity: missing or empty fields in the published "strona" document: ${missing.join(", ")}`);
  process.exit(1);
}

writeFileSync(new URL("../src/data/cms.json", import.meta.url), `${JSON.stringify(doc, null, 2)}\n`);
console.log("Sanity: content saved to src/data/cms.json");
