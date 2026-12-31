import type { EngineEntry } from '../types';
import './theme.css';

export const audi: EngineEntry = {
  id: 'audi',
  icon: '<path d="M10 14h18v10H10zM13 24v4h12v-4M12 14v-4h14v4M14.500 10V7M17.500 10V7M20.500 10V7M23.500 10V7M10 18H8.500M14.500 17.500v3.500M19 17.500v3.500M23.500 17.500v3.500"/><circle cx="5.500" cy="18" r="3"/><path d="M5.500 15V9.500H2.500"/>',
  labels: {
    en: { name: 'Audi 2.0 TFSI', note: '2.0 L turbo, EA888' },
    bg: { name: 'Audi 2.0 TFSI', note: '2,0 л турбо, EA888' },
    ja: { name: 'Audi 2.0 TFSI', note: '2.0 L ターボ EA888' },
    zh: { name: '奥迪 2.0 TFSI', note: '2.0 升涡轮 EA888' },
    ar: { name: 'Audi 2.0 TFSI', note: '2.0 لتر توربو، EA888' },
    de: { name: 'Audi 2.0 TFSI', note: '2,0 l Turbo, EA888' },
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
