import obfuscator from 'javascript-obfuscator';
import { defineConfig, parseSync, type Plugin, Visitor } from 'vite';

/** "vite build --mode test": readable code for the coverage report, and the engine that only the tests use. */
const testPage: Plugin = {
  name: 'test-page',
  transformIndexHtml: { order: 'pre', handler: (html) => html.replace('/src/main.ts', '/tests/fixtures/main.ts') },
};

/** Building an engine reads these millions of times, and looking up a hidden name takes longer. */
const HOT = new Set(['data', 'length', 'push', ...Object.getOwnPropertyNames(Math)]);

/** Writes a.length as a['length'], which the obfuscator leaves alone if the name is in "reservedStrings". */
function quoteHotNames(code: string): string {
  const names: { name: string; start: number; end: number }[] = [];
  new Visitor({
    MemberExpression({ computed, optional, property }) {
      if (!computed && !optional && property.type === 'Identifier' && HOT.has(property.name)) names.push(property);
    },
  }).visit(parseSync('chunk.js', code).program);
  let quoted = '';
  let done = 0;
  for (const { name, start, end } of names.toSorted((a, b) => a.start - b.start)) {
    quoted += `${code.slice(done, start - 1)}['${name}']`; // without the dot
    done = end;
  }
  return quoted + code.slice(done);
}

/** Hides the names and texts in our code. Three.js is public, and the page shows the translations anyway. */
const obfuscate: Plugin = {
  name: 'obfuscate',
  apply: 'build',
  renderChunk(code, { moduleIds }) {
    if (moduleIds.every((id) => /\/node_modules\/|\/text\/|\/i18n\/ui\//.test(id))) return null;
    const result = obfuscator.obfuscate(quoteHotNames(code), {
      seed: 1, // the same code gives the same file, so browsers can keep it
      ignoreImports: true,
      stringArrayThreshold: 1,
      stringArrayEncoding: ['base64'],
      reservedStrings: [`^(${[...HOT].join('|')})$`],
    });
    return { code: result.getObfuscatedCode(), map: null };
  },
};

export default defineConfig(({ mode }) => {
  const testing = mode === 'test' && !process.env.VITEST;
  return {
    base: './', // works in any folder of a web server
    server: { port: 8080 },
    preview: { port: 8080 },
    plugins: [testing ? testPage : obfuscate],
    build: {
      outDir: testing ? 'dist-test' : 'dist',
      minify: !testing,
      target: 'es2022',
      sourcemap: testing, // the published page must not give away the source
      chunkSizeWarningLimit: 1200, // three.js
      // Three.js in a file of its own, which is not obfuscated
      rolldownOptions: { output: { codeSplitting: { groups: [{ name: 'three', test: /\/node_modules\/three\// }] } } },
    },
  };
});
