import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { poseBelt } from '../../modeling/toothed-belt';
import { crankAt } from '../../motion/crank';
import { valveLift } from '../../motion/four-stroke';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import { dims, FINGER } from './dims';
import { OIL_DRIVE, OIL_TEETH, PUMP_BELT, PUMP_TEETH, TEETH, TIMING } from './drives';
import type { TsiMoving } from './moving';
import { bore, fingerTurn, rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.21, 0.17, 0.128];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.6, length: 0.36 };
/** The real one turns about 40 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: TsiMoving): Pose {
  const m = new Matrix4();
  const { piston, pins, rods, rodShells, rings, valves, springs, fingers } = moving;
  const instances = [piston, pins, rods, rodShells, rings.compression, rings.oil, valves.intake, valves.exhaust, springs, fingers]; // prettier-ignore
  const frames = dims.bores.map((_, i) => bore(i));
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * rowOf(side).z))));

  const poseValves = (phase: number, row: number, cylinder: number) => {
    const intake = row === 0;
    const lift = valveLift(dims, phase, cylinder, intake) * dims.valveLift;
    for (const [s, frame] of seats[row][cylinder].entries()) {
      const i = cylinder * 2 + s;
      const j = i + row * dims.bores.length * 2;
      (intake ? valves.intake : valves.exhaust).setMatrixAt(i, m.makeTranslation(0, -lift, 0).premultiply(frame));
      m.makeScale(1, (SPRING.length - lift) / SPRING.length, 1).setPosition(0, SPRING.y, 0);
      springs.setMatrixAt(j, m.premultiply(frame));
      m.makeRotationZ(fingerTurn(lift)).setPosition(FINGER.pivot[0], FINGER.pivot[1], 0);
      fingers.setMatrixAt(j, m.premultiply(frame));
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
    moving.rotor.rotation.z = turn * TURBO_RATIO;
    poseBelt(moving.timingTeeth, TIMING.loop, TIMING.z, turns * TEETH.crank);
    poseBelt(moving.pumpTeeth, PUMP_BELT.loop, PUMP_BELT.z, (turns / 2) * PUMP_TEETH.cam);
    poseChain(moving.chain, OIL_DRIVE.loop, OIL_DRIVE.z, turns * OIL_TEETH.crank);
    for (let i = 0; i < dims.bores.length; i++) poseCylinder(phase, explode, i);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
