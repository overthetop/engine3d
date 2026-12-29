import type { I18n } from '../i18n/i18n';
import { byId, make } from './dom';

/** Why the page cannot show the engine: no WebGL, a file is missing, start-up failed, or the graphics context is gone. */
export type Problem = 'gl' | 'lib' | 'start' | 'lost';

const cover = () => byId('cover');

/** Cover the page with an explanation and what to try. */
export function showDiagnostic({ t, list }: Pick<I18n, 't' | 'list'>, problem: Problem, detail: string): void {
  const reload = make('button', t('reload'), 'tool');
  reload.onclick = () => location.reload();
  const box = make(
    'div',
    [
      make('h2', t(`${problem}Title`)),
      make('p', t(`${problem}Text`)),
      make(
        'ul',
        list(`${problem}Hints`).map((hint) => make('li', hint)),
      ),
      make('code', detail),
      reload,
    ],
    'diag',
  );
  box.setAttribute('role', 'alert');
  cover().replaceChildren(box);
  cover().classList.remove('done');
}

/** Uncover the page. */
export function hideCover(): void {
  cover().classList.add('done');
}

export const errorText = (error: unknown): string => (error instanceof Error ? error.message : String(error));
