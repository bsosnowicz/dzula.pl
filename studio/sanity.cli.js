import { defineCliConfig } from "sanity/cli";

// projectId/dataset are public identifiers. `studioHost` -> dzula.sanity.studio.
export default defineCliConfig({
  api: { projectId: "07aze2ue", dataset: "production" },
  studioHost: "dzula",
  deployment: { appId: "lokzdn8i06679xtm34zq4zd6", autoUpdates: true },
});
