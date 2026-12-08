import { defineConfig } from "@playwright/test"

const port = Number(process.env.PORT ?? 8000)

export default defineConfig({
  testDir: "./tests",
  testMatch: "**/*.spec.ts",
  outputDir: ".vite/playwright",
  reporter: "line",
  workers: 1,
  projects: [{ name: "firefox", use: { browserName: "firefox" } }],
  use: { baseURL: `http://127.0.0.1:${port}` },
  webServer: {
    command: `vp preview --host 127.0.0.1 --port ${port} --strictPort`,
    url: `http://127.0.0.1:${port}`,
    reuseExistingServer: true,
  },
})
