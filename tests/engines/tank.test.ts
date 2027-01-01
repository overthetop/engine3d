/* Sampled over the 720° cycle, in each cylinder's own frame. Lengths in units of 200 mm, stated here on purpose. */
import { InstancedMesh, Matrix4, Mesh, type Object3D, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import tank from '../../src/engines/tank';
import { toward } from '../../src/scene/camera-rig';
import { spotOf } from '../../src/scene/devices';
import { testGearPair } from './gear-pair';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const INCH = 0.127;
const CRANK = 2.875 * INCH;
const ROD = 11 * INCH;
const CRANKPIN = 1.875 * INCH;
const THROWS = [2.375, 1.425, 0.475, -0.475, -1.425, -2.375];
/** The rods of the right bank sit this far to the front on their crankpin, those of the left bank to the rear. */
const STAGGER = 0.1;
const CAM = { y: 2.97, base: 0.1, roller: 0.075, lift: 0.46 * INCH };

const assembly = build(tank);
const [pistons] = copies(assembly, 'pistons');
const [pins] = copies(assembly, 'pins');
const [rods] = copies(assembly, 'rods');
const valves = { intake: copies(assembly, 'intakevalves')[0], exhaust: copies(assembly, 'exhaustvalves')[0] };
const cylinders = Array.from({ length: 12 }, (_, c) => c);
/** From the engine to a bank that leans 45° to one side. The first six cylinders are the right bank. */
const intoBank = [45, -45].map((tilt) => new Matrix4().makeRotationZ((tilt * Math.PI) / 180));
const local = (mesh: InstancedMesh, c: number, i = c) => matrixAt(mesh, i).premultiply(intoBank[c < 6 ? 0 : 1]);
const pinHeight = (c: number) => local(pistons, c).elements[13];
const everyDegree = (check: (phase: number) => void, step = 1) => {
  for (let phase = 0; phase < 720; phase += step) {
    assembly.pose(phase, 0);
    check(phase);
  }
};
/** Every corner of a repeated piece, in its own frame. */
const cornersOfPiece = (mesh: InstancedMesh) => {
  const position = mesh.geometry.getAttribute('position');
  return Array.from({ length: position.count }, (_, i) => new Vector3().fromBufferAttribute(position, i));
};
/** How far a valve is off its seat, along its own stem. */
const seats = Object.values(valves).map((mesh) => {
  assembly.pose(0, 0);
  return cylinders.map((c) => new Vector3().setFromMatrixPosition(matrixAt(mesh, c)));
});
/** Cylinder 1R fires at 0°, so that some valves are open then. Their seats are where they stand 90° after they fire. */
const FIRES = [0, 480, 240, 600, 120, 360, 270, 30, 510, 150, 390, 630];
cylinders.forEach((c) => {
  assembly.pose(FIRES[c] + 60, 0);
  Object.values(valves).forEach((mesh, k) => seats[k][c].setFromMatrixPosition(matrixAt(mesh, c)));
});
const lift = (c: number, k: number) =>
  seats[k][c].distanceTo(new Vector3().setFromMatrixPosition(matrixAt(Object.values(valves)[k], c)));

it('has the published dimensions', () => {
  const heights: number[] = [];
  everyDegree(() => heights.push(pinHeight(0)));
  const stroke = (Math.max(...heights) - Math.min(...heights)) / INCH;
  expect(stroke).toBeCloseTo(5.75, 3);
  // 1,790 cubic inches
  expect((Math.PI / 4) * 5.75 ** 2 * stroke * 12).toBeCloseTo(1791.8, 0);
  const skirt = Math.max(...cornersOfPiece(pistons).map(({ x, z }) => Math.hypot(x, z)));
  expect((2 * skirt) / INCH).toBeCloseTo(5.7415, 2);
});

it('fires in the order of the manual, 30° and 90° apart', () => {
  const heights = cylinders.map((): number[] => []);
  const open = cylinders.map((): number[] => []);
  everyDegree(() => {
    for (const c of cylinders) {
      heights[c].push(pinHeight(c));
      open[c].push(Math.max(lift(c, 0), lift(c, 1)));
    }
  });
  // Of the two tops in a cycle, a cylinder fires at the one with both valves shut
  const fires = heights.map((list, c) => peaks(list).find((phase) => open[c][phase] < 0.001) ?? Number.NaN);
  const names = ['1R', '2R', '3R', '4R', '5R', '6R', '1L', '2L', '3L', '4L', '5L', '6L'];
  const order = cylinders.toSorted((a, b) => fires[a] - fires[b]);
  expect(order.map((c) => names[c])).toEqual(['1R', '2L', '5R', '4L', '3R', '1L', '6R', '5L', '2R', '3L', '4R', '6L']);
  const gaps = order.map((c, i) => (fires[order[(i + 1) % 12]] - fires[c] + 720) % 720);
  expect(gaps).toEqual(cylinders.map((i) => (i % 2 ? 90 : 30)));
});

it('the valves open and close at the published angles, and by the published lift', () => {
  const open = [0, 1].map((): number[] => []);
  everyDegree((phase) => open.forEach((list, k) => lift(0, k) > 0.0005 && list.push(phase)));
  // 1R fires at 0°. The first and last degrees are left to the ramps of the lobes
  const near = (value: number, angle: number) => expect(Math.abs(value - angle)).toBeLessThan(14);
  near(Math.min(...open[0]), 360 - 25);
  near(Math.max(...open[0]), 540 + 55);
  near(Math.min(...open[1]), 180 - 45);
  near(Math.max(...open[1]), 360 + 20);
  const highest = [0, 0];
  everyDegree(() => highest.forEach((value, k) => (highest[k] = Math.max(value, lift(3, k)))));
  for (const value of highest) expect(value).toBeCloseTo(CAM.lift, 4);
});

it('pistons clear the valves, the domed chamber and the crankshaft', () => {
  const crown = cornersOfPiece(pistons).filter(({ y }) => y > 0.4);
  const profile = crown.map((p) => [Math.hypot(p.x, p.z), p.y]).toSorted(([a], [b]) => a - b);
  /** Height of the crown at a distance from the middle. */
  const top = (r: number) => {
    const i = profile.findIndex(([at]) => at >= r);
    if (i < 1) return profile[0][1];
    const [[a, low], [b, high]] = [profile[i - 1], profile[i]];
    return b - a < 1e-6 ? Math.max(low, high) : low + ((high - low) * (r - a)) / (b - a);
  };
  const counterweights = Math.max(...cornersOf(assembly, 'crank').map((corner) => fromAxis(corner)));
  expect(counterweights).toBeGreaterThan(0.6);
  const tail = Math.min(...cornersOfPiece(pistons).map(({ y }) => y));
  const faces = Object.values(valves).map((mesh) => cornersOfPiece(mesh).filter(({ y }) => y < 0.03));
  const least = { valves: Infinity, crank: Infinity, roof: Infinity };
  everyDegree(() => {
    for (const c of [0, 7]) {
      const pin = pinHeight(c);
      least.crank = Math.min(least.crank, pin + tail - counterweights);
      if (pin < CRANK + ROD - 0.25) continue;
      faces.forEach((face, k) => {
        const matrix = local(Object.values(valves)[k], c);
        for (const corner of face) {
          const point = corner.clone().applyMatrix4(matrix);
          const z = point.z - THROWS[c % 6] - (c < 6 ? STAGGER : -STAGGER);
          least.valves = Math.min(least.valves, point.y - pin - top(Math.hypot(point.x, z)));
        }
      });
    }
  }, 2);
  assembly.pose(0, 0);
  const piston = matrixAt(pistons, 0);
  const up = new Vector3().setFromMatrixColumn(piston, 1);
  const heads = [...(assembly.part('cylinders')?.meshes ?? [])];
  for (const mesh of heads) mesh.updateWorldMatrix(true, false);
  for (const point of crown.filter((_, i) => i % 40 === 0)) {
    const ray = new Raycaster(point.clone().applyMatrix4(piston), up, 0, 0.5);
    const [hit] = ray.intersectObjects(heads, false);
    if (hit) least.roof = Math.min(least.roof, hit.distance);
  }
  for (const [what, gap] of Object.entries(least)) {
    expect(gap, what).toBeGreaterThan(0);
    expect(gap, what).toBeLessThan(1);
  }
});

it('two rods share each real crankpin, and stay joined to their pistons', () => {
  const [spin] = movingGroups(assembly, 'crank').slice(-1);
  assembly.pose(0, 0);
  const corners = cornersOf(assembly, 'crank');
  const crankpins = THROWS.map((z) => {
    // The ends of the pin, just before the webs beside it
    const pin = corners.filter((p) => Math.abs(Math.abs(p.z - z) - 0.2) < 1e-4);
    const ends = [pin.map(({ x }) => x), pin.map(({ y }) => y)].map((v) => [Math.min(...v), Math.max(...v)]);
    for (const [low, high] of ends) expect((high - low) / 2).toBeCloseTo(CRANKPIN, 2);
    return new Vector3((ends[0][0] + ends[0][1]) / 2, (ends[1][0] + ends[1][1]) / 2, 0);
  });
  const start = spin.rotation.z;
  let error = 0;
  everyDegree(() => {
    for (const c of cylinders) {
      const rod = matrixAt(rods, c);
      const foot = new Vector3().setFromMatrixPosition(rod);
      const crankpin = crankpins[c % 6].clone().applyAxisAngle(new Vector3(0, 0, 1), spin.rotation.z - start);
      error = Math.max(error, Math.hypot(foot.x - crankpin.x, foot.y - crankpin.y));
      const pin = new Vector3().setFromMatrixPosition(matrixAt(pins, c));
      error = Math.max(error, new Vector3(0, ROD, 0).applyMatrix4(rod).distanceTo(pin));
      error = Math.max(error, pin.distanceTo(new Vector3().setFromMatrixPosition(matrixAt(pistons, c))));
    }
  }, 5);
  expect(error).toBeLessThan(0.002);
});

it('the rollers of the rocker arms follow the real cam lobes', () => {
  const arms = copies(assembly, 'rockerarms');
  // Middle of each roller, seen from the pivot of its arm, which is 0.32 beside the camshaft and 0.23 above it
  const reach = CAM.base + CAM.roller;
  const rollers = [1, -1].map((side) => new Vector3(side * (reach / 2 - 0.32), reach * Math.cos(Math.PI / 6) - 0.23, side * 0.15)); // prettier-ignore
  arms.forEach((arm, k) => {
    const rim = cornersOfPiece(arm).filter((p) => Math.abs(Math.hypot(p.x - rollers[k].x, p.y - rollers[k].y) - CAM.roller) < 1e-5); // prettier-ignore
    expect(rim.length, 'corners on the rim').toBeGreaterThan(40);
  });
  const lobes = madeOf(assembly, 'camshafts', 'lobe');
  const spins = movingGroups(assembly, 'camshafts').map((bank) => bank.children[0]);
  /** How far a lobe lets a roller come towards its camshaft in one direction. */
  const closest = (bank: number, along: number, z: number) => {
    let height = 0;
    for (let a = -0.5; a <= 0.5; a += 0.03) {
      const r = radiusAt(lobes[bank], along + a - spins[bank].rotation.z, z, 0.04);
      const across = r * Math.sin(a);
      if (Math.abs(across) < CAM.roller) height = Math.max(height, r * Math.cos(a) + Math.sqrt(CAM.roller ** 2 - across ** 2)); // prettier-ignore
    }
    return height;
  };
  let error = 0;
  let highest = 0;
  everyDegree(() => {
    for (const c of [0, 4, 8]) {
      const bank = c < 6 ? 0 : 1;
      arms.forEach((arm, k) => {
        const roller = rollers[k].clone().applyMatrix4(local(arm, c));
        const distance = Math.hypot(roller.x, roller.y - CAM.y);
        highest = Math.max(highest, distance);
        error = Math.max(error, Math.abs(distance - closest(bank, Math.atan2(roller.y - CAM.y, roller.x), roller.z)));
      });
    }
  }, 20);
  expect(highest).toBeGreaterThan(reach + 0.03);
  expect(error).toBeLessThan(0.002);
});

testGearPair(assembly, {
  small: { part: 'accessoryshaft', center: [0, 1.44], teeth: 77, root: 0.66 },
  large: { part: 'accessorygear', center: [0, 0], teeth: 77, root: 0.66 },
  z: -3.45,
  // Its teeth have corners at their two ends only
  width: 6 * 0.065,
  corners: 4,
});

/** How fast each turning piece of a part goes, compared with the crankshaft. */
function speeds(part: string): number[] {
  const inside = (group: Object3D): Object3D[] =>
    group.children.flatMap((child) => (child instanceof Mesh ? [] : [child, ...inside(child)]));
  const groups = movingGroups(assembly, part).flatMap((group) => [group, ...inside(group)]);
  const angles = () => groups.map(({ rotation: { x, y, z } }) => x + y + z);
  assembly.pose(0, 0);
  const before = angles();
  assembly.pose(1, 0);
  return angles()
    .map((angle, i) => Math.abs(((angle - before[i]) * 180) / Math.PI))
    .filter((speed) => speed > 0.001);
}

it.each([
  ['crank', 1],
  ['camshafts', 0.5],
  ['fans', 2],
  ['injectionpump', 1],
  ['oilpump', 1.327],
  ['generatordrive', 3.2],
  // The pinion of the starter has a quarter of the teeth of its gear
  ['starterdrive', 11.846 / 4],
])('%s turns at the published speed', (part, ratio) => {
  const closest = Math.min(...speeds(part).map((speed) => Math.abs(speed - ratio)));
  expect(closest).toBeLessThan(0.01);
});

it('the fans clear their rings by at least the gap of the manual', () => {
  assembly.pose(0, 0);
  for (const z of [1.5, -1.5]) {
    const radii = (part: string) =>
      cornersOf(assembly, part)
        .filter((corner) => Math.abs(corner.z - z) < 1.49)
        .map((corner) => Math.hypot(corner.x, corner.z - z));
    const gap = (Math.min(...radii('fanhousings')) - Math.max(...radii('fans'))) / INCH;
    expect(gap).toBeGreaterThan(0.062);
    expect(gap).toBeLessThan(0.25);
  }
});

it('nothing solid stands between the camera and a sensor or valve that is shown closely', () => {
  assembly.pose(0, 0);
  for (const { meshes } of assembly.parts)
    for (const mesh of meshes) {
      mesh.updateWorldMatrix(true, false);
      if (mesh instanceof InstancedMesh) mesh.computeBoundingSphere();
    }
  const blocked = (tank.wiring?.devices ?? []).flatMap(({ id }) => {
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
