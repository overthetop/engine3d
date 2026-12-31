import type { EngineEntry } from '../types';
import './theme.css';

export const tsi: EngineEntry = {
  id: 'tsi',
  icon: '<path d="M4 14h13v11H4zM6 14v-4h9v4M6.500 10V7.500M9.500 10V7.500M12.500 10V7.500M6.500 25v3h8v-3M7.500 17.500v3.500M10.500 17.500v3.500M13.500 17.500v3.500M17 16h6.500a5 5 0 0 1 5 5v4H17z"/><path d="M23.500 6.500l-3 4.500h4l-3 4"/>',
  labels: {
    en: { name: 'VW 1.5 TSI Hybrid', note: '1.5 L turbo, evo2' },
    bg: { name: 'VW 1.5 TSI Hybrid', note: '1,5 л турбо, evo2' },
    ja: { name: 'VW 1.5 TSI Hybrid', note: '1.5 L ターボ evo2' },
    zh: { name: '大众 1.5 TSI 混动', note: '1.5 升涡轮 evo2' },
    ar: { name: 'VW 1.5 TSI Hybrid', note: '1.5 لتر توربو، evo2' },
    de: { name: 'VW 1.5 TSI Hybrid', note: '1,5 l Turbo, evo2' },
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
