import { Matrix4 } from 'three';
import { RAD } from '../../math';
import { poseChain } from '../../modeling/chain';
import { crankAt } from '../../motion/crank';
import { valveLift } from '../../motion/four-stroke';
import { poseRings } from '../../motion/piston';
import type { Pose } from '../types';
import { BALANCE, BALANCER_TEETH, CRANK_TEETH, PUMP_DRIVE, PUMP_TEETH, TIMING } from './chain';
import { dims, FINGER } from './dims';
import type { AudiMoving } from './moving';
import { bore, fingerTurn, rowOf, SIDES, valveFrame } from './shapes';

/** Above the piston pin. */
export const RING_HEIGHTS = [0.232, 0.187, 0.142];
/** Foot and length of the springs along the stem, with the valve closed. */
export const SPRING = { y: 0.56, length: 0.36 };
/** The real one turns about 30 times as fast as the crankshaft. That would only be a blur. */
const TURBO_RATIO = 7;

/** Sets every moving piece. Nothing is allocated per frame. */
export function createPose(moving: AudiMoving): Pose {
  const m = new Matrix4();
  const { piston, rods, rings, valves, chains } = moving;
  const instances = [piston, rods, rings.compression, rings.oil, ...Object.values(valves)];
  const wheels = [...moving.balancers, ...moving.timingWheels, ...moving.coolantPump, moving.oilPump, ...moving.accessory]; // prettier-ignore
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

  return (phase, explode) => {
    const turn = -phase * RAD;
    const turns = phase / 360;
    moving.crank.rotation.z = moving.flywheel.rotation.z = turn;
    for (const cam of moving.cams) cam.rotation.z = turn / 2;
    for (const { spin, ratio } of wheels) spin.rotation.z = turn * ratio;
    moving.turbo.rotation.z = turn * TURBO_RATIO;
    poseChain(chains.timing, TIMING.loop, TIMING.z, turns * CRANK_TEETH);
    poseChain(chains.balance, BALANCE.loop, BALANCE.z, turns * BALANCER_TEETH);
    poseChain(chains.pump, PUMP_DRIVE.loop, PUMP_DRIVE.z, turns * PUMP_TEETH.crank);
    for (let i = 0; i < dims.bores.length; i++) poseCylinder(phase, explode, i);
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
