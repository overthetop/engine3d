import type { EngineEntry } from '../types';
import './theme.css';

export const m264: EngineEntry = {
  id: 'm264',
  icon: '<path d="M9 14h16v10H9zM12 24v4h10v-4M11 14v-3h12v3M9 18H7.500M13 17.500v3.500M17 17.500v3.500M21 17.500v3.500M25 17h3v5h-3"/><path d="M14 8.500h3V6.500M17 8.500h3"/><circle cx="5" cy="18" r="2.500"/><path d="M5 15.500V11h3"/>',
  labels: {
    en: { name: 'Mercedes-Benz M264', note: '2.0 L turbo, GLE 350' },
    bg: { name: 'Mercedes-Benz M264', note: '2,0 л турбо, GLE 350' },
    ja: { name: 'メルセデス・ベンツ M264', note: '2.0 L ターボ、GLE 350' },
    zh: { name: '奔驰 M264', note: '2.0 L 涡轮增压，GLE 350' },
    ar: { name: 'مرسيدس-بنز M264', note: '2.0 لتر توربو، GLE 350' },
    de: { name: 'Mercedes-Benz M264', note: '2,0 l Turbo, GLE 350' },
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
