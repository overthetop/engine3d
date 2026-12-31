import type { EngineEntry } from '../types';
import './theme.css';

export const m47: EngineEntry = {
  id: 'm47',
  icon: '<path d="M9 13h16v11H9zM12 24v4h12v-4M11 13V9h12v4M13 9V6M16 9V6M19 9V6M22 9V6"/><circle cx="5.500" cy="17" r="3"/><path d="M8.500 17H9M5.500 20v6M25 12h4M25 16h4M25 20h4M29 10v12"/>',
  labels: {
    en: { name: 'BMW M47', note: '2.0 L turbo diesel' },
    bg: { name: 'BMW M47', note: '2,0 л турбодизел' },
    ja: { name: 'BMW M47', note: '2.0 L ターボディーゼル' },
    zh: { name: '宝马 M47', note: '2.0 升涡轮柴油机' },
    ar: { name: 'BMW M47', note: 'ديزل توربو 2.0 لتر' },
    de: { name: 'BMW M47', note: '2,0 l Turbodiesel' },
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
