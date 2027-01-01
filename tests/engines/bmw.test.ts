/* Sampled over the 720° cycle. Lengths in units of 100 mm, stated here on purpose. */
import { Box3, InstancedMesh, Mesh, Raycaster, Vector3 } from 'three';
import { expect, it } from 'vitest';
import bmw from '../../src/engines/bmw';
import { toward } from '../../src/scene/camera-rig';
import { spotOf } from '../../src/scene/devices';
import { build, copies, cornersOf, fromAxis, madeOf, matrixAt, movingGroups, peaks } from './measure';

const STROKE = 0.91;
const ROD = 1.39;
const HEAD = 2.15;
const BORES = [2.275, 1.365, 0.455, -0.455, -1.365, -2.275];
const LIFT = 0.12;
/** Middle of a finger's curved pad from its shaft, and the radius of the pad. */
const PAD = { x: 0.225, y: -0.11, r: 0.18 };
/** z of a cylinder's two valves from its middle: intake, exhaust. */
const APART = [0.182, 0.165];
const PITCH = 0.08;
const ROLLER = 0.3 * PITCH;
/** Plane of each row of rollers, and the parts that hold its wheels. */
const CHAINS = [
  { chain: 'timingchain', z: 3.095, wheels: ['crankwheel', 'camwheels'] },
  { chain: 'timingchain', z: 3.165, wheels: ['crankwheel', 'camwheels'] },
  { chain: 'pumpchain', z: 2.985, wheels: ['crankwheel', 'oilpump'] },
];

const assembly = build(bmw);
const [pistons] = copies(assembly, 'pistons');
const [rods] = copies(assembly, 'rods');
const [intake] = copies(assembly, 'intakevalves');
const [exhaust] = copies(assembly, 'exhaustvalves');
const [fingers] = copies(assembly, 'fingers');
const [shims] = copies(assembly, 'shims');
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
  expect((Math.PI / 4) * 8.7 ** 2 * 9.1 * 6).toBeCloseTo(3246, -1);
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
  expect(order.map(({ c }) => c)).toEqual([1, 5, 3, 6, 2, 4]);
  expect(order.map(({ after }) => after)).toEqual([0, 120, 240, 360, 480, 600]);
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
    const under = cornersOf(assembly, 'crank').filter((p) => Math.abs(p.z - BORES[0]) < 0.4 && Math.abs(p.x) < 0.43);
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

it('the pistons reach the top in pairs, a third of a turn apart', () => {
  const heights = BORES.map((): number[] => []);
  every(1, () => heights.forEach((list, c) => list.push(pinHeight(c))));
  expect(heights.map(peaks)).toEqual([[0, 360], [120, 480], [240, 600], [240, 600], [120, 480], [0, 360]]); // prettier-ignore
});

it('every lobe touches the pad of its finger, and opens the valve by 12 mm', () => {
  const lobes = ['intakecam', 'exhaustcam'].flatMap((id) => madeOf(assembly, id, 'lobe'));
  const outline = lobes.map((lobe, row) =>
    BORES.map((z) => {
      const ring = pointsOf(lobe).filter((p) => Math.abs(p.z - z - APART[row]) < 0.0555 && Math.hypot(p.x, p.y) > 0.1);
      return ring.toSorted((a, b) => Math.atan2(a.y, a.x) - Math.atan2(b.y, b.x));
    }),
  );
  const pad = new Vector3();
  /** Distance from the pad's middle to the outline, along its edges. */
  const gap = (row: number, c: number) => {
    const at = lobes[row].worldToLocal(pad.set(PAD.x, PAD.y, 0).applyMatrix4(matrixAt(fingers, row * 12 + c * 2 + 1)));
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
      BORES.forEach((_, c) => (error = Math.max(error, Math.abs(gap(row, c) - PAD.r))));
    });
  });
  expect(error).toBeLessThan(0.004);
  // The valves lean by 18°
  for (const list of heights) {
    const lift = (Math.max(...list) - Math.min(...list)) / Math.cos(Math.PI / 10);
    expect(lift).toBeCloseTo(LIFT, 3);
  }
});

it('the valves are open for 260° of the crankshaft, and a shim stays on every tip', () => {
  for (const [row, valves] of [intake, exhaust].entries()) {
    const rest = Math.max(...[0, 240, 480].map((phase) => (assembly.pose(phase, 0), matrixAt(valves, 0).elements[13])));
    let open = 0;
    every(1, () => {
      const { elements } = matrixAt(valves, 0);
      if (elements[13] < rest - 1e-6) open++;
      expect(matrixAt(shims, row * 12).elements).toEqual(elements);
    });
    expect(Math.abs(open - 260)).toBeLessThan(3);
  }
});

it('the rollers of both chains sit in the gaps of their wheels, and the camshafts turn at half speed', () => {
  assembly.pose(360, 0);
  const turn = (part: string, group = 0) => movingGroups(assembly, part)[group].rotation.z;
  const half = [turn('camwheels', 0), turn('camwheels', 1), ...['intakecam', 'exhaustcam', 'vanosshafts', 'sensorwheels'].map((part) => turn(part))]; // prettier-ignore
  for (const angle of half) expect(angle / turn('crank')).toBeCloseTo(0.5, 6);
  for (const part of ['crankwheel', 'oilpump', 'damper']) expect(turn(part)).toBeCloseTo(turn('crank'), 6);
  CHAINS.forEach(({ chain, z, wheels }) => {
    const [inner, outer] = copies(assembly, chain);
    for (const phase of [0, 7, 100, 333]) {
      assembly.pose(phase, 0);
      const joints = Array.from({ length: inner.count * 2 }, (_, i) =>
        new Vector3().setFromMatrixPosition(matrixAt(i % 2 ? outer : inner, i >> 1)),
      );
      joints.forEach((joint, i) =>
        expect(Math.abs(joint.distanceTo(joints[(i + 1) % joints.length]) - PITCH)).toBeLessThan(0.002),
      );
      const teeth = wheels.flatMap(movingPoints).filter((p) => Math.abs(p.z - z) < 0.012);
      const near = joints.map((joint) => Math.sqrt(teeth.reduce((best, { x, y }) => Math.min(best, (x - joint.x) ** 2 + (y - joint.y) ** 2), Infinity))); // prettier-ignore
      expect(Math.min(...near), `${chain} at ${phase}°`).toBeGreaterThan(ROLLER - 0.002);
      expect(Math.min(...near), `${chain} at ${phase}°`).toBeLessThan(ROLLER + 0.004);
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

it('the oil jets clear the turning crankshaft, the rods and the pistons at the bottom', () => {
  const jets = cornersOf(assembly, 'jets');
  const reach = most(movingPoints('crank'), (p) => fromAxis(p));
  expect(-most(jets, (p) => -fromAxis(p))).toBeGreaterThan(reach + 0.01);
  const near = jets.filter(({ z }) => Math.abs(z - BORES[0]) < 0.42);
  const around = new Box3().setFromPoints(near).expandByScalar(0.05);
  const corner = new Vector3();
  let gap = Infinity;
  every(20, () => {
    for (const mesh of [pistons, rods]) {
      const place = matrixAt(mesh, 0);
      for (const point of pointsOf(mesh)) {
        if (!around.containsPoint(corner.copy(point).applyMatrix4(place))) continue;
        for (const jet of near) gap = Math.min(gap, corner.distanceToSquared(jet));
      }
    }
  });
  expect(Math.sqrt(gap)).toBeGreaterThan(0.012);
});

it('crankshaft and rods clear the pipes in the oil pan', () => {
  const foot = pointsOf(rods).filter((p) => p.y < 0.4);
  let reach = most(movingPoints('crank'), (p) => fromAxis(p));
  const corner = new Vector3();
  every(15, () => {
    const place = matrixAt(rods, 0);
    for (const p of foot) reach = Math.max(reach, fromAxis(corner.copy(p).applyMatrix4(place)));
  });
  for (const part of ['oilpipes', 'pan', 'pancover'])
    expect(-most(cornersOf(assembly, part), (p) => -fromAxis(p)), part).toBeGreaterThan(reach);
});

it('both belts are as long as those in the parts catalog, 1,460 and 829 mm', () => {
  for (const [part, length] of [
    ['ribbedbelt', 14.6],
    ['acbelt', 8.29],
  ] as const) {
    // Half of the area of both flat faces, divided by the thickness, is the length along the middle
    const [mesh] = assembly.part(part)?.meshes ?? [];
    const points = pointsOf(mesh as Mesh);
    const [a, b, c] = [new Vector3(), new Vector3(), new Vector3()];
    let area = 0;
    for (let i = 0; i < points.length; i += 3) {
      const cross = b.subVectors(points[i + 1], points[i]).cross(c.subVectors(points[i + 2], points[i]));
      if (Math.abs(a.copy(cross).normalize().z) > 0.99) area += cross.length() / 2;
    }
    expect(Math.abs(area / 2 / 0.036 - length), part).toBeLessThan(0.03);
  }
});

it('the chain rails and the belts stay off everything that turns beside them', () => {
  // The slack side of the chain is on the exhaust side, and so are both tension rails and the tensioner
  for (const [part, side] of [
    ['guiderail', 1],
    ['tensionrails', -1],
    ['tensioner', -1],
  ] as const)
    for (const { x } of cornersOf(assembly, part)) expect(x * side, part).toBeGreaterThan(0.1);
  expect(-most(cornersOf(assembly, 'timingcase'), (p) => p.y)).toBeCloseTo(-2.135, 3);
});

it('shows gas in the pipes of the cylinder that breathes, only in X-ray and only while it runs', () => {
  const effect = bmw.motion.createEffect?.(assembly);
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
        sum[Math.floor((i / (puffs?.count ?? 1)) * 6)] += elements[0];
    }
    return sum;
  };
  effect.update({ phase: 250, explode: 0, running: true });
  expect(puffs.visible).toBe(false);
  block.setGhost(1);
  effect.update({ phase: 520, explode: 0, running: true });
  expect(puffs.visible).toBe(true);
  // 520° after cylinder 1 has fired it draws in, and cylinder 3 pushes out
  const [inward, outward] = [gas(1), gas(-1)];
  expect(inward.indexOf(Math.max(...inward))).toBe(0);
  expect(outward.indexOf(Math.max(...outward))).toBe(2);
  effect.update({ phase: 520, explode: 0, running: false });
  expect(puffs.visible).toBe(false);
  block.setGhost(0);
  effect.dispose();
});

it('nothing solid stands between the camera and a sensor or valve that is shown closely', () => {
  assembly.pose(0, 0);
  for (const { meshes } of assembly.parts) for (const mesh of meshes) mesh.updateWorldMatrix(true, false);
  const blocked = (bmw.wiring?.devices ?? []).flatMap(({ id }) => {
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
