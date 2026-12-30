import type { EngineEntry } from '../types';
import './theme.css';

export const bmw: EngineEntry = {
  id: 'bmw',
  icon: '<path d="M3 13h26v11H3zM6 24v4h20v-4M4 13V9h24v4M6.500 9V5M10.300 9V5M14.100 9V5M17.900 9V5M21.700 9V5M25.500 9V5M7 16.500v4M11.500 16.500v4M16 16.500v4M20.500 16.500v4M25 16.500v4"/>',
  labels: {
    en: { name: 'BMW S54 six', note: '3.2 L, E46 M3' },
    bg: { name: 'BMW S54', note: '3,2 л, E46 M3' },
    ja: { name: 'BMW S54 直6', note: '3.2 L E46 M3' },
    zh: { name: '宝马 S54 直六', note: '3.2 升 E46 M3' },
    ar: { name: 'BMW S54 سداسي', note: '3.2 لتر، E46 M3' },
    de: { name: 'BMW S54, Reihe 6', note: '3,2 l, E46 M3' },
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
