import type { EngineEntry } from '../../../src/engines/types';

const tab = { name: 'Test motor', note: 'No cylinders' };
const text = () => import('./index').then((module) => ({ default: module.text }));

export const motor: EngineEntry = {
  id: 'motor',
  icon: '<circle cx="16" cy="16" r="10"/>',
  tabs: { en: tab, bg: tab, ja: tab, zh: tab, ar: tab, de: tab },
  load: () => import('./index'),
  text: { en: text, bg: text, ja: text, zh: text, ar: text, de: text },
};
