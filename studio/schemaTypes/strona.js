import { defineArrayMember, defineField, defineType } from "sanity";

const ID_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const ID_HELP = "Kotwica w adresie (np. /faq#raty): małe litery, cyfry i myślniki. Nie zmieniaj jej w istniejących pozycjach — psuje to linki.";

const id = (title) =>
  defineField({
    name: "id",
    title,
    type: "string",
    description: ID_HELP,
    validation: (r) => r.required().regex(ID_PATTERN, { name: "kotwica" }),
  });

const tier = (title) =>
  defineField({
    name: title === "3 miesiące" ? "short" : "long",
    title,
    type: "object",
    fields: [
      defineField({ name: "name", title: "Nazwa", type: "string", validation: (r) => r.required() }),
      defineField({
        name: "price",
        title: "Cena (zł)",
        type: "number",
        description: "Sama liczba, bez „zł”.",
        validation: (r) => r.required().integer().positive(),
      }),
      defineField({ name: "payment", title: "Płatność", type: "string", validation: (r) => r.required() }),
    ],
  });

const photo = (name, title) =>
  defineField({ name, title, type: "image", options: { hotspot: true }, validation: (r) => r.required() });

const stats = (name, title, valueType) =>
  defineField({
    name,
    title,
    type: "array",
    group: "liczby",
    description: "Dokładnie 3 pozycje (układ strony ma 3 kolumny).",
    validation: (r) => r.required().length(3),
    of: [
      defineArrayMember({
        type: "object",
        fields: [
          defineField({ name: "value", title: "Liczba", type: valueType, validation: (r) => r.required() }),
          defineField({ name: "unit", title: "Dopisek (np. +, h, %)", type: "string" }),
          defineField({ name: "label", title: "Podpis", type: "string", validation: (r) => r.required() }),
        ],
        preview: { select: { title: "label", value: "value", unit: "unit" }, prepare: ({ title, value, unit }) => ({ title: `${value}${unit ?? ""}`, subtitle: title }) },
      }),
    ],
  });

export const strona = defineType({
  name: "strona",
  title: "Treść strony",
  type: "document",
  groups: [
    { name: "ceny", title: "Ceny", default: true },
    { name: "faq", title: "FAQ" },
    { name: "opinie", title: "Opinie" },
    { name: "przemiany", title: "Przemiany pacjentów" },
    { name: "liczby", title: "Liczby" },
    { name: "zdjecia", title: "Zdjęcia" },
  ],
  fields: [
    defineField({
      name: "prices",
      title: "Warianty współpracy",
      type: "object",
      group: "ceny",
      description: "Kwota „2 × 3 miesiące” i wiersz „Cena” w porównaniu liczą się same z tych cen.",
      validation: (r) => r.required(),
      fields: [tier("3 miesiące"), tier("6 miesięcy")],
    }),

    defineField({
      name: "faqGroups",
      title: "Kategorie pytań",
      type: "array",
      group: "faq",
      validation: (r) =>
        r.required().min(1).custom((groups = []) => {
          const ids = groups.flatMap((g) => (g.items ?? []).map((q) => q.id)).filter(Boolean);
          const dup = ids.find((x, i) => ids.indexOf(x) !== i);
          return dup ? `Kotwica „${dup}” jest użyta w więcej niż jednym pytaniu.` : true;
        }),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "title", title: "Nazwa kategorii", type: "string", validation: (r) => r.required() }),
            id("Kotwica kategorii"),
            defineField({
              name: "items",
              title: "Pytania",
              type: "array",
              validation: (r) => r.required().min(1),
              of: [
                defineArrayMember({
                  type: "object",
                  fields: [
                    defineField({ name: "q", title: "Pytanie", type: "string", validation: (r) => r.required() }),
                    id("Kotwica pytania"),
                    defineField({
                      name: "short",
                      title: "Krótka odpowiedź",
                      type: "string",
                      description: "Widoczna od razu pod pytaniem. Puste = pierwsze zdanie pełnej odpowiedzi.",
                    }),
                    defineField({ name: "a", title: "Pełna odpowiedź", type: "text", rows: 5, validation: (r) => r.required() }),
                  ],
                  preview: { select: { title: "q", subtitle: "short" } },
                }),
              ],
            }),
          ],
          preview: { select: { title: "title", items: "items" }, prepare: ({ title, items }) => ({ title, subtitle: `${items?.length ?? 0} pytań` }) },
        }),
      ],
    }),

    defineField({
      name: "testimonials",
      title: "Opinie na stronie głównej",
      type: "array",
      group: "opinie",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Imię", type: "string", validation: (r) => r.required() }),
            defineField({ name: "topic", title: "Temat (np. „Redukcja masy ciała · 6 miesięcy”)", type: "string", validation: (r) => r.required() }),
            defineField({ name: "quote", title: "Opinia (bez cudzysłowu)", type: "text", rows: 3, validation: (r) => r.required() }),
          ],
          preview: { select: { title: "name", subtitle: "quote" } },
        }),
      ],
    }),
    defineField({
      name: "google",
      title: "Opinie Google",
      type: "object",
      group: "opinie",
      validation: (r) => r.required(),
      fields: [
        defineField({ name: "rating", title: "Średnia ocena (np. 4,9)", type: "string", validation: (r) => r.required().regex(/^\d,\d$/, { name: "ocena" }) }),
        defineField({ name: "count", title: "Liczba opinii", type: "number", validation: (r) => r.required().integer().min(0) }),
        defineField({ name: "url", title: "Link do opinii", type: "url", validation: (r) => r.required().uri({ scheme: ["https"] }) }),
      ],
    }),

    defineField({
      name: "patientCases",
      title: "Przemiany pacjentów (O mnie)",
      type: "array",
      group: "przemiany",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Imię (zmienione)", type: "string", validation: (r) => r.required() }),
            defineField({ name: "problem", title: "Problem", type: "text", rows: 4, validation: (r) => r.required() }),
            defineField({ name: "goal", title: "Cel współpracy", type: "text", rows: 4, validation: (r) => r.required() }),
            defineField({ name: "change", title: "Co udało się zmienić", type: "text", rows: 4, validation: (r) => r.required() }),
            defineField({
              name: "effect",
              title: "Efekty",
              type: "text",
              rows: 4,
              description: "Pogrubienie: otocz fragment podwójnymi gwiazdkami, np. **9 cm mniej**.",
              validation: (r) => r.required(),
            }),
          ],
          preview: { select: { title: "name", subtitle: "problem" } },
        }),
      ],
    }),

    stats("homeStats", "Liczby na stronie głównej", "number"),
    stats("aboutStats", "Liczby na stronie O mnie", "string"),

    defineField({
      name: "photos",
      title: "Portrety",
      type: "object",
      group: "zdjecia",
      description: "Kliknij zdjęcie i ustaw punkt skupienia (hotspot) — ta część zawsze zostanie w kadrze.",
      validation: (r) => r.required(),
      fields: [
        photo("studio", "Portret w studiu (Oferta, O mnie, Kontakt)"),
        photo("mysliciel", "Portret „myśliciel” (Oferta, O mnie)"),
        photo("gala", "Zdjęcie z gali (Oferta, O mnie)"),
        photo("stage", "Scena na konferencji (O mnie)"),
        photo("podcast", "Studio podcastu (O mnie)"),
      ],
    }),
    defineField({
      name: "mediaPhotos",
      title: "Galeria „Media i wystąpienia”",
      type: "array",
      group: "zdjecia",
      validation: (r) => r.required().min(1),
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            photo("image", "Zdjęcie"),
            defineField({ name: "caption", title: "Podpis", type: "string", validation: (r) => r.required() }),
            defineField({ name: "alt", title: "Opis dla niewidomych (alt)", type: "string", validation: (r) => r.required() }),
          ],
          preview: { select: { title: "caption", media: "image" } },
        }),
      ],
    }),
  ],
  preview: { prepare: () => ({ title: "Treść strony" }) },
});
