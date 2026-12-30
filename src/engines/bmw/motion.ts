import { AdditiveBlending, Color, Group, IcosahedronGeometry, InstancedMesh, Matrix4, MeshBasicMaterial, Vector3 } from 'three'; // prettier-ignore
import type { Assembly } from '../../modeling/assembly';
import { curveThrough } from '../../modeling/kit';
import { sinceFiring, valveLift } from '../../motion/four-stroke';
import { fourStroke } from '../../motion/four-stroke-motion';
import type { Motion, MotionEffect, MotionState } from '../../motion/types';
import { shinesThrough } from '../../motion/xray';
import { wrap } from '../../math';
import { dims } from './dims';
import { PLUG_Y } from './parts/ignition';
import { bore, headerPath, onIntake, PORT_IN, PORT_OUT, fromValve } from './shapes';

/** Puffs of gas along one pipe, how much of a cycle they lag at its far end, and the way they take. */
const INTAKE = 13;
const EXHAUST = 22;
const PER_CYLINDER = INTAKE + EXHAUST + 1; // and one spark
/** Degrees that a pulse of exhaust needs to the end of its pipe. */
const LAG = 200;
/** Trips along the pipe in one cycle. */
const TRIPS = 5;
const SPREAD = 0.6180339887;

const COLORS = { air: 0x3f9dff, hot: 0xff8a2c, cool: 0xb0341c, spark: 0xcfe4ff };

const base = fourStroke(dims, bore);

/** Four strokes like every piston engine, and the gas on its way in and out: six pulses, in firing order. */
export const motion: Motion = {
  ...base,
  createEffect: (assembly) => {
    const effects = [base.createEffect?.(assembly), createFlow(assembly)].filter((effect) => effect !== undefined);
    const object = new Group();
    object.add(...effects.map((effect) => effect.object));
    return {
      object,
      update: (state) => effects.forEach((effect) => effect.update(state)),
      dispose: () => effects.forEach((effect) => effect.dispose()),
    };
  },
};

const SAMPLES = 48;

/** Evenly spaced points from the funnel to the valves, and from the valves to the collector. */
function paths(cylinder: number) {
  const z = dims.bores[cylinder];
  const intake = curveThrough([
    [...onIntake(1.75), z],
    [...onIntake(0.9), z],
    [...PORT_IN, z],
    [...fromValve(1, [0, 0.12]), z],
  ]);
  const exhaust = curveThrough([[...fromValve(-1, [0, 0.12]), z], [PORT_OUT[0] + 0.15, PORT_OUT[1] - 0.02, z], ...headerPath(cylinder)]); // prettier-ignore
  return { intake: intake.getSpacedPoints(SAMPLES), exhaust: exhaust.getSpacedPoints(SAMPLES) };
}

/** Seen in X-ray: blue air in the funnels, glowing exhaust in the pipes, and the sparks. */
function createFlow(assembly: Assembly): MotionEffect {
  const housing = assembly.parts.find((part) => part.definition.boreShell);
  const puffs = new InstancedMesh(
    new IcosahedronGeometry(1, 1),
    new MeshBasicMaterial({ transparent: true, opacity: 0.55, depthWrite: false, blending: AdditiveBlending }),
    dims.bores.length * PER_CYLINDER,
  );
  const [matrix, place, color, cool] = [new Matrix4(), new Vector3(), new Color(1, 1, 1), new Color(COLORS.cool)];
  for (let i = 0; i < puffs.count; i++) puffs.setColorAt(i, color);
  puffs.frustumCulled = false;
  puffs.visible = false;
  puffs.renderOrder = 3;
  const lines = dims.bores.map((_, i) => paths(i));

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
    const since = wrap(sinceFiring(dims, phase, c) + 30, 720);
    place.set(0, PLUG_Y - 0.02, dims.bores[c]);
    color.set(COLORS.spark).multiplyScalar(2);
    set(first + PER_CYLINDER - 1, since < 40 ? 0.14 * (1 - since / 40) : 0);
  };

  const update = (state: MotionState) => {
    puffs.visible = shinesThrough(housing, state);
    if (!puffs.visible) return;
    for (let c = 0; c < dims.bores.length; c++) cylinder(state.phase, c);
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
