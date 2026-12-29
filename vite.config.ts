import { defineConfig, type Plugin } from 'vite';

/** "vite build --mode test": readable code for the coverage report, and the engine that only the tests use. */
const testPage: Plugin = {
  name: 'test-page',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('/src/main.ts', '/tests/fixtures/main.ts') },
};

export default defineConfig(({ mode }) => {
  const testing = mode === 'test' && !process.env.VITEST;
  return {
    base: './', // works in any folder of a web server
    server: { port: 8080 },
    preview: { port: 8080 },
    plugins: testing ? [testPage] : [],
    build: {
      outDir: testing ? 'dist-test' : 'dist',
      minify: !testing,
      target: 'es2022',
      sourcemap: true,
      chunkSizeWarningLimit: 1200, // three.js
    },
  };
});
