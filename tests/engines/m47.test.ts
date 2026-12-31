/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, Mesh, Vector3 } from 'three';
import { expect, it } from 'vitest';
import m47 from '../../src/engines/m47';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.9;
const ROD = 1.36;
const HEAD = 2.28;
const BORES = [1.365, 0.455, -0.455, -1.365];
const LIFT = 0.085;
/** Middle of a finger's roller from the ball it rocks on, and its radius. */
const ROLLER = { x: -0.2, y: 0.02, r: 0.09 };
/** z of both valves of a side from the middle of their cylinder. */
const APART = 0.17;
/** Plane and pitch of each chain, and the parts that hold its wheels. */
const CHAINS = [
  { name: 'lower', z: 2.17, pitch: 0.08 },
  { name: 'upper', z: 2.29, pitch: 0.08 },
  { name: 'oil pump', z: 2.06, pitch: 0.0635 },
];
/** Middle of the ring on the crankshaft is 0 | 0. The balance shafts hang below it. */
const DROP = Math.sqrt(1.05 ** 2 - 0.2 ** 2);
const SHAFTS: { first: Vec2; second: Vec2 } = { first: [0.2, -DROP], second: [-0.2, -DROP] };

const assembly = build(m47);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [valves, , fingers] = copies(assembly, 'valves');
/** The first eight valves are for the intake, two for each cylinder. */
const valveOf = (row: number, cylinder: number) => matrixAt(valves, row * 8 + cylinder * 2);
const pinHeight = (cylinder: number) => matrixAt(pistons, cylinder).elements[13];
const every = (step: number, check: (phase: number) => void) => {
  for (let phase = 0; phase < 720; phase += step) {
    assembly.pose(phase, 0);
    check(phase);
  }
};
/** Every vertex of a repeated piece, around its own origin. */
const pointsOf = ({ geometry }: Mesh) => {
  const position = geometry.getAttribute('position');
  return Array.from({ length: position.count }, (_, i) => new Vector3().fromBufferAttribute(position, i));
};
const most = (points: readonly Vector3[], measure: (p: Vector3) => number) =>
  points.reduce((best, p) => Math.max(best, measure(p)), -Infinity);

it('the displacement and the firing gaps are those of the real engine', () => {
  expect((Math.PI / 4) * 8.4 ** 2 * 9 * 4).toBeCloseTo(1995, 0);
  const opens = BORES.map((): [number, number] => [0, Infinity]);
  every(1, (phase) =>
    opens.forEach((best, c) => {
      const y = valveOf(1, c).elements[13];
      if (y < best[1] - 1e-6) opens[c] = [phase, y];
    }),
  );
  // The exhaust valves are open widest at the same angle after each cylinder has fired
  const first = opens[0][0];
  const order = opens.map(([phase], c) => ({ c: c + 1, after: (phase - first + 720) % 720 }));
  order.sort((a, b) => a.after - b.after);
  expect(order.map(({ c }) => c)).toEqual([1, 3, 4, 2]);
  expect(order.map(({ after }) => after)).toEqual([0, 180, 360, 540]);
});

it('the piston crowns clear the head, and the valves clear the pistons', () => {
  const crown = most(pointsOf(pistons), (p) => p.y);
  const faces = pointsOf(valves).filter(({ y }) => y < 0.03);
  const corner = new Vector3();
  const least = { head: Infinity, valve: Infinity };
  every(4, () =>
    BORES.forEach((_, c) => {
      const top = pinHeight(c) + crown;
      least.head = Math.min(least.head, HEAD - top);
      [0, 1].forEach((row) => {
        const place = valveOf(row, c);
        for (const point of faces) least.valve = Math.min(least.valve, corner.copy(point).applyMatrix4(place).y - top); // prettier-ignore
      });
    }),
  );
  expect(least.head).toBeGreaterThan(0.005);
  expect(least.valve).toBeGreaterThan(0.005);
});

it('the skirts clear the counterweights', () => {
  const skirt = -most(pointsOf(pistons), (p) => -p.y);
  let gap = Infinity;
  // Cylinder 1 stands for all: the crankshaft repeats itself
  every(10, () => {
    const under = cornersOf(assembly, 'crank').filter((p) => Math.abs(p.z - BORES[0]) < 0.4 && Math.abs(p.x) < 0.41);
    gap = Math.min(gap, pinHeight(0) + skirt - most(under, (p) => p.y));
  });
  expect(gap).toBeGreaterThan(0.02);
});

it('the rods stay joined to crankpins and piston pins', () => {
  const [small, big] = [new Vector3(), new Vector3()];
  every(3, () =>
    BORES.forEach((z, c) => {
      small.set(0, ROD, 0).applyMatrix4(matrixAt(rods, c));
      big.setFromMatrixPosition(matrixAt(rods, c));
      expect(small.distanceTo(new Vector3(0, pinHeight(c), z))).toBeLessThan(1e-5);
      expect(fromAxis(big)).toBeCloseTo(STROKE / 2, 5);
    }),
  );
});

it('the pistons reach the top in pairs, half a turn apart', () => {
  const heights = BORES.map((): number[] => []);
  every(1, () => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([[0, 360], [180, 540], [180, 540], [0, 360]]); // prettier-ignore
});

/** Outline of a cam in the plane z, going around once. */
const outlineAt = (lobe: Mesh, z: number) =>
  pointsOf(lobe)
    .filter((p) => Math.abs(p.z - z) < 0.05 && Math.hypot(p.x, p.y) > 0.1)
    .toSorted((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));

it('every lobe touches the roller of its finger, and opens the valve by 8.5 mm', () => {
  const lobes = madeOf(assembly, 'cams', 'lobe');
  const outline = lobes.map((lobe) => BORES.map((z) => outlineAt(lobe, z + APART)));
  const roller = new Vector3();
  /** Distance from the roller's middle to the outline, along its edges. */
  const gap = (row: number, c: number) => {
    const at = lobes[row].worldToLocal(roller.set(ROLLER.x, ROLLER.y, 0).applyMatrix4(matrixAt(fingers, row * 8 + c * 2 + 1))); // prettier-ignore
    const ring = outline[row][c];
    return ring.reduce((best, a, i) => {
      const b = ring[(i + 1) % ring.length];
      const [dx, dy] = [b.x - a.x, b.y - a.y];
      const t = Math.min(1, Math.max(0, ((at.x - a.x) * dx + (at.y - a.y) * dy) / (dx * dx + dy * dy || 1)));
      return Math.min(best, Math.hypot(a.x + dx * t - at.x, a.y + dy * t - at.y));
    }, Infinity);
  };
  let error = 0;
  const heights: number[][] = [[], []];
  every(10, () => {
    assembly.root.updateMatrixWorld(true);
    [0, 1].forEach((row) => {
      heights[row].push(new Vector3().setFromMatrixPosition(valveOf(row, 0)).y);
      BORES.forEach((_, c) => (error = Math.max(error, Math.abs(gap(row, c) - ROLLER.r))));
    });
  });
  expect(error).toBeLessThan(0.004);
  for (const list of heights) expect(Math.max(...list) - Math.min(...list)).toBeCloseTo(LIFT, 3);
});

it('the rollers of all three chains sit in the gaps of their wheels, and the camshafts turn at half speed against each other', () => {
  const [crank, pump, wheel] = movingGroups(assembly, 'chain');
  const cams = movingGroups(assembly, 'cams');
  assembly.pose(360, 0);
  const ratios = [pump, wheel, ...cams].map(({ rotation }) => rotation.z / crank.rotation.z);
  [2 / 3, 1 / 2, 1 / 2, -1 / 2].forEach((ratio, i) => expect(ratios[i]).toBeCloseTo(ratio, 6));
  const links = copies(assembly, 'chain');
  CHAINS.forEach(({ name, z, pitch }, k) => {
    const [inner, outer] = links.slice(k * 2);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const joints = Array.from({ length: inner.count * 2 }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(i % 2 ? outer : inner, i >> 1)),
      );
      joints.forEach((joint, i) =>
        expect(Math.abs(joint.distanceTo(joints[(i + 1) % joints.length]) - pitch)).toBeLessThan(0.002),
      );
      const teeth = movingPoints('chain').filter((p) => Math.abs(p.z - z) < 0.02);
      const near = joints.map((joint) => Math.sqrt(teeth.reduce((best, { x, y }) => Math.min(best, (x - joint.x) ** 2 + (y - joint.y) ** 2), Infinity))); // prettier-ignore
      expect(Math.min(...near), `${name} at ${phase}°`).toBeGreaterThan(0.3 * pitch - 0.002);
      expect(Math.min(...near), `${name} at ${phase}°`).toBeLessThan(0.3 * pitch + 0.004);
    }
  });
});

/** Every corner of the turning pieces of a part, as it is posed now. */
function movingPoints(part: string): Vector3[] {
  return movingGroups(assembly, part).flatMap((group) =>
    group.children
      .filter((child) => child instanceof Mesh)
      .flatMap((mesh) => {
        mesh.updateWorldMatrix(true, false);
        return pointsOf(mesh).map((p) => p.applyMatrix4(mesh.matrixWorld));
      }),
  );
}

it('the balance shafts turn twice as fast as the crankshaft, against each other, with their weights down at the top', () => {
  assembly.pose(90, 0);
  const turns = movingGroups(assembly, 'balancers').map(({ rotation }) => Math.round(rotation.z / (-Math.PI / 2)));
  expect(turns).toEqual([-2, 2]);
  for (const [phase, sign] of [
    [0, -1],
    [90, 1],
    [180, -1],
  ]) {
    assembly.pose(phase, 0);
    const points = movingPoints('balancers').filter((p) => p.z > -0.8 && p.z < -0.7);
    for (const [x, y] of Object.values(SHAFTS)) {
      const own = points.filter((p) => fromAxis(p, [x, y]) < 0.2);
      expect(Math.sign(own.reduce((sum, p) => sum + p.y - y, 0))).toBe(sign);
      expect(most(own, (p) => fromAxis(p, [x, y]))).toBeLessThan(0.18);
    }
  }
});

it('the balance shafts and their housing clear the crankshaft and the rods', () => {
  // Beside a rod: the feet of the housing stand further along, on the bearing caps
  const near = (part: string) => cornersOf(assembly, part).filter((p) => Math.abs(p.z - BORES[1]) < 0.3);
  const top = most(near('balancers'), (p) => p.y);
  const rod = pointsOf(rods);
  const corner = new Vector3();
  let lowest = Infinity;
  every(10, () => {
    lowest = Math.min(lowest, -most(near('crank'), (p) => -p.y));
    for (const p of rod) lowest = Math.min(lowest, corner.copy(p).applyMatrix4(matrixAt(rods, 1)).y);
  });
  expect(lowest - top).toBeGreaterThan(0.02);
});

// A ring on the crankshaft turns the first shaft, and a pair of equal gears turns the second one against it
testGearPair(assembly, {
  small: { part: 'balancers', group: 0, center: SHAFTS.first, teeth: 48, root: 0.325 },
  large: { part: 'crank', group: 0, center: [0, 0], teeth: 96, root: 0.675 },
  z: 1.14,
  width: 0.11,
});
testGearPair(assembly, {
  small: { part: 'balancers', group: 1, center: SHAFTS.second, teeth: 32, root: 0.182 },
  large: { part: 'balancers', group: 0, center: SHAFTS.first, teeth: 32, root: 0.182 },
  z: 0.99,
  width: 0.08,
});
// The camshaft on the exhaust side has no chain
testGearPair(assembly, {
  small: { part: 'cams', group: 1, center: [-0.33, 3.59], teeth: 44, root: 0.31 },
  large: { part: 'cams', group: 0, center: [0.33, 3.59], teeth: 44, root: 0.31 },
  z: 2.05,
  width: 0.1,
});

it('shows gas in the pipes of the cylinder that breathes, only in X-ray and only while it runs', () => {
  const effect = m47.motion.createEffect?.(assembly);
  const block = assembly.part('block');
  let puffs: InstancedMesh | undefined;
  effect?.object.traverse((child) => {
    if (child instanceof InstancedMesh) puffs = child;
  });
  if (!effect || !block || !puffs) throw new Error('The flow is missing');
  /** How much gas there is close to the head beside each cylinder, on one side of the engine. */
  const gas = (side: number) => {
    const sum = BORES.map(() => 0);
    for (let i = 0; i < (puffs?.count ?? 0); i++) {
      const { elements } = matrixAt(puffs as InstancedMesh, i);
      if (elements[12] * side > 0.3 && elements[12] * side < 1.1)
        sum[Math.floor((i / (puffs?.count ?? 1)) * 4)] += elements[0];
    }
    return sum;
  };
  effect.update({ phase: 250, explode: 0, running: true });
  expect(puffs.visible).toBe(false);
  block.setGhost(1);
  effect.update({ phase: 600, explode: 0, running: true });
  expect(puffs.visible).toBe(true);
  // 600° after cylinder 1 has fired, cylinder 3 draws in and cylinder 4 pushes out
  const [inward, outward] = [gas(1), gas(-1)];
  expect(inward.indexOf(Math.max(...inward))).toBe(2);
  expect(outward.indexOf(Math.max(...outward))).toBe(3);
  effect.update({ phase: 600, explode: 0, running: false });
  expect(puffs.visible).toBe(false);
  block.setGhost(0);
  effect.dispose();
});
