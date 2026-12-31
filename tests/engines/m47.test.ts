/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, Mesh, Vector3 } from 'three';
import { expect, it } from 'vitest';
import m47 from '../../src/engines/m47';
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
  { chain: 'lowerchain', z: 2.17, pitch: 0.08, wheels: ['crankwheel', 'pumpwheel'] },
  { chain: 'upperchain', z: 2.29, pitch: 0.08, wheels: ['pumpwheel', 'camwheel'] },
  { chain: 'pumpchain', z: 2.06, pitch: 0.0635, wheels: ['crankwheel', 'pumpchain'] },
];
/** Middle and radius of the shaft that crosses the oil pan to the right front wheel. */
const AXLE = { y: -1.24, z: 0.25, r: 0.1 };

const assembly = build(m47);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [valves] = copies(assembly, 'valves');
const [fingers] = copies(assembly, 'fingers');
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
  const lobes = ['intakecam', 'exhaustcam'].flatMap((id) => madeOf(assembly, id, 'lobe'));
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
  assembly.pose(360, 0);
  const turn = (part: string) => movingGroups(assembly, part)[0].rotation.z;
  const ratios = ['pumpwheel', 'camwheel', 'intakecam', 'exhaustcam'].map((part) => turn(part) / turn('crankwheel'));
  [2 / 3, 1 / 2, 1 / 2, -1 / 2].forEach((ratio, i) => expect(ratios[i]).toBeCloseTo(ratio, 6));
  CHAINS.forEach(({ chain, z, pitch, wheels }) => {
    const [inner, outer] = copies(assembly, chain);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const joints = Array.from({ length: inner.count * 2 }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(i % 2 ? outer : inner, i >> 1)),
      );
      joints.forEach((joint, i) =>
        expect(Math.abs(joint.distanceTo(joints[(i + 1) % joints.length]) - pitch)).toBeLessThan(0.002),
      );
      const teeth = wheels.flatMap(movingPoints).filter((p) => Math.abs(p.z - z) < 0.02);
      const near = joints.map((joint) => Math.sqrt(teeth.reduce((best, { x, y }) => Math.min(best, (x - joint.x) ** 2 + (y - joint.y) ** 2), Infinity))); // prettier-ignore
      expect(Math.min(...near), `${chain} at ${phase}°`).toBeGreaterThan(0.3 * pitch - 0.002);
      expect(Math.min(...near), `${chain} at ${phase}°`).toBeLessThan(0.3 * pitch + 0.004);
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

it('the crankshaft and the rods clear everything below them', () => {
  // Between the walls of the crankcase: the plate stands on the bearing caps themselves
  const between = (p: Vector3) => BORES.some((z) => Math.abs(p.z - z) < 0.3);
  const foot = pointsOf(rods).filter((p) => p.y < 0.4);
  let reach = most(movingPoints('crank').filter(between), (p) => fromAxis(p));
  const corner = new Vector3();
  every(15, () => {
    const place = matrixAt(rods, 0);
    for (const p of foot) reach = Math.max(reach, fromAxis(corner.copy(p).applyMatrix4(place)));
  });
  for (const part of ['stiffener', 'splashplate', 'oilpump', 'pickup', 'pan'])
    expect(-most(cornersOf(assembly, part).filter(between), (p) => -fromAxis(p)), part).toBeGreaterThan(reach);
});

it('the front axle passes through the tunnel of the oil pan without touching anything', () => {
  const inside = ['pan', 'pickup', 'splashplate', 'stiffener', 'oilpump'].flatMap((part) => cornersOf(assembly, part));
  const gap = -most(inside.filter((p) => Math.abs(p.x) < 0.85), (p) => -Math.hypot(p.y - AXLE.y, p.z - AXLE.z)); // prettier-ignore
  expect(gap).toBeGreaterThan(AXLE.r + 0.05);
});

it('the belt of the air conditioning is as long as the one in the parts catalog, 895 mm', () => {
  const band = cornersOf(assembly, 'acbelt');
  // The way around a shape without dents is its mean width times pi
  const angles = Array.from({ length: 180 }, (_, i) => (i * Math.PI) / 180);
  const widths = angles.map((a) => {
    const along = band.map((p) => p.x * Math.cos(a) + p.y * Math.sin(a));
    return Math.max(...along) - Math.min(...along);
  });
  const around = (widths.reduce((sum, w) => sum + w, 0) / widths.length) * Math.PI;
  // The cords that set the length run inside, half of the 3.6 mm from the back
  expect(around - Math.PI * 0.036).toBeCloseTo(8.95, 1);
});

// The camshaft on the exhaust side has no chain
testGearPair(assembly, {
  small: { part: 'exhaustcam', group: 0, center: [-0.33, 3.59], teeth: 44, root: 0.31 },
  large: { part: 'intakecam', group: 0, center: [0.33, 3.59], teeth: 44, root: 0.31 },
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
