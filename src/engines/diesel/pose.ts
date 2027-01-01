import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { poseBelt } from '../../modeling/toothed-belt';
import { crankAt } from '../../motion/crank';
import { valveLift } from '../../motion/four-stroke';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import { dims, FINGER } from './dims';
import { OIL_DRIVE, OIL_TEETH, TEETH, TIMING } from './drives';
import type { DieselMoving } from './moving';
import { bore, fingerTurn, KINDS, SIDES, valveAt } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.35, 0.285, 0.225];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.55, length: 0.37 };
/** The real one turns about 40 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: DieselMoving): Pose {
  const m = new Matrix4();
  const { piston, pins, rods, rodShells, rings, intakeValves, exhaustValves, springs, fingers } = moving;
  const instances = [piston, pins, rods, rodShells, rings.compression, rings.oil, intakeValves, exhaustValves, springs, fingers]; // prettier-ignore
  const frames = dims.bores.map((_, i) => bore(i));
  const seats = KINDS.map((kind) => dims.bores.map((z) => SIDES.map((side) => valveAt(side, z, kind))));

  /** Both valves of a kind stand under different camshafts, and open together. */
  const poseValves = (phase: number, k: number, cylinder: number) => {
    const lift = valveLift(dims, phase, cylinder, k === 0) * dims.valveLift;
    for (const [s, frame] of seats[k][cylinder].entries()) {
      const place = cylinder * 2 + s;
      const i = k * dims.bores.length * 2 + place;
      (k === 0 ? intakeValves : exhaustValves).setMatrixAt(place, m.makeTranslation(0, -lift, 0).premultiply(frame));
      m.makeScale(1, (SPRING.length - lift) / SPRING.length, 1).setPosition(0, SPRING.y, 0);
      springs.setMatrixAt(i, m.premultiply(frame));
      m.makeRotationZ(fingerTurn(lift)).setPosition(FINGER.pivot[0], FINGER.pivot[1], 0);
      fingers.setMatrixAt(i, m.premultiply(frame));
    }
  };

  const poseCylinder = (phase: number, explode: number, i: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, i);
    const z = dims.bores[i];
    piston.setMatrixAt(i, m.makeTranslation(0, pin, z));
    pins.setMatrixAt(i, m);
    rods.setMatrixAt(i, m.makeRotationZ(tilt).setPosition(x, y, z));
    rodShells.setMatrixAt(i, m);
    poseRings(rings, i, frames[i], pin, RING_HEIGHTS, explode, 0.2);
    poseValves(phase, 0, i);
    poseValves(phase, 1, i);
  };

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    for (const { spin, ratio } of moving.wheels) spin.rotation.z = turn * ratio;
    moving.turbo.rotation.z = turn * TURBO_RATIO;
    poseBelt(moving.timingTeeth, TIMING.loop, TIMING.z, turns * TEETH.crank);
    poseBelt(moving.oilTeeth, OIL_DRIVE.loop, OIL_DRIVE.z, turns * OIL_TEETH.crank);
    for (let i = 0; i < dims.bores.length; i++) poseCylinder(phase, explode, i);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
