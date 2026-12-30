import type { EngineEntry } from '../types';
import './theme.css';

export const electric: EngineEntry = {
  id: 'electric',
  icon: '<circle cx="13" cy="18" r="9"/><circle cx="13" cy="18" r="3.500"/><path d="M13 9v3M13 24v3M4 18h3M19 18h3M6.600 11.600l2.200 2.200M17.200 22.200l2.200 2.200M6.600 24.400l2.200-2.200"/><path d="M25 3l-4.500 7H26l-4 6.500"/>',
  labels: {
    en: { name: 'Electric car drive', note: '150 kW, magnets' },
    bg: { name: 'Електрозадвижване', note: '150 kW, с магнити' },
    ja: { name: 'EV駆動ユニット', note: '150 kW 磁石式' },
    zh: { name: '电动汽车驱动单元', note: '150 kW 永磁' },
    ar: { name: 'محرك سيارة كهربائية', note: '150 كيلوواط بمغناطيس' },
    de: { name: 'Elektroantrieb (Auto)', note: '150 kW, Magnete' },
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
