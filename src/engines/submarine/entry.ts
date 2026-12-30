import type { EngineEntry } from '../types';
import './theme.css';

export const submarine: EngineEntry = {
  id: 'submarine',
  icon: '<path d="M11 6v20M21 6v20"/><path d="M11 9.500h10v4.500H11zM11 18h10v4.500H11z"/><path d="M16 9.500V5M16 22.500V27"/><circle cx="16" cy="4" r="1.500"/><circle cx="16" cy="28" r="1.500"/><path d="M5 16h4M23 16h4"/>',
  labels: {
    en: { name: 'Submarine engine', note: '157 L opposed-piston' },
    bg: { name: 'Подводница', note: '157 л, срещуположни бутала' },
    ja: { name: '潜水艦エンジン', note: '157 L 対向ピストン' },
    zh: { name: '潜艇发动机', note: '157 升对置活塞' },
    ar: { name: 'محرك غواصة', note: '157 لترًا بمكابس متقابلة' },
    de: { name: 'U-Boot-Motor', note: '157 l Gegenkolben' },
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
