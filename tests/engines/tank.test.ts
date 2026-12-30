/* Sampled over the 720° cycle, in each cylinder's own frame. Lengths in units of 200 mm, stated here on purpose. */
import { Box3, type Group, Matrix4, Mesh, type Object3D, Vector3 } from 'three';
import { expect, it } from 'vitest';
import tank from '../../src/engines/tank';
import { build, copies, matrixAt, movingGroups, peaks, radiusAt } from './measure';

const ROD = 1.62;
const HEAD = 2.5;
const PIN_TO_CROWN = 0.42;
const CAM_BASE = 0.105;
const THROWS = [2.5, 1.5, 0.5, -0.5, -1.5, -2.5];
/** Half the distance between the two valves of a pair, and between the rods on one crankpin. */
const [PAIR, STAGGER] = [0.15, 0.1];

const assembly = build(tank);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [intake, exhaust] = copies(assembly, 'valves');
const cylinders = Array.from({ length: 12 }, (_, c) => c);
/** From the engine to the frame of a bank that leans 45° to one side. The first six cylinders are the right bank. */
const intoBore = [45, -45].map((tilt) => new Matrix4().makeRotationZ((tilt * Math.PI) / 180));
const local = (matrix: Matrix4, c: number) => matrix.premultiply(intoBore[c < 6 ? 0 : 1]).elements;
const pinHeight = (c: number) => local(matrixAt(pistons, c), c)[13];
const valveHeight = (valves: typeof intake, c: number) => local(matrixAt(valves, c * 2), c)[13];
const everyDegree = (check: (phase: number) => void) => {
  for (let phase = 0; phase < 720; phase++) {
    assembly.pose(phase, 0);
    check(phase);
  }
};
const part = (id: string) => {
  const found = assembly.part(id);
  if (!found) throw new Error(`no part ${id}`);
  return found;
};
/** Every vertex of a part's own mesh, before the crank turns it. */
const verticesOf = (mesh: Mesh) => {
  const position = mesh.geometry.getAttribute('position');
  return Array.from({ length: position.count }, (_, i) => new Vector3().fromBufferAttribute(position, i));
};
const meshesIn = (group: Object3D) => group.children.filter((child) => child instanceof Mesh);
const groupsIn = (group: Object3D) => group.children.filter((child) => !(child instanceof Mesh));

it('has 44.9 liters', () => {
  const bore = 0.4125 * 2 * 2; // dm
  const heights: number[] = [];
  everyDegree(() => heights.push(pinHeight(0)));
  const stroke = (Math.max(...heights) - Math.min(...heights)) * 2;
  expect((Math.PI / 4) * bore ** 2 * stroke * 12).toBeCloseTo(44.9, 1);
});

it('pistons clear head, valves and crankshaft', () => {
  const least = { head: Infinity, valves: Infinity, crank: Infinity };
  const skirt = Math.min(...verticesOf(pistons).map((p) => p.y));
  const crank = Math.max(
    ...part('crank')
      .meshes.flatMap(verticesOf)
      .map((p) => Math.hypot(p.x, p.y)),
  );
  expect(crank).toBeGreaterThan(0.7); // the crank webs were found
  everyDegree(() => {
    for (const c of cylinders) {
      const pin = pinHeight(c);
      least.head = Math.min(least.head, HEAD - pin - PIN_TO_CROWN);
      least.crank = Math.min(least.crank, pin + skirt - crank);
      for (const valves of [intake, exhaust]) {
        least.valves = Math.min(least.valves, valveHeight(valves, c) - pin - PIN_TO_CROWN);
      }
    }
  });
  for (const [what, gap] of Object.entries(least)) expect(gap, what).toBeGreaterThan(0);
});

it('two rods share each real crankpin, and stay joined to their pistons', () => {
  const [spin] = movingGroups(assembly, 'crank').slice(2);
  const vertices = meshesIn(spin).flatMap(verticesOf);
  const pins = THROWS.map((z) => {
    const between = vertices.filter((p) => Math.abs(p.z - z) < 0.2); // the crankpin, but not the webs beside it
    return new Box3().setFromPoints(between).getCenter(new Vector3());
  });
  let error = 0;
  for (let phase = 0; phase < 720; phase += 5) {
    assembly.pose(phase, 0);
    for (const c of cylinders) {
      const rod = matrixAt(rods, c);
      const foot = new Vector3().setFromMatrixPosition(rod);
      const crankpin = pins[c % 6].clone().applyQuaternion(spin.quaternion);
      error = Math.max(error, Math.hypot(foot.x - crankpin.x, foot.y - crankpin.y));
      const pin = new Vector3().setFromMatrixPosition(matrixAt(pistons, c));
      error = Math.max(error, new Vector3(0, ROD, 0).applyMatrix4(rod).distanceTo(pin));
    }
  }
  expect(error).toBeLessThan(0.002);
});

it('fires in turns of 30° and 90°', () => {
  const heights = cylinders.map((): number[] => []);
  everyDegree(() => heights.forEach((list, c) => list.push(pinHeight(c))));
  const tops = heights.map(peaks);
  // Of the two tops in a cycle, a cylinder fires at the one with all its valves shut
  const fires = tops.map((list, c) =>
    list.find((phase) => {
      assembly.pose(phase, 0);
      return Math.min(valveHeight(intake, c), valveHeight(exhaust, c)) > HEAD + 0.0059;
    }),
  );
  const order = [...fires].map(Number).toSorted((a, b) => a - b);
  expect(order.map((phase, i) => (order[(i + 1) % 12] - phase + 720) % 720)).toEqual(
    cylinders.map((i) => (i % 2 ? 90 : 30)),
  );
});

it('the cam lobes match the valve lift', () => {
  let error = 0;
  part('cams').banks.forEach((bank: Group, side: number) => {
    const spins = groupsIn(bank);
    const lobes = spins.map((spin) => meshesIn(spin).find((mesh) => mesh.name === 'lobe') ?? new Mesh());
    for (let phase = 0; phase < 720; phase += 15) {
      assembly.pose(phase, 0);
      THROWS.forEach((z, i) => {
        const c = side * 6 + i;
        [intake, exhaust].forEach((valves, k) => {
          const down = -Math.PI / 2 - spins[k].rotation.z;
          const at = z + (side ? -STAGGER : STAGGER) - PAIR;
          const radius = radiusAt(lobes[k], down, at, 0.045);
          error = Math.max(error, Math.abs(radius - CAM_BASE - (HEAD + 0.006 - valveHeight(valves, c))));
        });
      });
    }
  });
  expect(error).toBeLessThan(0.002);
});

/** Outline of the gear in a group at height z, as [angle, radius] round the shaft. */
function toothOutline(group: Object3D, z: number): [number, number][] {
  const gear = meshesIn(group)
    .flatMap(verticesOf)
    .filter((p) => Math.abs(p.z - z) < 0.08);
  const tip = Math.max(...gear.map((p) => Math.hypot(p.x, p.y)));
  const teeth = gear.filter((p) => Math.hypot(p.x, p.y) > tip - 0.05);
  const face = Math.max(...teeth.map((p) => p.z));
  return teeth
    .filter((p) => Math.abs(p.z - z) < face - z - 0.001) // without the chamfer
    .map((p): [number, number] => [Math.atan2(p.y, p.x), Math.hypot(p.x, p.y)])
    .toSorted(([a], [b]) => a - b);
}

it('the timing gears mesh, and the camshafts turn at half speed', () => {
  const [crank] = movingGroups(assembly, 'crank').slice(2);
  const spins = movingGroups(assembly, 'gears').slice(2); // after the two banks
  const pairs = [0, 1].flatMap((bank) => {
    const [large, lower, upper] = spins.slice(bank * 3, bank * 3 + 3);
    const meshing: [Object3D, Object3D, number][] = [
      [crank, large, 3.42],
      [large, lower, 3.6],
      [lower, upper, 3.6],
      ...groupsIn(part('cams').banks[bank]).map((cam): [Object3D, Object3D, number] => [upper, cam, 3.6]),
    ];
    return meshing.map(([a, b, z]) => ({ gears: [a, b], teeth: [toothOutline(a, z), toothOutline(b, z)] }));
  });
  const gap = ({ gears, teeth }: (typeof pairs)[number]) => {
    const places = gears.map((gear) => gear.getWorldPosition(new Vector3()).setZ(0));
    const reach = gears.map((gear, i) => {
      const toOther = gear.worldToLocal(places[1 - i].clone().setZ(gear.getWorldPosition(new Vector3()).z));
      const angle = Math.atan2(toOther.y, toOther.x);
      const next = teeth[i].findIndex(([a]) => a >= angle);
      const [after, before] = [teeth[i][Math.max(next, 0)], teeth[i].at(next - 1) ?? teeth[i][0]];
      const t = after[0] > before[0] ? (angle - before[0]) / (after[0] - before[0]) : 0;
      return before[1] + (after[1] - before[1]) * t;
    });
    return places[0].distanceTo(places[1]) - reach[0] - reach[1];
  };
  const gaps: number[] = [];
  for (let phase = 0; phase < 40; phase += 0.5) {
    assembly.pose(phase, 0);
    for (const each of assembly.parts) each.group.updateMatrixWorld(true);
    gaps.push(...pairs.map(gap));
  }
  expect(Math.min(...gaps), 'teeth inside each other').toBeGreaterThan(-0.004);
  expect(Math.max(...gaps), 'teeth that miss each other').toBeLessThan(0.03);
  const [cam] = groupsIn(part('cams').banks[0]);
  const angles = [0, 180].map((phase) => {
    assembly.pose(phase, 0);
    return cam.rotation.z;
  });
  expect(Math.abs(angles[1] - angles[0])).toBeCloseTo(Math.PI / 2);
});

it('the tachometer generator sits on the axis of a camshaft of the right bank', () => {
  const [x, y] = tank.wiring?.devices.find(({ id }) => id === 'tacho')?.spots[0].at ?? [0, 0];
  const gaps = groupsIn(part('cams').banks[0]).map((cam) => {
    const axis = cam.getWorldPosition(new Vector3());
    return Math.hypot(axis.x - x, axis.y - y);
  });
  expect(Math.min(...gaps)).toBeLessThan(0.01);
});
