import type { EngineEntry } from '../types';
import './theme.css';

export const ship: EngineEntry = {
  id: 'ship',
  icon: '<path d="M4 20h24l-3.500 7h-17zM8 20v-5h11v5M11 15V7h4v8M23 20v-4M4 30c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0 4 1.500 6 0"/>',
  labels: {
    en: { name: 'Ship two-stroke', note: 'MAN B&W, 2,356 L' },
    bg: { name: 'Корабен двутактов', note: 'MAN B&W, 2356 л' },
    ja: { name: '船舶用2ストローク', note: 'MAN B&W、2,356 L' },
    zh: { name: '船用二冲程', note: 'MAN B&W，2356 升' },
    ar: { name: 'محرك سفينة ثنائي الأشواط', note: 'MAN B&W، 2356 لترًا' },
    de: { name: 'Schiffs-Zweitakter', note: 'MAN B&W, 2356 l' },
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
