import type { CircuitSymbol } from '../../modeling/wiring';

const NAMESPACE = 'http://www.w3.org/2000/svg';

/** A new SVG element with attributes and children. */
export function svg<K extends keyof SVGElementTagNameMap>(
  tag: K,
  attributes: Readonly<Record<string, string | number>> = {},
  children: readonly (Node | string)[] = [],
): SVGElementTagNameMap[K] {
  const element = document.createElementNS(NAMESPACE, tag);
  for (const [name, value] of Object.entries(attributes)) element.setAttribute(name, String(value));
  element.append(...children);
  return element;
}

const ZIGZAG = 'M4 16H8L10 11 14 21 18 11 22 21 24 16H28';
const COIL = 'M3 20H7C7 12 13 12 13 20 13 12 19 12 19 20 19 12 25 12 25 20H29';
const CIRCLE = 'M5 16A11 11 0 0 1 27 16 11 11 0 0 1 5 16';

/** Circuit symbols on a 32 × 32 grid. */
const SYMBOLS: Readonly<Record<CircuitSymbol, string>> = {
  thermistor: 'M2 16H7M7 11H25V21H7ZM25 16H30M6 27H11L23 5',
  thermocouple: 'M3 6L24 16 3 26M21 13L27 19M27 13L21 19',
  hall: 'M6 6H26V26H6ZM10 21V11L22 21V11M16 2V6M11 26V30M21 26V30',
  coil: `${COIL}M7 8H25M7 5H25`,
  piezo: 'M3 16H10M10 7V25M14 9H18V23H14ZM22 7V25M22 16H29',
  pressure: 'M6 26V12A10 9 0 0 1 26 12V26ZM10 14Q13 10 16 14T22 14M16 2V7M12 26V30M20 26V30',
  slider: 'M3 20H7M7 16H25V24H7ZM25 20H29M16 5V15M13 11L16 15 19 11',
  divider: 'M2 16H7M7 11H25V21H7ZM25 16H30M16 11V3',
  switch: 'M3 20H10L23 10M22 20H29M10 18V22M22 18V22M16 15V7M12 7H20',
  lambda: `${CIRCLE}M12 8Q15 8 16 12L21 24M16 14L11 24`,
  flow: 'M4 6H28M4 26H28M10 16H22M18 12L22 16 18 20',
  solenoid: `${COIL}M7 8H25V5H7Z`,
  motor: `${CIRCLE}M11 21V11L16 18 21 11V21`,
  generator: `${CIRCLE}M21 12A6 6 0 1 0 21 20V16H17`,
  heater: ZIGZAG,
  spark: 'M16 2V12M12 12H20M16 30V20M12 20H20M19 13L14 16H18L13 19',
  plug: 'M7 6H25V26H7ZM12 11V13M20 11V13M12 19V21M20 19V21',
  battery: 'M16 2V10M6 10H26M11 15H21M6 20H26M11 25H21M16 25V30',
  optical: 'M5 9H15V23H5ZM8 13L12 16 8 19ZM19 12L26 8M19 16H27M19 20L26 24',
};

export const symbol = (name: CircuitSymbol, size: number, at: readonly [x: number, y: number] = [0, 0]) =>
  svg('svg', { viewBox: '0 0 32 32', class: 'symbol', width: size, height: size, x: at[0], y: at[1] }, [
    svg('path', { d: SYMBOLS[name] }),
  ]);
