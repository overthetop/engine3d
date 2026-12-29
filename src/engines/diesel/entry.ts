import type { EngineEntry } from '../types';
import './theme.css';

export const diesel: EngineEntry = {
  id: 'diesel',
  icon: '<path d="M5 12h22v13H5zM8 25v3h16v-3M7 12V7h18v5M10 7V4M14.7 7V4M19.3 7V4M24 7V4M10.500 12v8M16 12v8M21.500 12v8"/>',
  labels: {
    en: { name: 'Diesel inline-4', note: '2.0 L turbo' },
    bg: { name: 'Редови дизел', note: '2,0 л турбо' },
    ja: { name: '直4ディーゼル', note: '2.0 L ターボ' },
    zh: { name: '直列四缸柴油机', note: '2.0 升涡轮' },
    ar: { name: 'ديزل 4 أسطوانات', note: '2.0 لتر توربو' },
    de: { name: 'Diesel, 4 Zylinder', note: '2,0 l Turbo' },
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
