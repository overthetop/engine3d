import type { Vec2 } from '../../types';

/** One ring of blades: how many, where along the engine it starts and ends, and the hub and tip radius at its middle. */
export interface Row {
  count: number;
  from: number;
  to: number;
  hub: number;
  tip: number;
}

/**
 * The numbers everything else follows, in millimeters. A place along the engine is its distance behind the
 * front of the fan. Length, fan diameter (61 in) and stages are published in the EASA type certificate E.004 and by
 * the maker. At 100 percent the fan turns at 5,175 rpm and the core at 14,460.
 */
export const dims = {
  mmPerUnit: 550,
  /** The place that sits at z = 0. */
  middle: 1300,
  /** Turns of the core for one turn of the fan. */
  coreRatio: 14 / 5,
  fan: { count: 24, from: 0, to: 250, hub: 215, tip: 773 },
  /** Front flange of the fan case and rear flange of the turbine rear frame, 2,508 mm apart. */
  front: -83,
  rear: 2425,
  /** Inside of the fan case. */
  ductR: 778,
  /** Wall between the bypass air and the core. */
  coreCowlR: 470,
  /** Where the radial shaft crosses the engine axis. */
  radialAt: 800,
} as const;

/** Radius along a line of [place, radius] points. */
export function radiusAlong(line: readonly Vec2[], at: number): number {
  const i = Math.max(
    1,
    line.findIndex(([s]) => s >= at),
  );
  const [[s0, r0], [s1, r1]] = [line[i - 1], line[i]];
  return r0 + ((r1 - r0) * (at - s0)) / (s1 - s0);
}

const row = (hub: readonly Vec2[], tip: readonly Vec2[], count: number, from: number, to: number): Row => ({
  count,
  from,
  to,
  hub: radiusAlong(hub, (from + to) / 2),
  tip: radiusAlong(tip, (from + to) / 2),
});

export const BOOSTER_HUB: readonly Vec2[] = [
  [335, 338],
  [625, 338],
];
export const BOOSTER_TIP: readonly Vec2[] = [
  [328, 437],
  [460, 428],
  [625, 410],
];
const booster = (count: number, from: number, to: number) => row(BOOSTER_HUB, BOOSTER_TIP, count, from, to);
export const BOOSTER_VANES = [
  booster(72, 344, 370),
  booster(72, 420, 445),
  booster(72, 493, 517),
  booster(72, 563, 587),
];
export const BOOSTER_BLADES = [booster(62, 380, 411), booster(62, 454, 484), booster(62, 526, 554)];

export const HPC_HUB: readonly Vec2[] = [
  [890, 138],
  [1000, 160],
  [1100, 179],
  [1200, 193],
  [1300, 203],
  [1400, 209],
];
export const HPC_TIP: readonly Vec2[] = [
  [890, 270],
  [1000, 262],
  [1150, 250],
  [1300, 240],
  [1400, 236],
];
const hpc = (count: number, from: number, to: number) => row(HPC_HUB, HPC_TIP, count, from, to);
/** Length of each of the nine stages: they get shorter as the air gets denser. */
const STAGES = [66, 60, 55, 50, 46, 43, 41, 39, 37];
const startOf = (stage: number) => 938 + STAGES.slice(0, stage).reduce((sum, length) => sum + length, 0);
export const HPC_BLADES = STAGES.map((length, i) =>
  hpc([38, 46, 52, 58, 62, 66, 66, 68, 68][i], startOf(i), startOf(i) + length * 0.46),
);
export const HPC_VANES = [
  hpc(38, 902, 930),
  ...STAGES.map((length, i) => hpc(50 + i * 4, startOf(i) + length * 0.55, startOf(i) + length * 0.92)),
];

export const HPT_VANES: Row = { count: 42, from: 1653, to: 1691, hub: 308, tip: 360 };
export const HPT_BLADES: Row = { count: 62, from: 1702, to: 1742, hub: 312, tip: 357 };

export const LPT_HUB: readonly Vec2[] = [
  [1755, 312],
  [1800, 345],
  [2255, 372],
];
export const LPT_TIP: readonly Vec2[] = [
  [1755, 362],
  [1800, 432],
  [2255, 562],
];
const lpt = (count: number, from: number, to: number) => row(LPT_HUB, LPT_TIP, count, from, to);
export const LPT_VANES = [lpt(64, 1802, 1840), lpt(72, 1908, 1946), lpt(72, 2016, 2054), lpt(72, 2124, 2164)];
export const LPT_BLADES = [lpt(82, 1852, 1892), lpt(82, 1960, 2000), lpt(82, 2068, 2108), lpt(82, 2178, 2222)];
