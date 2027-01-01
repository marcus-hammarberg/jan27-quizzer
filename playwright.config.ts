import { defineConfig, devices } from "@playwright/test";
import { defineBddConfig } from "playwright-bdd";

// Each deliberately broken copy in factory/prove.mjs gets its own port.
const port = Number(process.env.QUIZZER_TEST_PORT ?? 3100);

export default defineConfig({
  testDir: defineBddConfig({ features: "features/**/*.feature", steps: "features/steps/*.ts" }),
  forbidOnly: true,
  reporter: "list",
  use: { ...devices["Pixel 7"], baseURL: `http://localhost:${port}` },
  // The real production build, never a server left over from something else.
  webServer: { command: `npm run build && npm start -- -p ${port}`, port, reuseExistingServer: false },
});
