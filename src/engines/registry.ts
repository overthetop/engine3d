import { audi } from './audi/entry';
import { bmw } from './bmw/entry';
import { diesel } from './diesel/entry';
import { electric } from './electric/entry';
import { ship } from './ship/entry';
import { tank } from './tank/entry';
import { jet } from './jet/entry';
import { reardrive } from './reardrive/entry';
import { submarine } from './submarine/entry';
import { tsi } from './tsi/entry';
import { m264 } from './m264/entry';
import { m47 } from './m47/entry';
import type { EngineEntry } from './types';
import { vtwin } from './vtwin/entry';

/** Every engine on the page, in the order of the menu. The first one opens by default. */
export const ENGINES: readonly EngineEntry[] = [
  diesel,
  bmw,
  m47,
  audi,
  m264,
  tsi,
  vtwin,
  tank,
  jet,
  electric,
  reardrive,
  ship,
  submarine,
];
