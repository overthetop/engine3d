/* Gas in the pipes of a four-stroke engine, seen in X-ray. */
import { AdditiveBlending, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, MeshBasicMaterial, Vector3 } from 'three'; // prettier-ignore
import { wrap } from '../math';
import type { Assembly } from '../modeling/assembly';
import { curveThrough } from '../modeling/kit';
import type { Vec3 } from '../types';
import { type FourStrokeDims, sinceFiring, valveLift } from './four-stroke';
import type { Motion, MotionEffect, MotionState } from './types';
import { shinesThrough } from './xray';

/** Puffs of gas along one pipe. */
const INTAKE = 13;
const EXHAUST = 22;
const PER_CYLINDER = INTAKE + EXHAUST + 1; // and one spark
/** Degrees that a pulse of exhaust needs to the end of its pipe. */
const LAG = 200;
/** Trips along the pipe in one cycle. */
const TRIPS = 5;
const SPREAD = 0.6180339887;
const SAMPLES = 48;
const COLORS = { air: 0x3f9dff, hot: 0xff8a2c, cool: 0xb0341c, spark: 0xcfe4ff };

/** The ways of the gas of one cylinder, to its intake valves and away from its exhaust valves, and its spark if it has one. */
export interface GasWays {
  intake: readonly Vec3[];
  exhaust: readonly Vec3[];
  spark?: Vec3;
}

/** Adds the gas on its way in and out to what the engine already shows: one pulse per cylinder, in firing order. */
export const withFlow = (base: Motion, dims: FourStrokeDims, ways: readonly GasWays[]): Motion => ({
  ...base,
  createEffect: (assembly) => {
    const effects = [base.createEffect?.(assembly), createFlow(assembly, dims, ways)].filter((e) => e !== undefined);
    const object = new Group();
    object.add(...effects.map((effect) => effect.object));
    return {
      object,
      update: (state) => effects.forEach((effect) => effect.update(state)),
      dispose: () => effects.forEach((effect) => effect.dispose()),
    };
  },
});

/** Blue air on its way in, glowing exhaust on its way out, and the sparks. */
function createFlow(assembly: Assembly, dims: FourStrokeDims, ways: readonly GasWays[]): MotionEffect {
  const housing = assembly.parts.find((part) => part.definition.boreShell);
  const puffs = new InstancedMesh(
    new IcosahedronGeometry(1, 1),
    new MeshBasicMaterial({ transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending }),
    ways.length * PER_CYLINDER,
  );
  const [matrix, place, color, cool] = [new Matrix4(), new Vector3(), new Color(1, 1, 1), new Color(COLORS.cool)];
  for (let i = 0; i < puffs.count; i++) puffs.setColorAt(i, color);
  puffs.frustumCulled = false;
  puffs.visible = false;
  puffs.renderOrder = 3;
  const lines = ways.map(({ intake, exhaust }) => ({
    intake: curveThrough(intake).getSpacedPoints(SAMPLES),
    exhaust: curveThrough(exhaust).getSpacedPoints(SAMPLES),
  }));

  const set = (index: number, size: number) => {
    const r = Math.max(size, 1e-4);
    puffs.setMatrixAt(index, matrix.makeScale(r, r, r).setPosition(place));
    puffs.setColorAt(index, color);
  };
  /** Point on a sampled path, 0 to 1 along it, a little off its middle. */
  const along = (points: readonly Vector3[], share: number, i: number, off: number) => {
    const at = share * SAMPLES;
    const k = Math.min(SAMPLES - 1, Math.floor(at));
    place.lerpVectors(points[k], points[k + 1], at - k);
    place.x += Math.cos(i * 2.4) * off;
    place.z += Math.sin(i * 2.4) * off;
  };

  const cylinder = (phase: number, c: number) => {
    const first = c * PER_CYLINDER;
    for (let i = 0; i < INTAKE; i++) {
      const share = wrap(i * SPREAD + (phase * TRIPS) / 720, 1);
      along(lines[c].intake, share, i, 0.09);
      color.set(COLORS.air);
      set(first + i, 0.1 * valveLift(dims, phase, c, true));
    }
    for (let i = 0; i < EXHAUST; i++) {
      const share = wrap(i * SPREAD + (phase * TRIPS) / 720, 1);
      along(lines[c].exhaust, share, i, 0.05);
      color.set(COLORS.hot).lerp(cool, share);
      set(first + INTAKE + i, 0.13 * valveLift(dims, phase - share * LAG, c, false));
    }
    // The spark jumps a little before top dead center
    const { spark } = ways[c];
    const since = wrap(sinceFiring(dims, phase, c) + 30, 720);
    if (spark) place.set(...spark);
    color.set(COLORS.spark).multiplyScalar(2);
    set(first + PER_CYLINDER - 1, spark && since < 40 ? 0.14 * (1 - since / 40) : 0);
  };

  const update = (state: MotionState) => {
    puffs.visible = shinesThrough(housing, state);
    if (!puffs.visible) return;
    for (let c = 0; c < ways.length; c++) cylinder(state.phase, c);
    puffs.instanceMatrix.needsUpdate = true;
    if (puffs.instanceColor) puffs.instanceColor.needsUpdate = true;
  };
  const dispose = () => {
    puffs.geometry.dispose();
    puffs.material.dispose();
    puffs.dispose();
  };
  return { object: puffs, update, dispose };
}
