import type { EngineEntry } from '../types';
import './theme.css';

export const vtwin: EngineEntry = {
  id: 'vtwin',
  icon: '<circle cx="16" cy="23" r="6"/><circle cx="16" cy="23" r="1.600"/><path d="M12.200 18.300L6.200 8.700l6-3.700 4 8.500M19.800 18.300l6-9.600-6-3.700-4 8.500M7.800 11.300l6-3.700M9.500 14l5.500-3.500M24.200 11.300l-6-3.700M22.500 14L17 10.500"/>',
  labels: {
    en: { name: 'S&S V124', note: '2.0 L motorcycle' },
    bg: { name: 'S&S V124', note: '2,0 л мотоциклет' },
    ja: { name: 'S&S V124', note: '2.0 L バイク用' },
    zh: { name: 'S&S V124', note: '2.0 升摩托车' },
    ar: { name: 'S&S V124', note: 'دراجة 2.0 لتر' },
    de: { name: 'S&S V124', note: '2,0-l-Motorrad' },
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
