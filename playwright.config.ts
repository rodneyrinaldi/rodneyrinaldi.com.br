import { defineConfig, devices } from "@playwright/test";

// Set E2E_PORT when another local project already uses 3100.
const PORT = Number(process.env.E2E_PORT ?? 3100);

// End-to-end tests run against the production build (`next start`), in the Chrome installed on the
// machine, so no browser download is needed.
export default defineConfig({
  testDir: "tests/e2e",
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: process.env.CI ? "github" : "list",
  use: { baseURL: `http://localhost:${PORT}`, trace: "retain-on-failure" },
  projects: [
    {
      name: "desktop",
      use: { ...devices["Desktop Chrome"], channel: "chrome", viewport: { width: 1440, height: 900 } },
    },
    { name: "mobile", use: { ...devices["Pixel 7"], channel: "chrome" } },
  ],
  webServer: {
    command: `npx next start -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: !process.env.CI,
    timeout: 60_000,
    // the tests never touch the real database, even with a filled .env.local
    env: { SUPABASE_URL: "", SUPABASE_SECRET_KEY: "", SUPABASE_SCHEMA: "" },
  },
});
