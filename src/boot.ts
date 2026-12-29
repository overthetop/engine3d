import type { App } from './app/app';
import type { EngineEntry } from './engines/types';
import { I18n } from './i18n/i18n';
import { LANGUAGES, pickLanguage } from './i18n/languages';
import { errorText, showDiagnostic } from './ui/diagnostic';
import { byId, make } from './ui/dom';

declare global {
  interface Window {
    /** The running app, for tests and debugging. */
    __engine?: App;
  }
}

/** Open the page: language first, then the 3D code and the engine side by side. */
export async function boot(engines: readonly EngineEntry[]): Promise<void> {
  const query = new URLSearchParams(location.search);
  const i18n = new I18n(engines, pickLanguage(query));
  byId('cover').replaceChildren(make('div', LANGUAGES[i18n.language].loading, 'load'));
  if (!hasWebGl2()) return showDiagnostic(i18n, 'gl', 'getContext("webgl2") returned null');

  const first = engines.find(({ id }) => id === location.hash.slice(1)) ?? engines[0];
  let module: typeof import('./app/app');
  try {
    [module] = await Promise.all([import('./app/app'), first.load(), i18n.load(first.id)]);
  } catch (error) {
    return showDiagnostic(i18n, 'lib', errorText(error));
  }
  try {
    const app = await module.App.create({ engines, i18n, query, engine: first.id });
    window.__engine = app;
    await app.start();
  } catch (error) {
    console.error(error);
    showDiagnostic(i18n, 'start', errorText(error));
  }
}

function hasWebGl2(): boolean {
  const gl = document.createElement('canvas').getContext('webgl2');
  gl?.getExtension('WEBGL_lose_context')?.loseContext();
  return gl !== null;
}
