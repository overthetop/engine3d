import type { EngineEntry } from '../types';
import './theme.css';

export const ship: EngineEntry = {
  id: 'ship',
  icon: '<path d="M4 20h24l-3.500 7h-17zM8 20v-5h11v5M11 15V7h4v8M23 20v-4M4 30c2-1.500 4-1.500 6 0s4 1.500 6 0 4-1.500 6 0 4 1.500 6 0"/>',
  labels: {
    en: { name: 'Ship two-stroke', note: '6 cylinders, 2,356 L' },
    bg: { name: 'Корабен двутактов', note: '6 цилиндъра, 2356 л' },
    ja: { name: '船舶用2ストローク', note: '6気筒、2,356 L' },
    zh: { name: '船用二冲程', note: '6 缸，2356 升' },
    ar: { name: 'محرك سفينة ثنائي الأشواط', note: '6 أسطوانات، 2356 لترًا' },
    de: { name: 'Schiffs-Zweitakter', note: '6 Zylinder, 2356 l' },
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
