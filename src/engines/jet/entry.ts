import type { EngineEntry } from '../types';
import './theme.css';

export const jet: EngineEntry = {
  id: 'jet',
  icon: '<path d="M5 6h9v20H5zM14 9l9 2v10l-9 2M23 12.500l5 3.500-5 3.500M5 16h23M9.500 6v20M18.500 10.200v11.600"/>',
  labels: {
    en: { name: 'Jet engine', note: 'CFM56-7B, 121 kN' },
    bg: { name: 'Реактивен двигател', note: 'CFM56-7B, 121 kN' },
    ja: { name: 'ジェットエンジン', note: 'CFM56-7B 121 kN' },
    zh: { name: '喷气发动机', note: 'CFM56-7B，121 千牛' },
    ar: { name: 'محرك نفاث', note: 'CFM56-7B، 121 ك.ن' },
    de: { name: 'Strahltriebwerk', note: 'CFM56-7B, 121 kN' },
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
