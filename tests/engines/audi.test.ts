/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, Mesh, type Object3D, Vector3 } from 'three';
import { expect, it } from 'vitest';
import audi from '../../src/engines/audi';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.928;
const ROD = 1.44;
const HEAD = 2.21;
const BORES = [1.32, 0.44, -0.44, -1.32];
const LIFT = 0.1;
/** Middle of a finger's roller from the ball it rocks on, and its radius. */
const ROLLER = { x: 0.2, y: 0.02, r: 0.09 };
/** z of a cylinder's two valves from its middle: intake, exhaust. */
const APART = [0.177, 0.15];
/** The low exhaust lobe lies this far beside the high one. */
const SHIFT = 0.058;
/** Plane and pitch of each chain, and the parts that hold its wheels. */
const CHAINS = [
  { name: 'timing', part: 'timingchain', z: 2.16, pitch: 0.08 },
  { name: 'balance', part: 'balancechain', z: 2.05, pitch: 0.0635 },
  { name: 'pump', part: 'pumpchain', z: 2.27, pitch: 0.0635 },
];
const SHAFTS: { exhaust: Vec2; intake: Vec2 } = { exhaust: [-0.84, 1.06], intake: [0.84, 0.74] };
const IDLER: Vec2 = [0.9095, 0.3461];

const assembly = build(audi);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [[intake], [exhaust], [fingers]] = ['intakevalves', 'exhaustvalves', 'fingers'].map((part) =>
  copies(assembly, part),
);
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
  expect((Math.PI / 4) * 8.25 ** 2 * 9.28 * 4).toBeCloseTo(1984, 0);
  const opens = BORES.map((): [number, number] => [0, Infinity]);
  every(1, (phase) =>
    opens.forEach((best, c) => {
      const y = matrixAt(exhaust, c * 2).elements[13];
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
  const faces = [intake, exhaust].map((mesh) => pointsOf(mesh).filter(({ y }) => y < 0.03));
  const corner = new Vector3();
  const least = { head: Infinity, valve: Infinity };
  every(4, () =>
    BORES.forEach((_, c) => {
      const top = pinHeight(c) + crown;
      least.head = Math.min(least.head, HEAD - top);
      [intake, exhaust].forEach((valves, row) => {
        const place = matrixAt(valves, c * 2);
        for (const point of faces[row]) least.valve = Math.min(least.valve, corner.copy(point).applyMatrix4(place).y - top); // prettier-ignore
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

it('pins, rings and rod shells follow their piston and their crankpin', () => {
  const [pins] = copies(assembly, 'pins');
  const [, oilRings] = copies(assembly, 'rings');
  const [shells] = copies(assembly, 'rodbearings');
  const [at, pin] = [new Vector3(), new Vector3()];
  const ringHeight = matrixAt(oilRings, 0).elements[13] - pinHeight(0);
  every(15, () =>
    BORES.forEach((_, c) => {
      expect(at.setFromMatrixPosition(matrixAt(pins, c)).distanceTo(pin.setFromMatrixPosition(matrixAt(pistons, c)))).toBeLessThan(1e-6); // prettier-ignore
      expect(at.setFromMatrixPosition(matrixAt(shells, c)).distanceTo(pin.setFromMatrixPosition(matrixAt(rods, c)))).toBeLessThan(1e-6); // prettier-ignore
      expect(matrixAt(oilRings, c).elements[13] - pinHeight(c)).toBeCloseTo(ringHeight, 6);
    }),
  );
});

it('the cooling jets clear the turning crankshaft and the pistons at the bottom', () => {
  const jets = cornersOf(assembly, 'jets');
  const reach = most(cornersOf(assembly, 'crank'), (p) => fromAxis(p));
  expect(-most(jets, (p) => -fromAxis(p))).toBeGreaterThan(reach + 0.01);
  const solid = pointsOf(pistons);
  const near = jets.filter(({ z }) => Math.abs(z - BORES[0]) < 0.42);
  // Anything higher up is out of reach
  const top = most(near, (p) => p.y) + 0.05;
  const corner = new Vector3();
  let gap = Infinity;
  every(20, () => {
    const place = matrixAt(pistons, 0);
    for (const point of solid) {
      if (corner.copy(point).applyMatrix4(place).y > top) continue;
      for (const jet of near) gap = Math.min(gap, corner.distanceToSquared(jet));
    }
  });
  expect(gap).toBeLessThan(Infinity);
  expect(Math.sqrt(gap)).toBeGreaterThan(0.02);
});

it('the exhaust camshaft moves the high-pressure pump four times per turn, inside the vacuum pump', () => {
  assembly.pose(0, 0);
  const lobes = cornersOf(assembly, 'exhaustcam').filter(({ z }) => z < -1.95 && z > -2.12);
  const [{ position }] = movingGroups(assembly, 'exhaustcam');
  const center: Vec2 = [position.x, position.y];
  const tops = lobes.filter((p) => fromAxis(p, center) > most(lobes, (q) => fromAxis(q, center)) - 0.002);
  const angles = new Set(tops.map((p) => (Math.round((Math.atan2(p.y - center[1], p.x - center[0]) * 180) / Math.PI / 15) + 24) % 24)); // prettier-ignore
  expect([...angles].toSorted((a, b) => a - b).map((a, _, list) => a - list[0])).toEqual([0, 6, 12, 18]);
  const housing = cornersOf(assembly, 'vacuumpump');
  for (const { z } of lobes) {
    expect(z).toBeGreaterThan(-most(housing, (p) => -p.z));
    expect(z).toBeLessThan(most(housing, (p) => p.z));
  }
});

it('a balance shaft drives the coolant pump over the small belt', () => {
  assembly.pose(20, 0);
  const [driver, driven] = movingGroups(assembly, 'pumpbelt');
  const [wheel] = movingGroups(assembly, 'pumpwheel');
  expect(driver.rotation.z).toBeCloseTo(movingGroups(assembly, 'balancers')[1].rotation.z, 6);
  expect(wheel.rotation.z).toBeCloseTo(driven.rotation.z, 6);
  const radius = (group: number, { position }: Object3D) =>
    most(cornersOf(assembly, 'pumpbelt', group), (p) => fromAxis(p, [position.x, position.y]));
  expect(driven.rotation.z / driver.rotation.z).toBeCloseTo(radius(0, driver) / radius(1, driven), 1);
});

it('the bearing bridge carries both camshafts and clears the chain', () => {
  assembly.pose(0, 0);
  const bridge = cornersOf(assembly, 'bearingbridge');
  for (const x of [-0.5, 0.5]) expect(-most(bridge, (p) => -fromAxis(p, [x, 3.587]))).toBeLessThan(0.2);
  const joints = copies(assembly, 'timingchain').flatMap((links) =>
    Array.from({ length: links.count }, (_, i) => new Vector3().setFromMatrixPosition(matrixAt(links, i))),
  );
  const gap = bridge.reduce((best, p) => Math.min(best, ...joints.map((joint) => joint.distanceTo(p))), Infinity);
  expect(gap).toBeGreaterThan(0.06);
});

it('the pistons reach the top in pairs, half a turn apart', () => {
  const heights = BORES.map((): number[] => []);
  every(1, () => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([[0, 360], [180, 540], [180, 540], [0, 360]]); // prettier-ignore
});

/** Outline of a cam in the plane z, going around once. */
const outlineAt = (lobe: Mesh, z: number, width = 0.029) =>
  pointsOf(lobe)
    .filter((p) => Math.abs(p.z - z) < width && Math.hypot(p.x, p.y) > 0.1)
    .toSorted((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));

it('every lobe touches the roller of its finger, and opens the valve by 10 mm', () => {
  const lobes = ['intakecam', 'exhaustcam'].flatMap((part) => madeOf(assembly, part, 'lobe'));
  const outline = lobes.map((lobe, row) => BORES.map((z) => outlineAt(lobe, z + APART[row], row ? 0.029 : 0.042)));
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
    [intake, exhaust].forEach((valves, row) => {
      heights[row].push(new Vector3().setFromMatrixPosition(matrixAt(valves, 0)).y);
      BORES.forEach((_, c) => (error = Math.max(error, Math.abs(gap(row, c) - ROLLER.r))));
    });
  });
  expect(error).toBeLessThan(0.004);
  // The valves lean by 22°
  for (const list of heights) {
    const lift = (Math.max(...list) - Math.min(...list)) / Math.cos((22 * Math.PI) / 180);
    expect(lift).toBeCloseTo(LIFT, 3);
  }
});

it('beside each exhaust lobe there is a lower one, which never reaches past it', () => {
  const [lobe] = madeOf(assembly, 'exhaustcam', 'lobe');
  const reach = (z: number) => most(outlineAt(lobe, z), (p) => Math.hypot(p.x, p.y));
  for (const z of BORES)
    for (const s of [-1, 1]) {
      const high = reach(z + s * APART[1]);
      const low = reach(z + s * APART[1] + SHIFT);
      expect(low).toBeGreaterThan(0.16);
      expect(low).toBeLessThan(high - 0.015);
    }
});

it('the rollers of all three chains sit in the gaps of their wheels, and the camshafts turn at half speed', () => {
  const wheels = ['crankwheel', 'intakeadjuster', 'exhaustadjuster'];
  const [crank, inlet, outlet] = wheels.flatMap((part) => movingGroups(assembly, part));
  assembly.pose(360, 0);
  const whole = [crank, inlet, outlet].map(({ rotation }) => rotation.z);
  expect(whole[1] / whole[0]).toBeCloseTo(0.5, 6);
  expect(whole[2] / whole[0]).toBeCloseTo(0.5, 6);
  CHAINS.forEach(({ name, part, z, pitch }) => {
    const [inner, outer] = copies(assembly, part);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const joints = Array.from({ length: inner.count * 2 }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(i % 2 ? outer : inner, i >> 1)),
      );
      joints.forEach((joint, i) =>
        expect(Math.abs(joint.distanceTo(joints[(i + 1) % joints.length]) - pitch)).toBeLessThan(0.002),
      );
      const teeth = [...wheels, 'balancers', 'oilpump'].flatMap(movingPoints).filter((p) => Math.abs(p.z - z) < 0.02);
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
  expect(turns).toEqual([2, -2, 2]);
  for (const [phase, sign] of [
    [0, -1],
    [90, 1],
    [180, -1],
  ]) {
    assembly.pose(phase, 0);
    const points = movingPoints('balancers').filter((p) => Math.abs(p.z) > 0.4 && Math.abs(p.z) < 1.6);
    for (const [x, y] of Object.values(SHAFTS)) {
      const own = points.filter((p) => fromAxis(p, [x, y]) < 0.3);
      expect(Math.sign(own.reduce((sum, p) => sum + p.y - y, 0))).toBe(sign);
      // They clear the tunnels of the block
      expect(most(own, (p) => fromAxis(p, [x, y]))).toBeLessThan(0.205);
    }
  }
});

// The idler takes the drive from the chain, and its gear turns the shaft on the intake side the other way
testGearPair(assembly, {
  small: { part: 'balancers', group: 2, center: IDLER, teeth: 24, root: 0.175 },
  large: { part: 'balancers', group: 1, center: SHAFTS.intake, teeth: 24, root: 0.175 },
  z: 1.965,
  width: 0.075,
});

it('shows gas in the pipes of the cylinder that breathes, only in X-ray and only while it runs', () => {
  const effect = audi.motion.createEffect?.(assembly);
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
