import { defineConfig, devices } from "@playwright/test"

export default defineConfig({
  testDir: "./tests/specs",
  outputDir: "./tests/results",
  timeout: 60000,
  expect: {
    timeout: 10000,
  },
  fullyParallel: false,
  workers: 1,
  reporter: [["list"], ["html", { outputFolder: "./tests/report" }]],
  use: {
    baseURL: "http://127.0.0.1:8780",
    trace: "on-first-retry",
    screenshot: "only-on-failure",
    video: "retain-on-failure",
  },
  webServer: [
    {
      command: "npm run build && PORT=8780 node tests/utils/serve-public.mjs",
      port: 8780,
      reuseExistingServer: false,
      timeout: 120000,
    },
    {
      command: "PORT=8781 npm run cms:proxy",
      port: 8781,
      reuseExistingServer: false,
      timeout: 120000,
    },
  ],
  projects: [
    {
      name: "chromium",
      use: { ...devices["Desktop Chrome"] },
    },
    {
      name: "Mobile Chrome",
      use: { ...devices["Pixel 5"] },
    },
  ],
})
