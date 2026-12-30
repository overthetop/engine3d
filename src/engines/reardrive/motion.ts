import {
  AdditiveBlending,
  Color,
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  SphereGeometry,
  Vector3,
} from 'three';
import { wrap } from '../../math';
import * as Kit from '../../modeling/kit';
import { current, NORTH, SOUTH, synchronousMotor } from '../../motion/synchronous';
import type { Motion, MotionEffect, MotionState } from '../../motion/types';
import { axleRatio, dims } from './dims';
import { LEADS, TUNNEL } from './layout';
import { END, START } from './parts/phasebars';

const { polePairs, slots, stackZ, oilR, boreR } = dims;
const { wheel, finalWheel } = dims.gears;
const motor = synchronousMotor(dims, axleRatio, 360 * wheel.teeth * finalWheel.teeth);

/** The motor, with cooling oil and the current in the phase bars added to its field in X-ray. */
export const motion: Motion = {
  ...motor,
  createEffect: (assembly) => {
    const field = motor.createEffect?.(assembly);
    const effects = [oil(), phases(), ...(field ? [field] : [])];
    const object = new Group();
    object.visible = false;
    for (const effect of effects) object.add(effect.object);
    return {
      object,
      update: (state) => {
        field?.update(state);
        object.visible = field?.object.visible === true;
        if (object.visible) for (const effect of effects) if (effect !== field) effect.update(state);
      },
      dispose: () => effects.forEach((effect) => effect.dispose()),
    };
  },
};

const DROPS = 324;
/** Turns of the rotor in which a drop runs from the middle of the stator to the end of a winding. */
const RUN = 3;

/** Way of a drop, for a share of it from 0 to 1: along a channel, then inward over the end of the windings. */
export function dropAt(i: number, share: number, out: Vector3): Vector3 {
  const channel = (i * 5) % slots;
  const side = i % 2 ? 1 : -1;
  const inside = Math.min(1, share / 0.7);
  const fall = Math.max(0, (share - 0.7) / 0.3);
  const angle = (channel / slots) * Math.PI * 2;
  const r = oilR - fall * (oilR - boreR - 0.06);
  const z = side * (inside * (stackZ + 0.15) + fall * 0.16);
  return out.set(Math.cos(angle) * r, Math.sin(angle) * r - fall * fall * 0.04, z);
}

/** Drops of oil on their way through the stator. */
function oil(): MotionEffect {
  const object = new InstancedMesh(
    new SphereGeometry(0.0135, 8, 6),
    new MeshBasicMaterial({ color: 0xffc24a, transparent: true, opacity: 0.9, depthWrite: false }),
    DROPS,
  );
  object.frustumCulled = false;
  object.renderOrder = 3;
  const [matrix, place, stretch] = [new Matrix4(), new Vector3(), new Vector3()];
  return {
    object,
    update: ({ phase }: MotionState) => {
      for (let i = 0; i < DROPS; i++) {
        const share = wrap(i * 0.6180339 + phase / 360 / RUN, 1);
        stretch.set(1, 1, share < 0.7 ? 3 : 1.4);
        object.setMatrixAt(i, matrix.makeScale(stretch.x, stretch.y, stretch.z).setPosition(dropAt(i, share, place)));
      }
      object.instanceMatrix.needsUpdate = true;
    },
    dispose: () => {
      object.geometry.dispose();
      object.material.dispose();
      object.dispose();
    },
  };
}

/** Glow around the phase bars, in the colors of the read-out and as strong as the current. */
function phases(): MotionEffect {
  const glow = Kit.box(0.09, 0.21, START - END, 0.02).translate(TUNNEL.x, 0, (START + END) / 2);
  const object = new InstancedMesh(
    glow,
    new MeshBasicMaterial({ transparent: true, opacity: 0.8, depthWrite: false, blending: AdditiveBlending }),
    LEADS.length,
  );
  object.frustumCulled = false;
  object.renderOrder = 3;
  const color = new Color();
  const matrix = new Matrix4();
  LEADS.forEach((y, i) => {
    object.setMatrixAt(i, matrix.makeTranslation(0, y, 0));
    object.setColorAt(i, color);
  });
  return {
    object,
    update: ({ phase }: MotionState) => {
      for (let i = 0; i < LEADS.length; i++) {
        const strength = current(polePairs, phase, i);
        object.setColorAt(i, color.set(strength < 0 ? SOUTH : NORTH).multiplyScalar(strength * strength));
      }
      if (object.instanceColor) object.instanceColor.needsUpdate = true;
    },
    dispose: () => {
      object.geometry.dispose();
      object.material.dispose();
      object.dispose();
    },
  };
}
