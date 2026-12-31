import type { EngineText, PartText } from '../engines/types';
import type { TextKey } from '../i18n/types';
import type { Basis, PartDefinition } from '../modeling/definition';
import { make } from './dom';
import type { UiContext } from './types';

const BASIS = {
  published: 'basisPublished',
  partly: 'basisPartly',
  estimated: 'basisEstimated',
} as const satisfies Record<Basis, TextKey>;

/** What a mechanic wants to know: what comes off first, facts for the work, and how far the model can be trusted. */
export function repairSection(
  { i18n: { t }, commands }: UiContext,
  { basis, removeFirst = [] }: PartDefinition,
  { service = [] }: PartText,
  { parts, repairNote }: EngineText,
): HTMLElement[] {
  if (!basis) return [];
  const steps = removeFirst.map((id) => {
    const button = make('button', parts[id].name, 'tool');
    button.onclick = () => commands.select(id);
    return make('li', [button]);
  });
  const section = make(
    'section',
    [
      make('h3', t('repair')),
      make('p', t(steps.length ? 'takeOffFirst' : 'takeOffNothing')),
      ...(steps.length ? [make('ul', steps, 'takeOff')] : []),
      ...(service.length ? [make('ul', service.map((fact) => make('li', fact)))] : []), // prettier-ignore
      make('p', t(BASIS[basis]), 'small'),
      ...(repairNote ? [make('p', repairNote, 'small')] : []),
    ],
    'repair',
  );
  return [section];
}
