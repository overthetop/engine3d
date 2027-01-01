import type { EngineEntry } from '../types';
import './theme.css';

export const tank: EngineEntry = {
  id: 'tank',
  icon: '<path d="M3.500 11.500l5.500-5.500 7 7 7-7 5.500 5.500-6 6M3.500 11.500l6 6M6 14l5.500-5.500M26 14l-5.500-5.500"/><circle cx="16" cy="21.500" r="6"/><circle cx="16" cy="21.500" r="1.600"/><path d="M8 27.500h16"/>',
  labels: {
    en: { name: 'Tank V12', note: 'AVDS-1790, 29 L' },
    bg: { name: 'Танков V12', note: 'AVDS-1790, 29 л' },
    ja: { name: '戦車用V12', note: 'AVDS-1790、29 L' },
    zh: { name: '坦克V12', note: 'AVDS-1790，29升' },
    ar: { name: 'دبابة V12', note: 'AVDS-1790، 29 لترًا' },
    de: { name: 'Panzer-V12', note: 'AVDS-1790, 29 l' },
  },
  load: () => import('./index'),
  text: {
    en: () => import('./text/en'),
    bg: () => import('./text/bg'),
    ja: () => import('./text/ja'),
    zh: () => import('./text/zh'),
    ar: () => import('./text/ar'),
    de: () => import('./text/de'),
  },
};
