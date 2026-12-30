/* Sampled at every degree of the 720° cycle, in each cylinder's own frame. Lengths in units of 100 mm, stated here on purpose. */
import { Matrix4, Vector3 } from 'three';
import { expect, it } from 'vitest';
import vtwin from '../../src/engines/vtwin';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const CRANK = 0.44;
const ROD = 1.75;
const DECK = 2.62;
const PIN_TO_CROWN = 0.4;
const SKIRT = 0.39;
const FLYWHEEL = 0.86;
const SEAT = 2.74;
const VALVE_LIFT = 0.11;
const CAM = { y: 0.62, base: 0.13, lift: 0.077 };

const assembly = build(vtwin);
const [pistons] = copies(assembly, 'pistons');
const [intake, exhaust] = copies(assembly, 'valves');
const [lifters, , pushrods] = copies(assembly, 'cams');
const rods = movingGroups(assembly, 'rods').slice(-2);
const [camshaft] = movingGroups(assembly, 'cams').slice(-1);
/** From the engine to a cylinder that leans 26° to one side. */
const intoBore = [26, -26].map((tilt) => new Matrix4().makeRotationZ((tilt * Math.PI) / 180));
const pinHeight = (c: number) => matrixAt(pistons, c).premultiply(intoBore[c]).elements[13];
const valveHeight = (c: number, k: number) => matrixAt(k ? exhaust : intake, c).premultiply(intoBore[c]).elements[13];
const everyDegree = (check: (phase: number, cylinder: number) => void) => {
  for (let phase = 0; phase < 720; phase++) {
    assembly.pose(phase, 0);
    check(phase, 0);
    check(phase, 1);
  }
};

it('pistons clear head, valves and flywheels', () => {
  const least = { head: Infinity, valves: Infinity, flywheels: Infinity };
  everyDegree((_, c) => {
    const pin = pinHeight(c);
    least.head = Math.min(least.head, DECK - pin - PIN_TO_CROWN);
    least.flywheels = Math.min(least.flywheels, pin - SKIRT - FLYWHEEL);
    for (const k of [0, 1]) least.valves = Math.min(least.valves, valveHeight(c, k) - pin - PIN_TO_CROWN);
  });
  for (const [what, gap] of Object.entries(least)) expect(gap, what).toBeGreaterThan(0);
});

it('both rods stay joined to the shared crankpin and their pistons', () => {
  let error = 0;
  everyDegree((phase, c) => {
    const turn = (-phase * Math.PI) / 180;
    const { position, quaternion } = rods[c];
    const crankpin = new Vector3(-Math.sin(turn) * CRANK, Math.cos(turn) * CRANK, 0);
    const end = new Vector3(0, ROD, 0).applyQuaternion(quaternion).add(position).applyMatrix4(intoBore[c]);
    error = Math.max(error, crankpin.distanceTo(position), Math.abs(end.x), Math.abs(end.y - pinHeight(c)));
  });
  expect(error).toBeLessThan(1e-5);
});

it('the lifters follow the real cam lobes and match the valve lift', () => {
  const [lobes] = madeOf(assembly, 'cams', 'lobe');
  let error = 0;
  for (let phase = 0; phase < 720; phase += 5) {
    assembly.pose(phase, 0);
    for (let i = 0; i < 4; i++) {
      const [x, y, z] = new Vector3().setFromMatrixPosition(matrixAt(lifters, i)).toArray();
      const height = Math.hypot(x, y - CAM.y);
      const radius = radiusAt(lobes, Math.atan2(y - CAM.y, x) - camshaft.rotation.z, z, 0.037);
      const lift = ((SEAT - valveHeight(i >> 1, i % 2)) / VALVE_LIFT) * CAM.lift;
      error = Math.max(error, Math.abs(radius - height), Math.abs(height - CAM.base - lift));
    }
  }
  expect(error).toBeLessThan(0.002);
});

it('the pushrods keep their length', () => {
  const lengths = [0, 1, 2, 3].map((): number[] => []);
  everyDegree(() =>
    lengths.forEach((list, i) => list.push(new Vector3().setFromMatrixColumn(matrixAt(pushrods, i), 1).length())),
  );
  for (const list of lengths) expect(Math.max(...list) - Math.min(...list)).toBeLessThan(0.005);
});

it('the top dead centers are 308° apart, for the 52° V', () => {
  const heights: [number[], number[]] = [[], []];
  everyDegree((_, c) => heights[c].push(pinHeight(c)));
  expect(heights.map(peaks)).toEqual([
    [26, 386],
    [334, 694],
  ]);
});

it('the position sensor looks at 30 teeth and a gap on the left flywheel', () => {
  assembly.pose(0, 0);
  const spot = vtwin.wiring?.devices.find(({ id }) => id === 'crank')?.spots[0].at ?? [0, 0, 0];
  const places = new Set<number>();
  for (const corner of cornersOf(assembly, 'crank')) {
    const radius = fromAxis(corner);
    if (corner.z > -0.47 || radius < 0.8) continue;
    expect(Math.abs(radius - Math.hypot(spot[0], spot[1]))).toBeLessThan(0.06);
    places.add(Math.round((Math.atan2(corner.y, corner.x) / Math.PI) * 16 + 32) % 32);
  }
  expect(places.size).toBe(30);
});
