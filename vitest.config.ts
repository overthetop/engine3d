import { defineConfig } from 'vitest/config';

export default defineConfig({
  test: {
    environment: 'jsdom',
    include: ['tests/{unit,engines}/**/*.test.ts'],
    setupFiles: ['tests/setup.ts'],
    restoreMocks: true,
    coverage: {
      provider: 'v8',
      include: ['src/**/*.ts'],
      reporter: ['json', 'text-summary'], // the 90% limit is on unit and browser tests together: tests/coverage.ts
      reportsDirectory: 'coverage/unit',
    },
  },
});
