import { Matrix4, Quaternion, Vector3 } from 'three';
import { RAD } from '../../math';
import type { Part, PartInstances } from '../../modeling/part';
import { crankAt, valveLift } from '../../motion/four-stroke';
import type { Pose } from '../types';
import type { VTwinPart } from './catalog';
import { dims } from './dims';
import type { VTwinMoving } from './moving';
import { bore, inBank, pushrod, sideOf } from './shapes';

const CLUTCH_RATIO = 0.5;
const CHAIN_WHEEL_R = 0.3;
const CHAIN_Z = -1.08;
const SPRING_LENGTH = 0.262;
const ROCKER_Y = 3.52;
const LIFTER_LENGTH = 0.44;
const RING_HEIGHTS = [0.075, 0.145, 0.23].map((below) => dims.pinToCrown - below);

/** Sets every moving piece. Nothing is allocated per frame, except by the math of crank and chain. */
export function createPose(moving: VTwinMoving, parts: ReadonlyMap<string, Part>): Pose {
  const m = new Matrix4();
  const local = new Matrix4();
  const frame = new Matrix4();
  const up = new Vector3(0, 1, 0);
  const one = new Vector3(1, 1, 1);
  const [direction, from, to, scale] = [new Vector3(), new Vector3(), new Vector3(), new Vector3()];
  const q = new Quaternion();
  const [bankX, bankY] = inBank(1, 0);
  const pushrods = [0, 1].map((cylinder) => [pushrod(cylinder, false), pushrod(cylinder, true)]);
  const { chain, links, piston, rings, rods, valves, push } = moving;
  const instances: PartInstances[] = [
    ...links,
    piston,
    rings.compression,
    rings.oil,
    ...Object.values(valves),
    ...Object.values(push),
  ];

  /** Frame of a cylinder for a part that travels with its bank. */
  const frameFor = (id: VTwinPart, cylinder: number, explode: number) =>
    bore(cylinder, parts.get(id)?.lateral(explode, 1), frame);

  const poseWheels = (turn: number) => {
    moving.crank.rotation.z = moving.sprocket.rotation.z = -turn;
    moving.cam.rotation.z = turn / 2;
    moving.clutch.rotation.z = moving.main.rotation.z = -turn * CLUTCH_RATIO;
    moving.counter.rotation.z = turn * CLUTCH_RATIO * 0.98;
    moving.pulley.rotation.z = -turn * CLUTCH_RATIO * 0.6;
    for (let i = 0; i < chain.links; i++) {
      const [x, y, angle] = chain.at(-turn * CHAIN_WHEEL_R + (i * chain.length) / chain.links);
      links[i % 2].setMatrixAt(i >> 1, m.makeRotationZ(angle).setPosition(x, y, CHAIN_Z));
    }
  };

  const posePiston = (phase: number, explode: number, cylinder: number) => {
    const { x, y, pin, tilt } = crankAt(dims, phase, cylinder);
    m.multiplyMatrices(frameFor('rods', cylinder, explode), local.makeRotationZ(tilt).setPosition(x, y, 0));
    rods[cylinder].position.setFromMatrixPosition(m);
    rods[cylinder].quaternion.setFromRotationMatrix(m);
    frameFor('pistons', cylinder, explode);
    piston.setMatrixAt(cylinder, m.makeTranslation(0, pin, 0).premultiply(frame));
    frameFor('rings', cylinder, explode);
    const spread = 1 + 0.28 * explode;
    for (let i = 0; i < 3; i++) {
      const height = pin + RING_HEIGHTS[i] + (1 - i) * 0.05 * explode;
      m.makeScale(spread, 1, spread).setPosition(0, height, 0).premultiply(frame);
      if (i < 2) rings.compression.setMatrixAt(cylinder * 2 + i, m);
      else rings.oil.setMatrixAt(cylinder, m);
    }
  };

  const poseValve = (cylinder: number, exhaust: 0 | 1, lift: number) => {
    const i = cylinder * 2 + exhaust;
    const drop = lift * dims.valveLift;
    const x = sideOf(cylinder) * (exhaust ? 1 : -1) * dims.valveX;
    const place = (mesh: PartInstances, index: number) => mesh.setMatrixAt(index, m.premultiply(frame));
    m.makeTranslation(x, dims.seatY - drop, 0);
    place(exhaust ? valves.exhaust : valves.intake, cylinder);
    m.makeScale(1, (SPRING_LENGTH - drop) / SPRING_LENGTH, 1).setPosition(x, 3.08, 0);
    place(valves.spring, i);
    valves.inner.setMatrixAt(i, m);
    m.makeTranslation(x, 3.0, 0);
    place(valves.guide, i);
    m.makeRotationX(-Math.asin(drop / dims.pivotZ)).setPosition(x, ROCKER_Y, dims.pivotZ);
    place(valves.arm, i);
  };

  /** The lifter rides the lobe; the pushrod spans lifter and rocker cup. */
  const posePushrod = (cylinder: number, exhaust: 0 | 1, lift: number) => {
    const i = cylinder * 2 + exhaust;
    const { direction: d, z, top } = pushrods[cylinder][exhaust];
    const rise = lift * dims.camLift;
    const radius = dims.camBase + rise;
    q.setFromUnitVectors(up, direction.set(d[0], d[1], 0));
    m.compose(from.set(d[0] * radius, dims.camY + d[1] * radius, z), q, one);
    push.lifter.setMatrixAt(i, m);
    push.roller.setMatrixAt(i, m);
    from.set(d[0] * (radius + LIFTER_LENGTH), dims.camY + d[1] * (radius + LIFTER_LENGTH), z);
    to.set(top[0] + sideOf(cylinder) * bankX * rise, top[1] + bankY * rise, top[2]);
    direction.copy(to).sub(from);
    const length = direction.length();
    q.setFromUnitVectors(up, direction.normalize());
    push.rod.setMatrixAt(i, m.compose(from, q, scale.set(1, length, 1)));
    push.ends.setMatrixAt(i * 2, m.compose(from, q, one));
    push.ends.setMatrixAt(i * 2 + 1, m.compose(to, q, one));
  };

  return (phase, explode) => {
    poseWheels(phase * RAD);
    for (const cylinder of [0, 1]) {
      posePiston(phase, explode, cylinder);
      frameFor('valves', cylinder, explode);
      valves.shaft.setMatrixAt(cylinder, m.makeTranslation(0, ROCKER_Y, dims.pivotZ).premultiply(frame));
      for (const exhaust of [0, 1] as const) {
        const lift = valveLift(dims, phase, cylinder, !exhaust);
        poseValve(cylinder, exhaust, lift);
        posePushrod(cylinder, exhaust, lift);
      }
    }
    for (const mesh of instances) mesh.instanceMatrix.needsUpdate = true;
  };
}
