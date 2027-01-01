/* Sampled at every degree of the 720° cycle, in each cylinder's own frame. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, Matrix4, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import vtwin from '../../src/engines/vtwin';
import { toward } from '../../src/scene/camera-rig';
import { spotOf } from '../../src/scene/devices';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const INCH = 0.254;
const CRANK = (4.625 * INCH) / 2;
const ROD = 1.89;
const HEAD = 2.845;
const PIN_TO_CROWN = 0.352;
const TAIL = 0.221;
const FLYWHEEL = 4.125 * INCH;
const SEAT = 2.965;
const VALVE_LIFT = 0.64 * INCH;
const ROCKER_RATIO = 0.55 / 0.34;
const CAM = { y: 0.49, base: 0.15, roller: 0.085 };
/** z of each lobe: front intake, front exhaust, rear intake, rear exhaust. */
const LOBES = [0.99, 1.23, 0.87, 1.11];

const assembly = build(vtwin);
const [pistons] = copies(assembly, 'pistons');
const [pins] = copies(assembly, 'pins');
const [intake] = copies(assembly, 'intakevalves');
const [exhaust] = copies(assembly, 'exhaustvalves');
const [tappets] = copies(assembly, 'tappets');
const [pushrods] = copies(assembly, 'pushrods');
const rods = movingGroups(assembly, 'rods').slice(-2);
const [camshaft] = movingGroups(assembly, 'camshaft').slice(-1);
/** From the engine to a cylinder that leans 22.5° to one side. */
const intoBore = [22.5, -22.5].map((tilt) => new Matrix4().makeRotationZ((tilt * Math.PI) / 180));
const pinHeight = (c: number) => matrixAt(pistons, c).premultiply(intoBore[c]).elements[13];
const valveHeight = (c: number, k: number) => matrixAt(k ? exhaust : intake, c).premultiply(intoBore[c]).elements[13];
const everyDegree = (check: (phase: number, cylinder: number) => void) => {
  for (let phase = 0; phase < 720; phase++) {
    assembly.pose(phase, 0);
    check(phase, 0);
    check(phase, 1);
  }
};
it('has the published dimensions', () => {
  // 4⅛ × 4⅝ inch: 124 cubic inches, or 2.0 liters
  const bore = 4.125 * INCH;
  expect((Math.PI / 4) * bore ** 2 * 2 * CRANK * 2).toBeCloseTo(2.026, 3);
  assembly.pose(0, 0);
  const rings = cornersOf(assembly, 'crank').filter(({ z }) => z > 0.2 && z < 0.48);
  expect(Math.max(...rings.map((corner) => fromAxis(corner)))).toBeCloseTo(FLYWHEEL, 2);
});

it('pistons clear head, valves, flywheels and each other', () => {
  const least = { head: Infinity, valves: Infinity, flywheels: Infinity };
  everyDegree((_, c) => {
    const pin = pinHeight(c);
    least.head = Math.min(least.head, HEAD - pin - PIN_TO_CROWN);
    // Between the flywheels there is room for the crankpin only, so that the skirt has to stay outside of them
    least.flywheels = Math.min(least.flywheels, pin - TAIL - FLYWHEEL);
    for (const k of [0, 1]) least.valves = Math.min(least.valves, valveHeight(c, k) - pin - PIN_TO_CROWN);
  });
  for (const [what, gap] of Object.entries(least)) expect(gap, what).toBeGreaterThan(0);
});

it('both rods stay joined to the shared crankpin, and to their pistons by the pins', () => {
  let error = 0;
  everyDegree((phase, c) => {
    const turn = (-phase * Math.PI) / 180;
    const { position, quaternion } = rods[c];
    const crankpin = new Vector3(-Math.sin(turn) * CRANK, Math.cos(turn) * CRANK, 0);
    const end = new Vector3(0, ROD, 0).applyQuaternion(quaternion).add(position).applyMatrix4(intoBore[c]);
    const pin = new Vector3().setFromMatrixPosition(matrixAt(pins, c)).applyMatrix4(intoBore[c]);
    error = Math.max(error, crankpin.distanceTo(position), end.distanceTo(pin), Math.abs(pin.y - pinHeight(c)));
  });
  expect(error).toBeLessThan(1e-5);
});

/** How far the lobe lets a roller come towards the camshaft, along its tappet. */
function rollerHeight(along: number, z: number): number {
  const [lobes] = madeOf(assembly, 'camshaft', 'lobe');
  let height = 0;
  for (let a = -0.6; a <= 0.6; a += 0.04) {
    const r = radiusAt(lobes, along + a - camshaft.rotation.z, z, 0.046);
    const across = r * Math.sin(a);
    if (Math.abs(across) < CAM.roller) height = Math.max(height, r * Math.cos(a) + Math.sqrt(CAM.roller ** 2 - across ** 2)); // prettier-ignore
  }
  return height;
}

it('the rollers of the tappets follow the real cam lobes and match the valve lift', () => {
  let error = 0;
  let highest = 0;
  for (let phase = 0; phase < 720; phase += 20) {
    assembly.pose(phase, 0);
    for (let i = 0; i < 4; i++) {
      const [x, y, z] = new Vector3().setFromMatrixPosition(matrixAt(tappets, i)).toArray();
      expect(z).toBeCloseTo(LOBES[i], 6);
      const height = Math.hypot(x, y - CAM.y);
      const drop = SEAT - valveHeight(i >> 1, i % 2);
      highest = Math.max(highest, drop);
      const lobe = rollerHeight(Math.atan2(y - CAM.y, x), z) - CAM.roller;
      error = Math.max(error, Math.abs(height - lobe), Math.abs(height - CAM.base - drop / ROCKER_RATIO));
    }
  }
  expect(error).toBeLessThan(0.003);
  expect(highest).toBeCloseTo(VALVE_LIFT, 2);
});

it('the pushrods keep their length, and each fits one place only', () => {
  const lengths = [0, 1, 2, 3].map((): number[] => []);
  everyDegree(() =>
    lengths.forEach((list, i) => list.push(new Vector3().setFromMatrixColumn(matrixAt(pushrods, i), 1).length())),
  );
  for (const list of lengths) expect(Math.max(...list) - Math.min(...list)).toBeLessThan(0.005);
  // From long to short, as the kit's instructions tell them apart
  const [frontIntake, frontExhaust, rearIntake, rearExhaust] = lengths.map(([length]) => length);
  expect(frontExhaust).toBeGreaterThan(rearExhaust);
  expect(rearExhaust).toBeGreaterThan(frontIntake);
  expect(frontIntake).toBeGreaterThan(rearIntake);
});

it('the top dead centers are 315° and 405° apart, for the 45° V', () => {
  const heights: [number[], number[]] = [[], []];
  everyDegree((_, c) => heights[c].push(pinHeight(c)));
  const [front, rear] = heights.map(peaks);
  expect(front).toHaveLength(2);
  expect(rear).toHaveLength(2);
  expect(Math.abs(front[0] - 22.5)).toBeLessThan(1);
  expect(Math.abs(rear[0] - 337.5)).toBeLessThan(1);
});

it('the camshaft turns at half speed, and the breather as fast as the crankshaft', () => {
  const turned = (part: string) => {
    const [wheel] = movingGroups(assembly, part).slice(-1);
    assembly.pose(0, 0);
    const before = wheel.rotation.z;
    assembly.pose(90, 0);
    return ((wheel.rotation.z - before) * 180) / Math.PI;
  };
  expect(turned('crank')).toBeCloseTo(-90, 6);
  expect(turned('pinion')).toBeCloseTo(-90, 6);
  expect(turned('camshaft')).toBeCloseTo(45, 6);
  expect(turned('breather')).toBeCloseTo(-90, 6);
});

it('the gears in the chest mesh: teeth reach into the gaps, but never touch the other wheel', () => {
  assembly.pose(0, 0);
  const radii = (part: string, center: [number, number]) => {
    const wheel = cornersOf(assembly, part).filter(({ z }) => z > 1.3 && z < 1.43);
    return Math.max(...wheel.map((corner) => fromAxis(corner, center)));
  };
  const cam = radii('camshaft', [0, CAM.y]);
  const pinion = radii('pinion', [0, 0]);
  expect(cam + pinion).toBeGreaterThan(CAM.y);
  expect(cam + pinion).toBeLessThan(CAM.y + 0.04);
});

it('the flywheels clear the crankcase', () => {
  // Between the walls of the chamber, which stand at 0.56 to both sides
  const radii = (part: string) =>
    cornersOf(assembly, part)
      .filter(({ z }) => Math.abs(z) < 0.5)
      .map((corner) => fromAxis(corner));
  const chamber = Math.min(...radii('rightcase'), ...radii('leftcase'));
  expect(Math.max(...radii('crank'))).toBeLessThan(chamber);
});

it('the position sensor looks at 30 teeth and a gap on the left flywheel', () => {
  assembly.pose(0, 0);
  const spot = vtwin.wiring?.devices.find(({ id }) => id === 'crank')?.spots[0].at ?? [0, 0, 0];
  expect(spot[2]).toBeCloseTo(-0.33, 2);
  const places = new Set<number>();
  for (const corner of cornersOf(assembly, 'crank')) {
    const radius = fromAxis(corner);
    if (corner.z > -0.2 || radius < 1.03) continue;
    expect(Math.hypot(spot[0], spot[1]) - radius).toBeGreaterThan(0);
    places.add(Math.round((Math.atan2(corner.y, corner.x) / Math.PI) * 16 + 32) % 32);
  }
  expect(places.size).toBe(30);
});

it('nothing solid stands between the camera and a sensor or valve that is shown closely', () => {
  assembly.pose(0, 0);
  for (const { meshes } of assembly.parts)
    for (const mesh of meshes) {
      mesh.updateWorldMatrix(true, false);
      if (mesh instanceof InstancedMesh) mesh.computeBoundingSphere();
    }
  const blocked = (vtwin.wiring?.devices ?? []).flatMap(({ id }) => {
    const spot = spotOf(assembly, id);
    if (!spot) return [id];
    const [x, y, z] = spot.out;
    const level = Math.hypot(x, z);
    const degrees = (angle: number) => (angle * 180) / Math.PI;
    const isUpright = level < 0.3 * Math.abs(y);
    const elevation = Math.max(26, Math.min(50, degrees(Math.atan2(y, level))));
    const way = toward([isUpright ? 52 : degrees(Math.atan2(x, z)), elevation]);
    const camera = new Vector3(...spot.middle).addScaledVector(way, 4);
    const ray = new Raycaster(camera, way.negate(), 0, 3.85);
    return assembly.parts
      .filter((part) => part.id !== 'harness' && !part.definition.internal && !spot.hiddenBy.includes(part.id))
      .filter((part) => ray.intersectObjects([...part.meshes], false).length)
      .map((part) => `${id} behind ${part.id}`);
  });
  expect(blocked).toEqual([]);
});
