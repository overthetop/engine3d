/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, type Mesh, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import diesel from '../../src/engines/diesel';
import { toward } from '../../src/scene/camera-rig';
import { spotOf } from '../../src/scene/devices';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.955;
const ROD = 1.44;
const HEAD = 2.385;
const BORES = [1.32, 0.44, -0.44, -1.32];
const LIFT = 0.085;
/** Middle of a finger's roller from the ball it rocks on, and its radius. */
const ROLLER = { x: -0.2, y: 0.02, r: 0.09 };
/** z of the valves of a cylinder from its middle: intake toward the belts, exhaust toward the flywheel. */
const APART = [0.165, -0.165];
/** Each camshaft opens an intake and an exhaust valve. The valves of a cylinder come in the same order. */
const CAMSHAFTS = ['camshaft2', 'camshaft1'];
/** Shafts of the gears that join the camshafts, and of the balancers. */
const CAMS: Vec2[] = [[-0.33, 3.695], [0.33, 3.695]]; // prettier-ignore
const polar = ([x, y]: Vec2, distance: number, deg: number): Vec2 => [
  x + distance * Math.cos((deg * Math.PI) / 180),
  y + distance * Math.sin((deg * Math.PI) / 180),
];
const IDLER = polar([0, 0], 0.66 + 0.2017, 168);
const SHAFTS = { balancer1: polar(IDLER, 0.2017 + 0.33, 92), balancer2: polar([0, 0], 0.99, 34) };

const assembly = build(diesel);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [fingers] = copies(assembly, 'fingers');
const valves = ['intakevalves', 'exhaustvalves'].map((part) => copies(assembly, part)[0]);
const pinHeight = (cylinder: number) => matrixAt(pistons, cylinder).elements[13];
const valveHeight = (kind: number, cylinder: number) => matrixAt(valves[kind], cylinder * 2).elements[13];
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
/** Every corner of the turning pieces of a part, as it is posed now. */
const movingPoints = (part: string) => movingGroups(assembly, part).flatMap((_, i) => cornersOf(assembly, part, i));

it('the displacement and the firing order are those Volkswagen has published', () => {
  expect((Math.PI / 4) * 8.1 ** 2 * 9.55 * 4).toBeCloseTo(1968, 0);
  const opens = BORES.map((): Vec2 => [0, Infinity]);
  every(1, (phase) =>
    opens.forEach((best, c) => {
      const y = valveHeight(1, c);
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
  const least = { head: Infinity, valve: Infinity };
  every(2, () =>
    BORES.forEach((_, c) => {
      const top = pinHeight(c) + crown;
      least.head = Math.min(least.head, HEAD - top);
      // The valves stand upright, and their flat faces are their lowest points
      for (const kind of [0, 1]) least.valve = Math.min(least.valve, valveHeight(kind, c) - top);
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
    const under = cornersOf(assembly, 'crank').filter((p) => Math.abs(p.z - BORES[0]) < 0.4 && Math.abs(p.x) < 0.4);
    gap = Math.min(gap, pinHeight(0) + skirt - most(under, (p) => p.y));
  });
  expect(gap).toBeGreaterThan(0.02);
});

it('the rods stay joined to crankpins and piston pins, and their shells and pins follow', () => {
  const [small, big] = [new Vector3(), new Vector3()];
  const [pins] = copies(assembly, 'pins');
  const [shells] = copies(assembly, 'rodbearings');
  every(3, () =>
    BORES.forEach((z, c) => {
      small.set(0, ROD, 0).applyMatrix4(matrixAt(rods, c));
      big.setFromMatrixPosition(matrixAt(rods, c));
      expect(small.distanceTo(new Vector3(0, pinHeight(c), z))).toBeLessThan(1e-5);
      expect(fromAxis(big)).toBeCloseTo(STROKE / 2, 5);
      expect(small.setFromMatrixPosition(matrixAt(pins, c)).y).toBeCloseTo(pinHeight(c), 6);
      expect(small.setFromMatrixPosition(matrixAt(shells, c)).distanceTo(big)).toBeLessThan(1e-6);
    }),
  );
});

it('the pistons reach the top in pairs, half a turn apart', () => {
  const heights = BORES.map((): number[] => []);
  every(1, () => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([[0, 360], [180, 540], [180, 540], [0, 360]]); // prettier-ignore
});

it('every lobe touches the roller of its finger, and each camshaft opens valves of both kinds by 8.5 mm', () => {
  const lobes = CAMSHAFTS.map((part) => madeOf(assembly, part, 'lobe')[0]);
  const points = lobes.map(pointsOf);
  /** Outline of each lobe in the frame of its shaft, going around once. */
  const outlines = points.map((own) =>
    APART.map((apart) =>
      BORES.map((z) =>
        own
          .filter((p) => Math.abs(p.z - z - apart) < 0.06 && Math.hypot(p.x, p.y) > 0.1)
          .toSorted((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x)),
      ),
    ),
  );
  const roller = new Vector3();
  const gap = (shaft: number, kind: number, c: number) => {
    const place = matrixAt(fingers, kind * 8 + c * 2 + shaft);
    const at = lobes[shaft].worldToLocal(roller.set(ROLLER.x, ROLLER.y, 0).applyMatrix4(place));
    const ring = outlines[shaft][kind][c];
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
    for (const kind of [0, 1]) {
      heights[kind].push(valveHeight(kind, 0));
      for (const shaft of [0, 1])
        BORES.forEach((_, c) => (error = Math.max(error, Math.abs(gap(shaft, kind, c) - ROLLER.r))));
    }
  });
  expect(error).toBeLessThan(0.004);
  for (const list of heights) expect(Math.max(...list) - Math.min(...list)).toBeCloseTo(LIFT, 3);
});

it('the teeth of both belts sit in the gaps of their wheels, and the camshafts turn at half speed against each other', () => {
  assembly.pose(360, 0);
  const spin = (part: string) => movingGroups(assembly, part)[0].rotation.z / (-Math.PI * 2);
  const ratios = { crankwheel: 1, pumpwheel: 1, camwheel: 0.5, camshaft1: 0.5, camshaft2: -0.5 };
  for (const [part, ratio] of Object.entries(ratios)) expect(spin(part), part).toBeCloseTo(ratio, 6);
  const drives = [
    { belt: 'timingbelt', wheels: [['crankwheel', 0, 24], ['camwheel', 0, 48], ['pumpwheel', 0, 24]] },
    { belt: 'oilbelt', wheels: [['oilbelt', 0, 30], ['oilbelt', 1, 36]] },
  ] as const; // prettier-ignore
  for (const { belt, wheels } of drives) {
    const [cogs] = copies(assembly, belt);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const middles = Array.from({ length: cogs.count }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(cogs, i)),
      );
      const pitch = middles[0].distanceTo(middles[1]);
      for (const [part, group, teeth] of wheels) {
        const { position } = movingGroups(assembly, part)[group];
        const center: Vec2 = [position.x, position.y];
        const r = (teeth * pitch) / (2 * Math.PI);
        const engaged = middles.filter((p) => Math.abs(fromAxis(p, center) - r) < 0.002);
        expect(engaged.length, `${part} at ${phase}°`).toBeGreaterThan(5);
        // The edges of the wheel's teeth lie at both sides of each tooth of the belt, and never under it
        const edges = cornersOf(assembly, part, group).filter(
          (p) => Math.abs(p.z - middles[0].z) < 0.15 && Math.abs(fromAxis(p, center) - r) < 0.075 * pitch,
        );
        const near = engaged.map((p) => edges.reduce((best, e) => Math.min(best, Math.hypot(e.x - p.x, e.y - p.y)), 1));
        expect(Math.min(...near), `${part} at ${phase}°`).toBeGreaterThan(0.28 * pitch);
        expect(Math.max(...near), `${part} at ${phase}°`).toBeLessThan(0.4 * pitch);
      }
    }
  }
});

it('the balancer shafts turn twice as fast as the crankshaft, against each other, with their weights down at the dead centers', () => {
  assembly.pose(90, 0);
  const turns = ['balancer1', 'balancer2'].map((part) => movingGroups(assembly, part).at(-1)?.rotation.z ?? 0);
  expect(turns.map((turn) => Math.round(turn / (-Math.PI / 2)))).toEqual([2, -2]);
  const ways: Vec2[] = [[0, -1], [90, 1], [180, -1]]; // prettier-ignore
  for (const [phase, sign] of ways) {
    assembly.pose(phase, 0);
    for (const [part, at] of Object.entries(SHAFTS)) {
      const own = movingPoints(part).filter((p) => p.z > -1.5 && fromAxis(p, at) < 0.3);
      expect(Math.sign(own.reduce((sum, p) => sum + p.y - at[1], 0)), `${part} at ${phase}°`).toBe(sign);
    }
  }
});

it('the oil jets clear the turning crankshaft, the rods and the pistons at the bottom', () => {
  const jets = cornersOf(assembly, 'jets').filter(({ z }) => Math.abs(z - BORES[0]) < 0.44);
  const webs = Math.max(...[0, 90, 180, 270].map((phase) => {
    assembly.pose(phase, 0);
    return most(movingPoints('crank').filter((p) => Math.abs(p.z - BORES[0]) < 0.44), (p) => fromAxis(p));
  })); // prettier-ignore
  expect(-most(jets, (p) => -fromAxis(p))).toBeGreaterThan(webs + 0.01);
  const corner = new Vector3();
  const [low, high] = [-most(jets, (p) => -p.x) - 0.05, most(jets, (p) => p.x) + 0.05];
  let gap = Infinity;
  every(20, () => {
    for (const mesh of [pistons, rods]) {
      const place = matrixAt(mesh, 0);
      for (const point of pointsOf(mesh)) {
        corner.copy(point).applyMatrix4(place);
        if (corner.x < low || corner.x > high || corner.y > 0.95) continue;
        for (const jet of jets) gap = Math.min(gap, corner.distanceToSquared(jet));
      }
    }
  });
  expect(Math.sqrt(gap)).toBeGreaterThan(0.012);
});

it('the crankshaft and the rods clear everything below them', () => {
  const [webs, feet] = [0.3, 0.15].map((half) => (p: Vector3) => BORES.some((z) => Math.abs(p.z - z) < half));
  const foot = pointsOf(rods).filter((p) => p.y < 0.4);
  const reach = { crank: most(movingPoints('crank').filter(webs), (p) => fromAxis(p)), rods: 0 };
  const corner = new Vector3();
  every(15, () => {
    const place = matrixAt(rods, 0);
    for (const p of foot) reach.rods = Math.max(reach.rods, fromAxis(corner.copy(p).applyMatrix4(place)));
  });
  for (const part of ['baffle', 'oilpump', 'pan']) {
    const corners = cornersOf(assembly, part);
    const nearest = (near: (p: Vector3) => boolean) => -most(corners.filter(near), (p) => -fromAxis(p));
    expect(nearest(webs), part).toBeGreaterThan(reach.crank);
    expect(nearest(feet), part).toBeGreaterThan(reach.rods);
  }
});

// The belt turns only one camshaft. A gear at its other end turns the second one
testGearPair(assembly, {
  small: { part: 'camshaft1', group: 0, center: CAMS[0], teeth: 44, root: 0.31 },
  large: { part: 'camshaft2', group: 0, center: CAMS[1], teeth: 44, root: 0.31 },
  z: -2,
  width: 0.1,
});
// The crankshaft turns one balancer shaft directly, and the other one through an idler
testGearPair(assembly, {
  small: { part: 'balancer2', group: 0, center: SHAFTS.balancer2, teeth: 36, root: 0.306 },
  large: { part: 'crank', group: 0, center: [0, 0], teeth: 72, root: 0.635 },
  z: -1.68,
  width: 0.075,
});
testGearPair(assembly, {
  small: { part: 'balancer1', group: 0, center: IDLER, teeth: 22, root: 0.178 },
  large: { part: 'balancer1', group: 1, center: SHAFTS.balancer1, teeth: 36, root: 0.306 },
  z: -1.68,
  width: 0.075,
});

it('shows gas in the pipes of the cylinder that breathes, only in X-ray and only while it runs', () => {
  const effect = diesel.motion.createEffect?.(assembly);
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

it('nothing solid stands between the camera and a sensor or valve that is shown closely', () => {
  assembly.pose(0, 0);
  for (const { meshes } of assembly.parts) for (const mesh of meshes) mesh.updateWorldMatrix(true, false);
  const blocked = (diesel.wiring?.devices ?? []).flatMap(({ id }) => {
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
