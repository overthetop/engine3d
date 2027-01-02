/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { InstancedMesh, Mesh, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import m264 from '../../src/engines/m264';
import { BELT } from '../../src/engines/m264/parts/accessory';
import { toward } from '../../src/scene/camera-rig';
import { spotOf } from '../../src/scene/devices';
import type { Vec2 } from '../../src/types';
import { testGearPair } from './gear-pair';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.92;
const ROD = 1.386;
const HEAD = 2.16;
const BORES = [1.35, 0.45, -0.45, -1.35];
const LIFT = 0.1;
/** Middle of a finger's roller from the ball it rocks on, and its radius. */
const ROLLER = { x: -0.19, y: 0.02, r: 0.085 };
/** z of a cylinder's two valves from its middle: intake, exhaust. */
const APART = [0.185, 0.19];
/** The low intake lobe lies this far in front of the high one. */
const SHIFT = 0.07;
/** Plane and pitch of each chain. */
const CHAINS = [
  { name: 'timing', part: 'timingchain', z: 2.22, pitch: 0.08 },
  { name: 'pump', part: 'pumpchain', z: 2.09, pitch: 0.0635 },
];
const SHAFTS: { driven: Vec2; geared: Vec2 } = { driven: [-0.35, -0.99], geared: [0.35, -0.99] };

const assembly = build(m264);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [[intake], [exhaust], ...fingers] = ['intakevalves', 'exhaustvalves', 'intakefingers', 'exhaustfingers'].map(
  (part) => copies(assembly, part),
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
  expect((Math.PI / 4) * 8.3 ** 2 * 9.2 * 4).toBeCloseTo(1991, 0);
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

it('the intake camshaft moves the high-pressure pump four times per turn, inside its carrier', () => {
  assembly.pose(0, 0);
  const lobes = cornersOf(assembly, 'intakecam').filter(({ z }) => z < -2.06 && z > -2.215);
  const [{ position }] = movingGroups(assembly, 'intakecam');
  const center: Vec2 = [position.x, position.y];
  const tops = lobes.filter((p) => fromAxis(p, center) > most(lobes, (q) => fromAxis(q, center)) - 0.002);
  const angles = new Set(tops.map((p) => (Math.round((Math.atan2(p.y - center[1], p.x - center[0]) * 180) / Math.PI / 15) + 24) % 24)); // prettier-ignore
  expect([...angles].toSorted((a, b) => a - b).map((a, _, list) => a - list[0])).toEqual([0, 6, 12, 18]);
  const housing = cornersOf(assembly, 'hppump');
  for (const { z } of lobes) {
    expect(z).toBeGreaterThan(-most(housing, (p) => -p.z));
    expect(z).toBeLessThan(most(housing, (p) => p.z));
  }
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
  const lobes = ['camsleeves', 'exhaustcam'].flatMap((part) => madeOf(assembly, part, 'lobe'));
  const outline = lobes.map((lobe, row) => BORES.map((z) => outlineAt(lobe, z + APART[row], row ? 0.042 : 0.028)));
  const roller = new Vector3();
  /** Distance from the roller's middle to the outline, along its edges. */
  const gap = (row: number, c: number) => {
    const at = lobes[row].worldToLocal(roller.set(ROLLER.x, ROLLER.y, 0).applyMatrix4(matrixAt(fingers[row][0], c * 2 + 1))); // prettier-ignore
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
  // The valves lean by 13°
  for (const list of heights) {
    const lift = (Math.max(...list) - Math.min(...list)) / Math.cos((13 * Math.PI) / 180);
    expect(lift).toBeCloseTo(LIFT, 3);
  }
});

it('the joints of both chains lie in the gaps of their wheels, and the camshafts turn at half speed', () => {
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
      const teeth = [...wheels, 'oilpump'].flatMap(movingPoints).filter((p) => Math.abs(p.z - z) < 0.02);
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

it('the two sleeves carry a lower lobe beside each intake lobe, and a groove for the actuator', () => {
  assembly.pose(0, 0);
  const [lobe] = madeOf(assembly, 'camsleeves', 'lobe');
  const reach = (z: number) => most(outlineAt(lobe, z, 0.027), (p) => Math.hypot(p.x, p.y));
  for (const z of BORES)
    for (const s of [-1, 1]) {
      const high = reach(z + s * APART[0]);
      const low = reach(z + s * APART[0] + SHIFT);
      expect(low).toBeGreaterThan(0.16);
      expect(low).toBeLessThan(high - 0.015);
    }
  // The pins of the actuator end inside the two drums, above the bottom of their grooves
  const pins = cornersOf(assembly, 'liftactuator').filter(({ y }) => y < 3.7);
  const [{ position }] = movingGroups(assembly, 'camsleeves');
  const depth = -most(pins, (p) => -fromAxis(p, [position.x, position.y]));
  expect(depth).toBeGreaterThan(0.15);
  expect(depth).toBeLessThan(0.2);
  expect([...new Set(pins.map(({ z }) => Math.sign(z)))].toSorted((a, b) => a - b)).toEqual([-1, 1]);
});

it('the rollers of the intake fingers are narrower than those of the exhaust', () => {
  const width = (mesh: Mesh) => 2 * most(pointsOf(mesh).filter(({ x, y }) => Math.abs(Math.hypot(x - ROLLER.x, y - ROLLER.y) - ROLLER.r) < 1e-4), (p) => p.z); // prettier-ignore
  const [narrow, wide] = fingers.map(([mesh]) => width(mesh));
  expect(narrow).toBeGreaterThan(0.02);
  expect(narrow).toBeLessThan(wide - 0.01);
});

it('the balance shafts turn twice as fast as the crankshaft, against each other, with their weights down at the top', () => {
  assembly.pose(90, 0);
  const turns = movingGroups(assembly, 'balancers').map(({ rotation }) => Math.round(rotation.z / (-Math.PI / 2)));
  expect(turns).toEqual([-2, 2]);
  const tray = cornersOf(assembly, 'balancerhousing');
  for (const [phase, sign] of [
    [0, -1],
    [90, 1],
    [180, -1],
  ]) {
    assembly.pose(phase, 0);
    const points = movingPoints('balancers').filter(({ z }) => z > -0.8 && z < -0.1);
    for (const center of Object.values(SHAFTS)) {
      const own = points.filter((p) => fromAxis(p, center) < 0.3);
      expect(Math.sign(own.reduce((sum, p) => sum + p.y - center[1], 0))).toBe(sign);
      // They clear the tray, and the crankshaft above them
      const near = tray.filter((p) => p.z < -0.2 && p.z > -0.7);
      expect(most(own, (p) => fromAxis(p, center))).toBeLessThan(0.205);
      expect(-most(near, (p) => -fromAxis(p, center))).toBeGreaterThan(0.215);
    }
  }
  const reach = most(movingPoints('crank').filter(({ z }) => Math.abs(z) < 0.6), (p) => fromAxis(p)); // prettier-ignore
  expect(reach + 0.2).toBeLessThan(Math.hypot(...SHAFTS.driven));
});

// A gear on a web of the crankshaft turns the shaft on the exhaust side, which turns the other one
testGearPair(assembly, {
  small: { part: 'balancers', group: 0, center: SHAFTS.driven, teeth: 24, root: 0.3 },
  large: { part: 'crank', group: 0, center: [0, 0], teeth: 48, root: 0.66 },
  z: 0.675,
  width: 0.06,
});
testGearPair(assembly, {
  small: { part: 'balancers', group: 1, center: SHAFTS.geared, teeth: 24, root: 0.3 },
  large: { part: 'balancers', group: 0, center: SHAFTS.driven, teeth: 24, root: 0.3 },
  z: 0.985,
  width: 0.06,
});

it('the ribbed belt turns the pulleys in front of it, and its rollers the other way', () => {
  assembly.pose(30, 0);
  const turnOf = (part: string) => movingGroups(assembly, part)[0].rotation.z;
  const crank = turnOf('damper');
  const wheels = ['damper', 'compressor', 'alternator', 'tensioner', 'guidepulley'];
  wheels.forEach((part, i) => {
    const { r, back } = BELT[i];
    expect(turnOf(part) / crank, part).toBeCloseTo(((back ? -1 : 1) * BELT[0].r) / r, 2);
  });
});

it('shows gas in the pipes of the cylinder that breathes, only in X-ray and only while it runs', () => {
  const effect = m264.motion.createEffect?.(assembly);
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
  const blocked = (m264.wiring?.devices ?? []).flatMap(({ id }) => {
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

it('the lower pan closes the upper one, with the strainer of the pump just above its floor', () => {
  const [upper, lower, strainer] = ['oilpan', 'lowerpan', 'pickup'].map((part) => cornersOf(assembly, part));
  const joint = -most(upper, (p) => -p.y);
  expect(most(lower, (p) => p.y)).toBeCloseTo(joint, 1);
  const above = -most(strainer, (p) => -p.y) + most(lower, (p) => -p.y);
  expect(above).toBeGreaterThan(0.02);
  expect(above).toBeLessThan(0.3);
});

it('the bolt and the ring of magnets turn with the crankshaft, and the electric pump has nothing that the engine turns', () => {
  const turnOf = (part: string) => movingGroups(assembly, part).map(({ rotation }) => rotation.z);
  assembly.pose(30, 0);
  const [crank] = turnOf('crank');
  for (const part of ['crankbolt', 'rearcover', 'driveplate', 'damper'])
    expect(turnOf(part)[0], part).toBeCloseTo(crank);
  expect(turnOf('centralvalves')).toHaveLength(2);
  expect(turnOf('coolantpump')).toEqual([]);
});
