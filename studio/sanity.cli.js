import { defineCliConfig } from "sanity/cli";

// projectId/dataset are public identifiers. `studioHost` -> dzula.sanity.studio.
export default defineCliConfig({
  api: { projectId: "07aze2ue", dataset: "production" },
  studioHost: "dzula",
  autoUpdates: true,
});
