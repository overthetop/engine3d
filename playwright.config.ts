import { existsSync } from 'node:fs';
import { defineConfig } from '@playwright/test';

// Use a Chromium that is already on this machine, if there is one
const installed = '/opt/pw-browsers/chromium';
const executablePath = existsSync(installed) ? installed : undefined;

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
  expect: { timeout: 15_000 },
  reporter: process.env.CI ? [['github'], ['list']] : 'list',
  use: {
    baseURL: 'http://localhost:4173/',
    screenshot: 'only-on-failure',
    launchOptions: {
      executablePath,
      args: ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'],
    },
  },
  webServer: [
    server(4173, '--mode test'), // readable code for the coverage report, and the engine that only the tests use
    server(4174, ''), // the page as it is published
  ],
});
