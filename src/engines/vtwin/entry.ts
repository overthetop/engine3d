import type { EngineEntry } from '../types';
import './theme.css';

export const vtwin: EngineEntry = {
  id: 'vtwin',
  icon: '<circle cx="16" cy="23" r="6"/><circle cx="16" cy="23" r="1.600"/><path d="M12.200 18.300L6.200 8.700l6-3.700 4 8.500M19.800 18.300l6-9.600-6-3.700-4 8.500M7.800 11.300l6-3.700M9.500 14l5.500-3.500M24.200 11.300l-6-3.700M22.500 14L17 10.500"/>',
  labels: {
    en: { name: 'Motorcycle V-twin', note: '1.3 L gasoline' },
    bg: { name: 'Мото V-twin', note: '1,3 л бензин' },
    ja: { name: 'バイク用Vツイン', note: '1.3 L ガソリン' },
    zh: { name: '摩托车 V 型双缸', note: '1.3 升汽油' },
    ar: { name: 'دراجة V ثنائي', note: '1.3 لتر بنزين' },
    de: { name: 'Motorrad-V2', note: '1,3 l Benziner' },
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
