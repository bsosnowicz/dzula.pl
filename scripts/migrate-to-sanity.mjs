// One-off: uploads scripts/cms-seed.json (the content the site had before the CMS) as the `strona` document,
// uploading every image it references from public/ first. Re-running replaces the whole document.
//
//   SANITY_WRITE_TOKEN=... npm run migrate      (token role Editor — delete it in sanity.io/manage right after)
import { createReadStream, readFileSync } from "node:fs";
import { basename } from "node:path";
import { randomUUID } from "node:crypto";
import { createClient } from "@sanity/client";

const token = process.env.SANITY_WRITE_TOKEN;
if (!token) {
  console.error("Missing SANITY_WRITE_TOKEN.");
  process.exit(1);
}

const client = createClient({ projectId: "07aze2ue", dataset: "production", apiVersion: "2025-01-01", token, useCdn: false });
const seed = JSON.parse(readFileSync(new URL("./cms-seed.json", import.meta.url), "utf8"));

// Sanity array items need a stable _key; objects inside arrays get one recursively.
const keyed = (value) =>
  Array.isArray(value)
    ? value.map((item) => (item && typeof item === "object" ? { _key: randomUUID().slice(0, 12), ...keyed(item) } : item))
    : value && typeof value === "object"
      ? Object.fromEntries(Object.entries(value).map(([k, v]) => [k, keyed(v)]))
      : value;

// Hotspot must stay inside the image: the box shrinks near the edges (only x/y are used by the site).
const hotspot = ({ x, y }) => {
  const size = (v) => Math.max(0.01, Math.min(0.3, 2 * Math.min(v, 1 - v)));
  const clamp = (v) => Math.min(0.995, Math.max(0.005, v));
  return { _type: "sanity.imageHotspot", x: clamp(x), y: clamp(y), width: size(x), height: size(y) };
};

const uploaded = new Map();
const image = async ({ path, x, y }) => {
  if (!uploaded.has(path)) {
    const asset = await client.assets.upload("image", createReadStream(new URL(`../public/${path}`, import.meta.url)), { filename: basename(path) });
    uploaded.set(path, asset._id);
    console.log(`  uploaded ${path}`);
  }
  return { _type: "image", asset: { _type: "reference", _ref: uploaded.get(path) }, hotspot: hotspot({ x, y }) };
};

const photos = {};
for (const [key, value] of Object.entries(seed.photos)) photos[key] = await image(value);
const mediaPhotos = [];
for (const { image: value, ...rest } of seed.mediaPhotos) mediaPhotos.push({ ...rest, image: await image(value) });

const texts = { ...seed };
delete texts.photos;
delete texts.mediaPhotos;
await client.createOrReplace({ _id: "strona", _type: "strona", ...keyed(texts), photos, mediaPhotos: keyed(mediaPhotos) });
console.log("Done: document `strona` published.");
