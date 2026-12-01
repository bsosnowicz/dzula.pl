import { buildLegacyTheme, defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { strona } from "./schemaTypes/strona";

const SINGLETON = "strona";

// The whole editable content is one `strona` document: the desk opens it directly, and the editor can't create
// another one or delete/unpublish it (the site build fails without it).
export default defineConfig({
  name: "dzula",
  title: "dzula.pl — treść strony",
  projectId: "07aze2ue",
  dataset: "production",
  theme: buildLegacyTheme({
    "--black": "#0b1f33",
    "--white": "#faf8f4",
    "--component-bg": "#faf8f4",
    "--component-text-color": "#023055",
    "--brand-primary": "#023055",
    "--default-button-color": "#023055",
    "--default-button-primary-color": "#e5683b",
    "--state-warning-color": "#e5683b",
  }),
  plugins: [
    structureTool({
      structure: (S) =>
        S.list()
          .title("Treść")
          .items([S.listItem().title("Treść strony").child(S.document().schemaType(SINGLETON).documentId(SINGLETON))]),
    }),
  ],
  schema: {
    types: [strona],
    templates: (prev) => prev.filter((t) => t.schemaType !== SINGLETON),
  },
  document: {
    newDocumentOptions: (prev) => prev.filter((item) => item.templateId !== SINGLETON),
    actions: (prev, { schemaType }) =>
      schemaType === SINGLETON ? prev.filter(({ action }) => !["delete", "duplicate", "unpublish"].includes(action)) : prev,
  },
});
