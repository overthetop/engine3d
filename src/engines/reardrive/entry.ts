import type { EngineEntry } from '../types';
import './theme.css';

export const reardrive: EngineEntry = {
  id: 'reardrive',
  icon: '<rect x="2" y="8" width="5" height="18" rx="2"/><rect x="25" y="8" width="5" height="18" rx="2"/><circle cx="16" cy="17" r="6.500"/><path d="M7 17h2.500M22.500 17h2.500M12 7V4M16 7V4M20 7V4M17 12.500l-3 4.500h4l-3 4.500"/>',
  labels: {
    en: { name: 'Tesla rear drive', note: '195 kW, oil-cooled' },
    bg: { name: 'Задвижване Tesla', note: '195 kW, с магнити' },
    ja: { name: 'テスラ後輪ドライブ', note: '195 kW 油冷式' },
    zh: { name: '特斯拉后驱动', note: '195 kW 油冷' },
    ar: { name: 'دفع تسلا الخلفي', note: '195 كيلوواط بتبريد زيتي' },
    de: { name: 'Tesla-Heckantrieb', note: '195 kW, ölgekühlt' },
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
