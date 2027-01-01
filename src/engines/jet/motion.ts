import {
  AdditiveBlending,
  Color,
  CylinderGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  Mesh,
  MeshBasicMaterial,
  Quaternion,
  Vector3,
} from 'three';
import type { TextKey } from '../../i18n/types';
import { wrap } from '../../math';
import type { Assembly } from '../../modeling/assembly';
import type { Motion, MotionEffect, MotionState } from '../../motion/types';
import { shinesThrough } from '../../motion/xray';
import type { Vec2 } from '../../types';
import { radiusAlong } from './dims';
import { FLAME_R } from './parts/combustor';
import { point, turned } from './shapes';

/** Gas on its way through the engine, with rounded temperatures at take-off power. */
const STATIONS: readonly { name: TextKey; celsius: number; tone: string }[] = [
  { name: 'bypassAir', celsius: 60, tone: 'intake' },
  { name: 'compressor', celsius: 550, tone: 'compression' },
  { name: 'combustor', celsius: 1400, tone: 'power' },
  { name: 'exhaustGas', celsius: 600, tone: 'exhaust' },
];

/** Paths of the air as [place, radius]: around the core, and through it. */
const BYPASS: readonly Vec2[] = [[-320, 540], [0, 560], [600, 630], [930, 640], [2300, 690], [3050, 650]]; // prettier-ignore
const CORE: readonly Vec2[] = [
  [-320, 300], [0, 320], [340, 385], [620, 374], [760, 303], [900, 205], [1390, 223], [1470, 300], [1520, FLAME_R],
  [1650, 334], [1760, 340], [1820, 394], [2240, 460], [2430, 452], [2820, 330], [3050, 280],
]; // prettier-ignore

/** Color of the core gas from place to place. */
const HEAT: readonly (readonly [place: number, color: number])[] = [
  [-320, 0x5aa9ff],
  [620, 0x5aa9ff],
  [1000, 0xa8c39a],
  [1390, 0xe2c14f],
  [1500, 0xffd9a0],
  [1640, 0xff8b3d],
  [2240, 0xd0764a],
  [3050, 0x8b95a5],
];

/**
 * Both shafts, slowed down about 500 times. After ten turns of the fan the core has made 28, and the teeth of
 * every gear they drive stand where they stood at the start.
 */
export const motion: Motion = {
  degreesPerSecond: 60,
  period: 360 * 10,
  stepsTitle: 'airPath',
  channels: (t) => [t('fan'), ...STATIONS.map(({ name }) => t(name))],
  read: (phase, channel, t) => {
    if (channel === 0) return { text: `${Math.floor(phase % 360)}°` };
    const { celsius, tone } = STATIONS[channel - 1];
    return { text: t('celsius', { n: celsius }), tone };
  },
  createEffect,
};

const COUNT = { bypass: 110, core: 190 };
/** Times each streak passes through the engine in one period. */
const PASSES = 18;
const FROM = -320;
const LENGTH = 3050 - FROM;
/** Steps that spread any number of points evenly in three dimensions: along the engine, across the duct, around. */
const STEP = [0.8191725, 0.6710436, 0.5497005] as const;

/** Streaks of air and the flame, seen through the glass cases in X-ray. */
function createEffect(assembly: Assembly): MotionEffect {
  const housing = assembly.part('fancase');
  const air = new InstancedMesh(
    new CylinderGeometry(0.009, 0.004, 1, 6),
    new MeshBasicMaterial({ transparent: true, opacity: 0.8, depthWrite: false }),
    COUNT.bypass + COUNT.core,
  );
  air.frustumCulled = false;
  air.renderOrder = 2;
  const flame = new Mesh(
    turned([[1500, 334], [1512, 366], [1560, 372], [1630, 350], [1646, 334], [1630, 320], [1560, 300], [1512, 306], [1500, 334]], 72), // prettier-ignore
    new MeshBasicMaterial({
      color: 0xff7a22,
      transparent: true,
      opacity: 0.5,
      depthWrite: false,
      blending: AdditiveBlending,
    }),
  );
  flame.renderOrder = 2;
  const object = new Group();
  object.add(air, flame);
  object.visible = false;

  const [matrix, turn, scale, color, next] = [
    new Matrix4(),
    new Quaternion(),
    new Vector3(1, 1, 1),
    new Color(),
    new Color(),
  ];
  const [tail, along, up] = [new Vector3(), new Vector3(), new Vector3(0, -1, 0)];

  const place = (i: number, phase: number) => {
    const bypass = i < COUNT.bypass;
    const line = bypass ? BYPASS : CORE;
    const share = wrap(i * STEP[0] + (phase * PASSES) / motion.period, 1);
    const at = FROM + share * LENGTH;
    const spread = ((i * STEP[1]) % 1) - 0.5;
    const width = bypass ? 230 : at > 900 && at < 1450 ? 22 : 46;
    const angle = i * STEP[2] * 360;
    const end = Math.min(at + (bypass ? 95 : 70), FROM + LENGTH);
    tail.set(...point([at, angle, radiusAlong(line, at) + spread * width]));
    along.set(...point([end, angle, radiusAlong(line, end) + spread * width])).sub(tail);
    scale.y = Math.max(1e-3, along.length());
    turn.setFromUnitVectors(up, along.normalize());
    tail.addScaledVector(along, scale.y / 2);
    air.setMatrixAt(i, matrix.compose(tail, turn, scale));
    air.setColorAt(i, bypass ? color.set(HEAT[0][1]) : heatAt(at, color, next));
  };

  const update = (state: MotionState) => {
    object.visible = shinesThrough(housing, state);
    if (!object.visible) return;
    const { phase } = state;
    for (let i = 0; i < air.count; i++) place(i, phase);
    air.instanceMatrix.needsUpdate = true;
    if (air.instanceColor) air.instanceColor.needsUpdate = true;
    flame.material.opacity = 0.5 + 0.08 * Math.sin(phase * 0.9) + 0.05 * Math.sin(phase * 2.3);
  };
  const dispose = () => {
    for (const { geometry, material } of [air, flame]) {
      geometry.dispose();
      material.dispose();
    }
    air.dispose();
  };
  return { object, update, dispose };
}

function heatAt(place: number, color: Color, next: Color): Color {
  const i = Math.max(1, HEAT.findIndex(([s]) => s >= place)); // prettier-ignore
  const [[s0, from], [s1, to]] = [HEAT[i - 1], HEAT[i]];
  return color.set(from).lerp(next.set(to), (place - s0) / (s1 - s0));
}
