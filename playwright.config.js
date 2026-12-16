// @ts-check
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests',
  // Cada teste usa um contexto isolado; três workers reduzem o tempo do CI
  // sem executar todos os cenários simultaneamente dentro do mesmo arquivo.
  fullyParallel: false,
  workers: process.env.CI ? 3 : undefined,
  timeout: 30_000,
  globalTimeout: process.env.CI ? 35 * 60 * 1000 : 0,
  expect: {
    timeout: 10_000,
  },
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: [['list'], ['html']],
  use: {
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    actionTimeout: 15_000,
    navigationTimeout: 30_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
  ],
});
