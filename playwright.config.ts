import { defineConfig } from '@playwright/test';
import { executablePath, SOFTWARE_GL } from './tests/browser.ts';

/** Build and serve the page. With PREBUILT=1 the folder is already there. */
const server = (port: number, mode: string) => ({
  command: `${process.env.PREBUILT ? '' : `npx vite build ${mode} && `}npx vite preview ${mode} --port ${port} --strictPort`,
  url: `http://localhost:${port}/`,
  reuseExistingServer: !process.env.CI,
});

export default defineConfig({
  testDir: 'tests/e2e',
  outputDir: 'test-results',
  snapshotPathTemplate: '{testDir}/screenshots/{arg}{ext}',
  fullyParallel: true,
  forbidOnly: Boolean(process.env.CI),
  workers: process.env.CI ? '100%' : 3,
  timeout: 240_000, // drawing without a graphics card is slow
  expect: { timeout: 60_000 },
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4173/',
    screenshot: 'only-on-failure',
    launchOptions: { executablePath, args: SOFTWARE_GL },
  },
  webServer: [
    server(4173, '--mode test'), // readable code for the coverage report, and the engine that only the tests use
    server(4174, ''), // the page as it is published
  ],
});
