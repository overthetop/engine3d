import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // works in any folder of a web server
  build: {
    target: 'es2023',
    sourcemap: true,
    chunkSizeWarningLimit: 700, // three.js
  },
});
