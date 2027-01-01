import type { EngineEntry } from '../types';
import './theme.css';

export const diesel: EngineEntry = {
  id: 'diesel',
  icon: '<path d="M5 12h22v13H5zM8 25v3h16v-3M7 12V7h18v5M10 7V4M14.7 7V4M19.3 7V4M24 7V4M10.500 12v8M16 12v8M21.500 12v8"/>',
  labels: {
    en: { name: 'VW 2.0 TDI', note: 'EA288 diesel' },
    bg: { name: 'VW 2.0 TDI', note: 'Дизел EA288' },
    ja: { name: 'VW 2.0 TDI', note: 'EA288 ディーゼル' },
    zh: { name: 'VW 2.0 TDI', note: 'EA288 柴油机' },
    ar: { name: 'VW 2.0 TDI', note: 'ديزل EA288' },
    de: { name: 'VW 2.0 TDI', note: 'EA288-Diesel' },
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
