import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { crankAt } from '../../motion/crank';
import { valveLift } from '../../motion/four-stroke';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import { CRANK_TEETH, PUMP_DRIVE, PUMP_TEETH, TIMING } from './chain';
import { dims, FINGER } from './dims';
import type { BmwMoving, Links } from './moving';
import { bore, fingerTurn, rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.232, 0.187, 0.14];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.5, length: 0.44 };

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: BmwMoving): Pose {
  const m = new Matrix4();
  const { piston, rods, rings, valves, timingChain, pumpChain } = moving;
  const instances = [piston, rods, rings.compression, rings.oil, ...Object.values(valves), ...[timingChain, pumpChain].flatMap(({ inner, outer }) => [inner, outer])]; // prettier-ignore
  const frames = dims.bores.map((_, i) => bore(i));
  const seats = SIDES.map((side) => dims.bores.map((z) => [-1, 1].map((s) => valveFrame(side, z + s * rowOf(side).z))));
  const from = { x: 0, y: 0 };
  const to = { x: 0, y: 0 };

  const poseValves = (phase: number, row: number, cylinder: number) => {
    const intake = row === 0;
    const lift = valveLift(dims, phase, cylinder, intake) * dims.valveLift;
    for (const [s, frame] of seats[row][cylinder].entries()) {
      const i = cylinder * 2 + s;
      const j = i + row * dims.bores.length * 2;
      (intake ? valves.intake : valves.exhaust).setMatrixAt(i, m.makeTranslation(0, -lift, 0).premultiply(frame));
      m.makeScale(1, (SPRING.length - lift) / SPRING.length, 1).setPosition(0, SPRING.y, 0);
      valves.spring.setMatrixAt(j, m.premultiply(frame));
      m.makeRotationZ(-fingerTurn(lift)).setPosition(FINGER.pivot[0], FINGER.pivot[1], 0);
      valves.finger.setMatrixAt(j, m.premultiply(frame));
    }
  };

  const poseCylinder = (phase: number, explode: number, i: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, i);
    const z = dims.bores[i];
    piston.setMatrixAt(i, m.makeTranslation(0, pin, z));
    rods.setMatrixAt(i, m.makeRotationZ(tilt).setPosition(x, y, z));
    poseRings(rings, i, frames[i], pin, RING_HEIGHTS, explode, 0.2);
    poseValves(phase, 0, i);
    poseValves(phase, 1, i);
  };

  const poseChain = ({ inner, outer }: Links, { z, loop }: typeof TIMING, travel: number) => {
    loop.joint(travel, from);
    for (let i = 0; i < loop.links; i++) {
      loop.joint(travel + i + 1, to);
      m.makeRotationZ(Math.atan2(to.y - from.y, to.x - from.x)).setPosition(from.x, from.y, z);
      (i % 2 ? outer : inner).setMatrixAt(i >> 1, m);
      from.x = to.x;
      from.y = to.y;
    }
  };

  return (phase, explode) => {
    const turn = -phase * RAD;
    moving.crank.rotation.z = moving.flywheel.rotation.z = turn;
    for (const cam of moving.cams) cam.rotation.z = turn / 2;
    for (const { spin, ratio } of moving.timingWheels) spin.rotation.z = turn * ratio;
    for (const { spin, ratio } of moving.accessory) spin.rotation.z = turn * ratio;
    for (const wheel of moving.pumpWheels) wheel.rotation.z = turn;
    poseChain(timingChain, TIMING, (phase / 360) * CRANK_TEETH);
    poseChain(pumpChain, PUMP_DRIVE, (phase / 360) * PUMP_TEETH);
    moving.liners.position.y = 0.2 * explode;
    for (let i = 0; i < dims.bores.length; i++) poseCylinder(phase, explode, i);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
