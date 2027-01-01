import { Box3, InstancedMesh, Matrix4, type Object3D, Vector3 } from 'three';
import { beforeAll, describe, expect, it, vi } from 'vitest';
import jet from '../../src/engines/jet';
import { dims } from '../../src/engines/jet/dims';
import { BEVEL, RADIAL_RATIO, TRAIN, WHEEL } from '../../src/engines/jet/gears';
import { TRAIN_AT } from '../../src/engines/jet/parts/gearbox';
import { zAt } from '../../src/engines/jet/shapes';
import type { Assembly } from '../../src/modeling/assembly';
import { build, movingGroups } from './measure';

const MM = dims.mmPerUnit;

/** What stands still around the rotors. Bearings touch what they carry, and the other parts hang on the outside. */
const STATIC = [
  'fanlining', 'boostercase', 'boostervanes', 'bearingsupport', 'frame', 'ogv', 'vbv', 'hpccase', 'variablevanes',
  'fixedvanes', 'combcase', 'nozzles', 'igniters', 'liner', 'dome', 'hptnozzle', 'hptinnerseal', 'hptshroud',
  'lptcase', 'lptnozzles', 'egtprobes', 'rearframe', 'exhaustnozzle', 'plug',
]; // prettier-ignore
const SLOW = [
  'spinnerfront', 'spinnerrear', 'platforms', 'fanblades', 'shims', 'spacers', 'fandisk', 'boosterspool',
  'boosterblades', 'fanshaft', 'lptshaft', 'lptsupport', 'lptdisks', 'lptblades',
]; // prettier-ignore
const FAST = [
  'hpcfrontshaft', 'hpcspool12', 'hpcdisk3', 'hpcspool49', 'hpcblades', 'cdpseal', 'hptfrontshaft', 'hptfrontseal',
  'hptdisk', 'hptblades', 'hptrearshaft',
]; // prettier-ignore

/** Size of a cell of a cross-section, in millimeters. */
const CELL = 0.4;
const ROW = 1e5;

/** The cells a part passes through when it is swept once around the engine axis. */
function swept(assembly: Assembly, id: string): Set<number> {
  const cells = new Set<number>();
  const corner = new Vector3();
  for (const mesh of assembly.part(id)?.meshes ?? []) {
    mesh.updateWorldMatrix(true, false);
    const position = (mesh.geometry.index ? mesh.geometry.toNonIndexed() : mesh.geometry).getAttribute('position');
    const corners = Array.from({ length: position.count }, (_, i) =>
      corner.fromBufferAttribute(position, i).applyMatrix4(mesh.matrixWorld).multiplyScalar(MM).toArray(),
    );
    corners.forEach(([x, y, z], i) => {
      const [toX, toY, toZ] = corners[i % 3 === 2 ? i - 2 : i + 1];
      const steps = Math.ceil(Math.hypot(toX - x, toY - y, toZ - z) / CELL) || 1;
      for (let step = 0; step < steps; step++) {
        const t = step / steps;
        const r = Math.hypot(x + (toX - x) * t, y + (toY - y) * t);
        cells.add(Math.round((z + (toZ - z) * t) / CELL) * ROW + Math.round(r / CELL));
      }
    });
  }
  return cells;
}

/** Whether two cross-sections touch, or come within a cell of each other. "shift" moves the first one along the engine. */
function touch(a: ReadonlySet<number>, b: ReadonlySet<number>, shift = 0): boolean {
  const offset = Math.round(shift / CELL) * ROW;
  for (const cell of a) {
    if ([0, 1, -1, ROW, -ROW].some((next) => b.has(cell + offset + next))) return true;
  }
  return false;
}

describe('jet', () => {
  let assembly: Assembly;
  beforeAll(() => {
    assembly = build(jet);
  });

  it('lets both rotors turn without touching the housings or each other', () => {
    assembly.pose(0, 0);
    const sections = new Map([...STATIC, ...SLOW, ...FAST].map((id) => [id, swept(assembly, id)]));
    const section = (id: string) => sections.get(id) ?? new Set<number>();
    for (const [id, cells] of sections) expect(cells.size, id).toBeGreaterThan(200);
    const hits = [SLOW.map((id) => [id, [...STATIC, ...FAST]] as const), FAST.map((id) => [id, STATIC] as const)]
      .flat()
      .flatMap(([rotor, others]) =>
        others.filter((other) => touch(section(rotor), section(other))).map((other) => `${rotor} in ${other}`),
      );
    expect(hits).toEqual([]);
    // The same check notices a rotor that sits 15 mm too far to the rear or front
    expect(touch(section('hpcblades'), section('fixedvanes'), 15)).toBe(true);
    expect(touch(section('lptblades'), section('lptnozzles'), -15)).toBe(true);
  }, 60_000);

  it('turns the core 2.8 times as fast as the fan, and after one period every tooth is where a tooth was', () => {
    const turnOf = (id: string) => movingGroups(assembly, id)[0].rotation.z / (2 * Math.PI);
    assembly.pose(360, 0);
    for (const id of SLOW) expect(turnOf(id), id).toBeCloseTo(1);
    for (const id of FAST) expect(turnOf(id), id).toBeCloseTo(2.8);

    const core = (jet.motion.period / 360) * dims.coreRatio;
    expect(core % 1).toBeCloseTo(0);
    const gears = [
      ...TRAIN,
      { teeth: BEVEL.top.teeth, ratio: RADIAL_RATIO },
      { teeth: BEVEL.bottom.teeth, ratio: RADIAL_RATIO },
      { teeth: BEVEL.box.teeth, ratio: TRAIN[0].ratio },
    ];
    for (const { teeth, ratio } of gears) {
      const passed = core * ratio * teeth;
      expect(passed, `${teeth} teeth`).toBeCloseTo(Math.round(passed), 6);
    }
  });

  it('matches the length and the accessory speeds of the type certificate', () => {
    const box = new Box3();
    for (const id of ['fancase', 'rearframe']) for (const mesh of assembly.part(id)?.meshes ?? []) box.expandByObject(mesh); // prettier-ignore
    expect((box.max.z - box.min.z) * MM).toBeCloseTo(2508, 0);
    expect(WHEEL.generator.ratio).toBeCloseTo(0.565, 2);
    expect(WHEEL.hydraulic.ratio).toBeCloseTo(0.256, 2);
  });

  it('turns the shaft to the gearbox 1.5 times as fast as the core', () => {
    const [side] = movingGroups(assembly, 'radialshaft');
    const [radial] = side.children;
    assembly.pose(360, 0);
    expect(Math.abs(radial.rotation.y) / (2 * Math.PI)).toBeCloseTo(2.8 * 1.5);
    // It reaches from the gear on the core out to the gear of the horizontal shaft
    const box = new Box3().setFromObject(radial);
    expect(box.min.x * MM).toBeLessThan(BEVEL.core.r);
    expect(box.max.x * MM).toBeGreaterThan(TRAIN[0].x - BEVEL.box.r);
  });

  it('keeps the teeth of neighboring gears in mesh, without overlap', () => {
    const gears = movingGroups(assembly, 'geartrain');
    const wheels = TRAIN.map(({ x, y }) => {
      const wheel = gears.find((g) => Math.hypot(g.position.x * MM - x, g.position.y * MM - y) < 1);
      if (!wheel) throw new Error(`No gear at ${x}, ${y}`);
      return { object: wheel, outline: outlineOf(wheel) };
    });
    const pairs = [[0, 1], [1, 2], [2, 3], [3, 4], [0, 5], [5, 6]]; // prettier-ignore
    for (const [i, j] of pairs) {
      const gaps: number[] = [];
      for (let phase = 0; phase < 12; phase += 0.25) {
        assembly.pose(phase, 0);
        gaps.push(gapBetween(wheels[i], wheels[j]));
      }
      expect(Math.min(...gaps), `gears ${i} and ${j} overlap`).toBeGreaterThan(-0.1);
      expect(Math.max(...gaps), `gears ${i} and ${j} are apart`).toBeLessThan(1.5);
    }
  });

  it('sets the speed sensors where something passes them, and the computer has a generator on a gear', () => {
    const spotOf = (id: string) => {
      const [x, y, z] = jet.wiring?.devices.find((device) => device.id === id)?.spots[0].at ?? [0, 0, 0];
      return { x: x * MM, y: y * MM, place: dims.middle - z * MM };
    };
    const toAxis = ({ x, y }: { x: number; y: number }, axis: { x: number; y: number }) =>
      Math.abs(x * axis.y - y * axis.x) / Math.hypot(axis.x, axis.y);
    assembly.pose(0, 0);
    // The long probe ends at the toothed ring on the fan shaft
    const fan = spotOf('fanspeed');
    expect(Math.hypot(fan.x, fan.y)).toBeGreaterThan(dims.ductR);
    const probe = new Box3();
    for (const group of assembly.part('frame')?.hidden ?? []) probe.expandByObject(group);
    expect(probe.containsPoint(new Vector3(fan.x / MM, fan.y / MM, zAt(fan.place)))).toBe(true);
    const ring = new Box3().setFromObject(movingGroups(assembly, 'fanshaft')[0]);
    expect(probe.max.z).toBeGreaterThan(ring.min.z);

    const core = spotOf('corespeed');
    const { generator, alternator } = WHEEL;
    expect(core.place).toBe(TRAIN_AT);
    expect(toAxis(core, generator)).toBeLessThan(1);
    expect(Math.hypot(core.x, core.y) - Math.hypot(generator.x, generator.y) - generator.r).toBeLessThan(30);
    expect(toAxis(spotOf('alternator'), alternator)).toBeLessThan(1);
  });

  it('opens the compressor case only when it is taken apart', () => {
    for (const id of ['hpccase', 'variablevanes', 'fixedvanes']) {
      const heights = () => movingGroups(assembly, id).map((half) => half.position.y);
      assembly.pose(0, 0);
      expect(heights().map(Math.abs), id).toEqual([0, 0]);
      assembly.pose(0, 1);
      const [upper, lower] = heights();
      expect(upper, id).toBeGreaterThan(0.2);
      expect(lower, id).toBe(-upper);
    }
  });

  it('shows the air and the flame only while it runs behind glass', () => {
    const effect = jet.motion.createEffect?.(assembly);
    const housing = assembly.part('fancase');
    if (!effect || !housing) throw new Error('The jet needs its effect and fan case');
    const state = { phase: 200, explode: 0, running: true };
    const visible = (ghost: number, change: Partial<typeof state> = {}) => {
      housing.ghost = ghost;
      effect.update({ ...state, ...change });
      return effect.object.visible;
    };
    expect(visible(0)).toBe(false);
    expect(visible(1, { running: false })).toBe(false);
    expect(visible(1, { explode: 0.5 })).toBe(false);
    expect(visible(1)).toBe(true);

    const air = effect.object.children.find((child) => child instanceof InstancedMesh);
    if (!air) throw new Error('No air');
    const matrix = new Matrix4();
    const at = new Vector3();
    const places = () =>
      Array.from({ length: air.count }, (_, i) => {
        air.getMatrixAt(i, matrix);
        at.setFromMatrixPosition(matrix);
        return { z: at.z * MM, r: Math.hypot(at.x, at.y) * MM };
      });
    const before = places();
    const inDuct = before.filter(({ z }) => z < zAt(0) * MM && z > zAt(900) * MM);
    expect(Math.max(...inDuct.map(({ r }) => r))).toBeLessThan(dims.ductR);
    effect.update({ ...state, phase: 202 });
    const moved = places().map(({ z }, i) => z - before[i].z);
    expect(moved.filter((step) => step < 0).length).toBeGreaterThan(air.count * 0.9); // the rest starts again in front

    const disposed = vi.spyOn(air.geometry, 'dispose');
    effect.dispose();
    expect(disposed).toHaveBeenCalledOnce();
    housing.ghost = 0;
  });
});

interface Gear {
  object: Object3D;
  /** Corners of the teeth as [angle, radius], in the gear's own frame, by angle. */
  outline: readonly (readonly [angle: number, radius: number])[];
}

function outlineOf(gear: Object3D): Gear['outline'] {
  const corners = new Map<string, readonly [number, number]>();
  gear.traverse((child) => {
    if (!('geometry' in child)) return;
    const position = (child as InstancedMesh).geometry.getAttribute('position');
    for (let i = 0; i < position.count; i++) {
      if (Math.abs(position.getZ(i) - zAt(TRAIN_AT)) * MM > 10.5) continue; // the bevel gear on the same shaft
      const [x, y] = [position.getX(i) * MM, position.getY(i) * MM];
      corners.set(`${x.toFixed(2)},${y.toFixed(2)}`, [Math.atan2(y, x), Math.hypot(x, y)]);
    }
  });
  const reach = Math.max(...[...corners.values()].map(([, r]) => r));
  return [...corners.values()].filter(([, r]) => r > reach - 8).toSorted(([a], [b]) => a - b);
}

/** Smallest distance from a tooth corner of one gear to the outline of the other, along its radius. */
function gapBetween(a: Gear, b: Gear): number {
  const oneWay = (from: Gear, to: Gear) =>
    Math.min(
      ...from.outline.map(([angle, r]) => {
        const turned = angle + from.object.rotation.z;
        const x = (from.object.position.x - to.object.position.x) * MM + r * Math.cos(turned);
        const y = (from.object.position.y - to.object.position.y) * MM + r * Math.sin(turned);
        return Math.hypot(x, y) - radiusToward(to.outline, Math.atan2(y, x) - to.object.rotation.z);
      }),
    );
  return Math.min(oneWay(a, b), oneWay(b, a));
}

function radiusToward(outline: Gear['outline'], direction: number): number {
  const angle = Math.atan2(Math.sin(direction), Math.cos(direction));
  const next = outline.findIndex(([a]) => a >= angle);
  const last = outline[outline.length - 1];
  const from = next > 0 ? outline[next - 1] : [last[0] - (next ? 0 : 2 * Math.PI), last[1]];
  const to = next < 0 ? [outline[0][0] + 2 * Math.PI, outline[0][1]] : outline[next];
  return from[1] + ((to[1] - from[1]) * (angle - from[0])) / (to[0] - from[0] || 1);
}
