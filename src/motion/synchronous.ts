/* Motors whose magnets follow a turning field: the currents, the field, and how both look in X-ray. */
import {
  AdditiveBlending,
  Color,
  ExtrudeGeometry,
  Group,
  InstancedMesh,
  Matrix4,
  MeshBasicMaterial,
  Shape,
} from 'three';
import { RAD } from '../math';
import type { Assembly } from '../modeling/assembly';
import * as Kit from '../modeling/kit';
import type { Motion, MotionEffect } from './types';
import { shinesThrough } from './xray';

/** What the field needs to know about a motor. Lengths in engine units. */
export interface MotorDims {
  slots: number;
  polePairs: number;
  /** Half the length of the stator and rotor cores. */
  stackZ: number;
  boreR: number;
  slotR: number;
  rotorR: number;
}

const PHASES = ['U', 'V', 'W'];
/** The field runs ahead of the rotor by half a pole pitch, where it pulls hardest. In electrical degrees. */
const LEAD = 90;
export const NORTH = 0xff2414;
export const SOUTH = 0x0f5cff;

/** Current of a phase, from -1 to 1, for an angle of the rotor. It repeats with every pair of poles. */
export const current = (polePairs: number, rotorDeg: number, phase: number): number =>
  Math.cos((rotorDeg * polePairs + LEAD - phase * 120) * RAD);

/** Strength of the stator's field in a direction, from -1 (south) to 1 (north): the sum of the three phases. */
export const field = (polePairs: number, rotorDeg: number, directionDeg: number): number =>
  (2 / 3) *
  PHASES.reduce(
    (sum, _, i) => sum + current(polePairs, rotorDeg, i) * Math.cos((directionDeg * polePairs - i * 120) * RAD),
    0,
  );

/**
 * The rotor turns in step with the field that three alternating currents make in the stator.
 * "axleRatio" is the turns of the wheels for one turn of the rotor. After the period every gear is back in its place.
 */
export const synchronousMotor = (dims: MotorDims, axleRatio: number, period: number): Motion => ({
  degreesPerSecond: 120,
  period,
  stepsTitle: 'currentToMotion',
  channels: (t) => [t('rotor'), ...PHASES.map((n) => t('phase', { n })), t('wheels')],
  read: (phase, channel, t) => {
    if (channel === 0) return { text: `${Math.floor(phase % 360)}°` };
    if (channel > PHASES.length) return { text: `${Math.floor((phase * axleRatio) % 360)}°`, tone: 'drive' };
    const percent = Math.round(current(dims.polePairs, phase, channel - 1) * 100);
    const n = `${percent < 0 ? '−' : '+'}${Math.abs(percent)}`;
    return { text: t('percent', { n }), tone: percent < 0 ? 'negative' : 'positive' };
  },
  createEffect: (assembly) => createField(assembly, dims),
});

/** Colors the teeth of the stator by the field in them, and marks the poles of the rotor. Seen in X-ray. */
function createField(assembly: Assembly, dims: MotorDims): MotionEffect {
  const { slots, polePairs, stackZ, boreR, slotR } = dims;
  const count = polePairs * 2;
  const stator = assembly.part('stator');
  const object = new Group();
  object.visible = false;
  const glow = { transparent: true, depthWrite: false, blending: AdditiveBlending };
  const tooth = Kit.at(Kit.box(slotR - boreR, 0.048, stackZ * 2 - 0.02, 0), (slotR + boreR) / 2, 0, 0);
  const teeth = new InstancedMesh(tooth, new MeshBasicMaterial({ ...glow, opacity: 0.55 }), slots);
  const poles = new InstancedMesh(poleMark(dims), new MeshBasicMaterial({ ...glow, opacity: 0.65 }), count);
  const color = new Color();
  const matrix = new Matrix4();
  for (let i = 0; i < slots; i++) {
    teeth.setMatrixAt(i, matrix.makeRotationZ((i / slots) * Math.PI * 2));
    teeth.setColorAt(i, color);
  }
  for (let i = 0; i < count; i++) {
    poles.setMatrixAt(i, matrix.makeRotationZ((i / count) * Math.PI * 2));
    poles.setColorAt(i, color.set(i % 2 ? SOUTH : NORTH));
  }
  for (const mesh of [teeth, poles]) {
    mesh.renderOrder = 2;
    mesh.frustumCulled = false;
    object.add(mesh);
  }
  return {
    object,
    update: (state) => {
      object.visible = shinesThrough(stator, state);
      if (!object.visible) return;
      const { phase } = state;
      poles.rotation.z = phase * RAD;
      for (let i = 0; i < slots; i++) {
        const strength = field(polePairs, phase, (i / slots) * 360);
        teeth.setColorAt(i, color.set(strength < 0 ? SOUTH : NORTH).multiplyScalar(strength * strength));
      }
      if (teeth.instanceColor) teeth.instanceColor.needsUpdate = true;
    },
    dispose: () => {
      for (const mesh of [teeth, poles]) {
        mesh.geometry.dispose();
        mesh.material.dispose();
        mesh.dispose();
      }
    },
  };
}

/** Arc at the front end of the rotor, as wide as one pole. */
function poleMark({ polePairs, rotorR, stackZ }: MotorDims): ExtrudeGeometry {
  const half = (Math.PI / (polePairs * 2)) * 0.82;
  const arc = new Shape();
  arc.absarc(0, 0, rotorR - 0.02, -half, half, false);
  arc.absarc(0, 0, rotorR - 0.12, half, -half, true);
  return new ExtrudeGeometry(arc, { depth: 0.02, bevelEnabled: false }).translate(0, 0, stackZ + 0.062);
}
