// @ts-check
import { mkdirSync } from 'node:fs';
import { release, tmpdir } from 'node:os';
import { join } from 'node:path';
import { defineConfig, devices } from '@playwright/test';

const PORT = 4321;

// macOS 27 protects the user's Firefox application data even for headless runs.
// Give only Playwright's Firefox its own application data directory.
function firefoxLaunchOptions() {
  if (process.platform !== 'darwin' || parseInt(release(), 10) < 27 || process.env.CFFIXED_USER_HOME) return {};
  const home = join(tmpdir(), 'sensehire-playwright-firefox');
  mkdirSync(home, { recursive: true, mode: 0o700 });
  return { env: { ...process.env, CFFIXED_USER_HOME: home } };
}

export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: `http://localhost:${PORT}`,
    trace: 'retain-on-failure',
  },
  webServer: {
    command: `node build.mjs && node tools/serve.mjs docs ${PORT}`,
    url: `http://localhost:${PORT}/`,
    reuseExistingServer: true,
    timeout: 60_000,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'], launchOptions: firefoxLaunchOptions() } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile-chrome', use: { ...devices['Pixel 7'] }, testMatch: ['**/mobile.spec.mjs', '**/pages.spec.mjs'] },
    { name: 'mobile-safari', use: { ...devices['iPhone 14'] }, testMatch: ['**/mobile.spec.mjs', '**/pages.spec.mjs'] },
  ],
});
