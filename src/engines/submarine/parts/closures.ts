import { type BufferGeometry, Path, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { dims } from '../dims';
import { bolts, edge, onBothSides, slab } from '../shapes';
import { doorPlaces, FRAME, pairZ, slope } from './block';

const { rim, wide, front, back, door, bay } = FRAME;
const PEAK = 4.64;
const [Z0, Z1] = [back + 0.01, front - 0.005];

/** Profile of the top cover from rim to rim, "grow" outside its inner face. */
function arch(grow: number): Vec2[] {
  const half = wide + 0.02 + grow;
  const height = PEAK - rim - 0.12 + grow;
  const round = Array.from({ length: 19 }, (_, i): Vec2 => {
    const a = (i / 18) * Math.PI;
    return [Math.cos(a) * half, rim + 0.12 + Math.sin(a) * height];
  });
  return [[half, rim], ...round, [-half, rim]];
}

/** Frame around a flat plate that lies against a side wall: outline in z and y. */
const lie = (g: BufferGeometry, s: 1 | -1, x: number, y: number, z: number) =>
  Kit.at(g.rotateY(Math.PI / 2), s * x, y, z);

/** Arched cover over the upper crankshaft, with its joint flange and stiffening bands. */
export function topcover(p: Part): void {
  const shell = Kit.poly([...arch(0.03), ...arch(0).toReversed()]);
  p.add('enamel', Kit.at(Kit.ext(shell, Z1 - Z0, { bevel: 0.005 }), 0, 0, (Z0 + Z1) / 2));
  for (const z of [Z1 - 0.03, 2.53, 0.092, -1.9, Z0 + 0.03]) {
    p.add('enamel', Kit.at(Kit.ext(Kit.poly([...arch(0.055), ...arch(0.02).toReversed()]), 0.055, { bevel: 0.006 }), 0, 0, z)); // prettier-ignore
  }
  onBothSides((s) => {
    p.add('enamel', Kit.at(slab(0.1, 0.035, Z1 - Z0, 0.007), s * (wide + 0.055), rim + 0.02, (Z0 + Z1) / 2));
    p.add('bolt', ...bolts(Array.from({ length: 22 }, (_, i): Vec3 => [s * (wide + 0.075), rim + 0.037, 4.5 - i * 0.345]), [0, 1, 0], 0.016)); // prettier-ignore
  });
  p.anchors.push([0, PEAK, 1.3], [0, PEAK, -0.5]);
}

/** Hand covers on the shoulder of the top cover, one over each pair of cylinders, with their gaskets. */
export function toplids(p: Part): void {
  const lean = 0.84;
  const at = (g: BufferGeometry, y: number, x = 0) => Kit.at(g, x, y, 0);
  for (const z of pairZ) {
    const place = (g: BufferGeometry) => Kit.at(Kit.at(g, 0, 0, 0, 0, 0, -lean), 0.686, 4.394, z);
    p.add('rubber', place(at(slab(0.36, 0.02, 0.86, 0.004), 0.012)));
    p.add('enamel', place(at(slab(0.4, 0.026, 0.9, 0.01), 0.034)), place(at(slab(0.26, 0.03, 0.74, 0.012), 0.056)));
    p.add('bolt', ...bolts([-0.17, 0.17].flatMap((x) => [-0.38, -0.13, 0.13, 0.38].map((o): Vec3 => [x, 0.047, o])), [0, 1, 0], 0.016).map(place)); // prettier-ignore
    p.add('satin', place(at(Kit.cyl(0.011, 0.2, 'z', 8, 0), 0.11)), ...[-0.085, 0.085].map((o) => place(Kit.at(Kit.cyl(0.009, 0.05, 'y', 8, 0), 0, 0.088, o)))); // prettier-ignore
  }
  p.anchors.push([0.71, 4.42, pairZ[1]], [0.71, 4.42, pairZ[3]]);
}

/** Doors of the lower crankcase. Each carries a spring-loaded valve that opens if oil mist ignites. */
export function covers(p: Part): void {
  onBothSides((s, bank) => {
    const add = (finish: Parameters<Part['add']>[0], out: number, ...list: BufferGeometry[]) => p.addBank(bank, finish, ...list.map((g) => slope(g, s, out))); // prettier-ignore
    const sheet = (w: number, h: number, t: number, r: number, z: number, x: number) => lie(Kit.ext(Kit.rect(w, h, r), t, { bevel: t < 0.01 ? 0 : 0.006, curve: 2 }), s, x, door.y, z); // prettier-ignore
    for (const z of dims.cylinders) {
      add('rubber', 0, sheet(door.w + 0.04, door.h + 0.02, 0.008, 0.11, z, 0.004));
      add('enamel', 0, sheet(door.w + 0.05, door.h + 0.03, 0.022, 0.11, z, 0.02), sheet(door.w - 0.1, door.h - 0.12, 0.022, 0.07, z, 0.036)); // prettier-ignore
      add('red', 0, Kit.aim(Kit.lathe([[0.135, 0], [0.135, 0.02], [0.12, 0.034], [0.05, 0.05], [0, 0.05]], 14), [s * 0.045, door.y, z], [s, 0, 0])); // prettier-ignore
      add('zinc', 0, lie(Kit.hex(0.022, 0.035, 'z'), s, 0.108, door.y, z));
      add('satin', 0, ...[-0.16, 0.16].map((o) => lie(slab(0.02, 0.1, 0.03, 0), s, 0.055, door.y, z + o)));
    }
    add(
      'zinc',
      0,
      ...bolts(
        doorPlaces(0.3).map(([, y, z]): Vec3 => [s * 0.03, y, z]),
        [s, 0, 0],
        0.014,
      ),
    );
    p.anchors.push([s * 0.95, door.y, 1.3], [s * 0.95, door.y, -1.1]);
  });
}

/** Plates over the injection space: one for two cylinders, held by quick catches. */
export function sidecovers(p: Part): void {
  onBothSides((s, bank) => {
    for (const z of pairZ) {
      const sheet = (w: number, h: number, t: number, r: number, x: number) => lie(Kit.ext(Kit.rect(w, h, r), t, { bevel: 0.006, curve: 2 }), s, x, bay.y, z); // prettier-ignore
      p.addBank(bank, 'enamel', sheet(bay.w + 0.08, bay.h + 0.08, 0.024, 0.06, wide + 0.014), sheet(bay.w - 0.16, bay.h - 0.16, 0.022, 0.05, wide + 0.03)); // prettier-ignore
      for (const [a, b] of [
        [-0.46, -0.28],
        [0.46, -0.28],
        [-0.46, 0.28],
        [0.46, 0.28],
      ]) {
        // prettier-ignore
        p.addBank(bank, 'zinc', Kit.at(Kit.cyl(0.024, 0.03, 'x', 6, 0), s * (wide + 0.038), bay.y + b, z + a));
        p.addBank(bank, 'satin', Kit.at(slab(0.014, 0.022, 0.1, 0), s * (wide + 0.056), bay.y + b, z + a, 0.5));
      }
      for (const o of [-0.25, 0.25]) p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.011, 0.14, 'y', 8, 0), s * (wide + 0.085), bay.y, z + o), ...[-0.055, 0.055].map((y) => Kit.at(Kit.cyl(0.009, 0.05, 'x', 8, 0), s * (wide + 0.062), bay.y + y, z + o))); // prettier-ignore
    }
    p.anchors.push([s * (wide + 0.04), bay.y, pairZ[1]], [s * (wide + 0.04), bay.y, pairZ[3]]);
  });
}

/** Tall covers on both sides of the vertical drive. Through them one reaches its spring coupling. */
export function drivecover(p: Part): void {
  const z = dims.driveZ - 0.02;
  onBothSides((s, bank) => {
    const sheet = (w: number, h: number, t: number, r: number, x: number) => lie(Kit.ext(Kit.rect(w, h, r), t, { bevel: 0.006, curve: 4 }), s, x, 2.02, z); // prettier-ignore
    p.addBank(bank, 'rubber', sheet(0.66, 1.2, 0.01, 0.1, wide + 0.006));
    p.addBank(bank, 'enamel', sheet(0.68, 1.22, 0.026, 0.1, wide + 0.022), sheet(0.46, 1, 0.024, 0.08, wide + 0.04));
    p.addBank(bank, 'bolt', ...bolts(edge(0.62, 1.16, 0.08, 0.2).map(([a, b]): Vec3 => [s * (wide + 0.034), 2.02 + b, z + a]), [s, 0, 0], 0.0165)); // prettier-ignore
    p.addBank(bank, 'satin', Kit.at(Kit.cyl(0.012, 0.2, 'y', 8, 0), s * (wide + 0.1), 2.02, z), ...[-0.08, 0.08].map((y) => Kit.at(Kit.cyl(0.01, 0.06, 'x', 8, 0), s * (wide + 0.075), 2.02 + y, z))); // prettier-ignore
    p.anchors.push([s * (wide + 0.04), 2.02, z]);
  });
}

/** Plate that closes the control end above the accessory drive, arched like the top cover. */
export function frontcover(p: Part): void {
  const grown = arch(0.02);
  const outline = (grow: number): Vec2[] => [...grown.map(([x, y]): Vec2 => [x * (1 + grow), y + (y > rim + 0.1 ? grow : 0)]), [-wide + 0.01 - grow, 1.06], [wide - 0.01 + grow, 1.06]]; // prettier-ignore
  const s = Kit.poly(outline(0));
  Kit.hole(s, 0, dims.top, 0.12);
  p.add('enamel', Kit.at(Kit.ext(s, 0.05, { bevel: 0.01 }), 0, 0, front + 0.027));
  // Raised panels over the camshaft drive and the tightener
  const panel = new Shape();
  panel.moveTo(-0.72, 3.02);
  panel.lineTo(0.72, 3.02);
  panel.lineTo(0.72, 3.5);
  panel.absarc(0, dims.top, 0.5, -0.2, Math.PI + 0.2, false);
  panel.lineTo(-0.72, 3.5);
  const ring = new Path(panel.getPoints(10).toReversed());
  ring.closePath();
  Kit.hole(panel, 0, dims.top, 0.12);
  p.add('enamel', Kit.at(Kit.ext(panel, 0.04, { bevel: 0.012 }), 0, 0, front + 0.068));
  p.add('bolt', ...bolts(Kit.along(outline(-0.045), 0.24).map(([x, y]): Vec3 => [x, Math.max(y, 1.11), front + 0.052]), [0, 0, 1], 0.0175)); // prettier-ignore
  p.add('enamel', ...[-0.5, 0.5].map((x) => Kit.at(slab(0.04, 1.5, 0.05, 0.008), x, 2.0, front + 0.07)));
  p.anchors.push([0, 3.2, front + 0.09], [0.5, 2.2, front + 0.09]);
}

/** Box around the accessory drive, with the seats of the pumps on its face. */
export function accover(p: Part): void {
  const outline = () => {
    const s = new Shape();
    s.moveTo(-0.62, -0.56);
    s.lineTo(0.62, -0.56);
    s.quadraticCurveTo(0.8, -0.56, 0.8, -0.38);
    s.lineTo(0.8, 0.86);
    s.quadraticCurveTo(0.8, 1, 0.66, 1);
    s.lineTo(-0.66, 1);
    s.quadraticCurveTo(-0.8, 1, -0.8, 0.86);
    s.lineTo(-0.8, -0.38);
    s.quadraticCurveTo(-0.8, -0.56, -0.62, -0.56);
    return s;
  };
  const points = (shape: Shape): Vec2[] => shape.getPoints(6).map(({ x, y }): Vec2 => [x, y]);
  const outer = points(outline()).slice(0, -1);
  p.add('enamel', Kit.wall(outer, Kit.inset(outer, 0.035), front + 0.004, 5));
  p.add('enamel', Kit.wall(Kit.inset(outer, -0.045), Kit.inset(outer, 0.03), front + 0.003, front + 0.04));
  const face = outline();
  for (const [x, y, r] of [[0, 0, 0.13], [0, 0.555, 0.07], [0.4546, -0.3183, 0.06], [-0.4546, -0.3183, 0.06], [-0.4509, 0.5533, 0.05]]) Kit.hole(face, x, y, r); // prettier-ignore
  p.add('enamel', Kit.at(Kit.ext(face, 0.04, { bevel: 0.012 }), 0, 0, 5));
  p.add('bolt', ...bolts(Kit.along(Kit.inset(outer, -0.022), 0.22).map(([x, y]): Vec3 => [x, y, front + 0.04]), [0, 0, 1], 0.0165)); // prettier-ignore
  p.add('bolt', ...bolts(Kit.along(Kit.inset(outer, 0.05), 0.24).map(([x, y]): Vec3 => [x, y, 5.02]), [0, 0, 1], 0.014)); // prettier-ignore
  // Seats of the pumps, the cap over the end of the crankshaft, and the hand-hole cover
  for (const [x, y] of [[0.4546, -0.3183], [-0.4546, -0.3183]]) p.add('satin', Kit.at(Kit.ring(0.06, 0.15, 0.02, 'z', 28), x, y, 5.028)); // prettier-ignore
  p.add('satin', Kit.at(Kit.ring(0.07, 0.17, 0.02, 'z', 32), 0, 0.555, 5.028));
  p.add('enamel', Kit.at(Kit.lathe([[0, 0], [0.175, 0], [0.175, 0.025], [0.14, 0.03], [0.1, 0.06], [0, 0.07]], 32, 'z'), 0, 0, 5.018)); // prettier-ignore
  p.add('bolt', ...boltsOnFace(8, 0.158, [0, 0, 5.042]));
  p.add('enamel', Kit.at(Kit.ext(Kit.rect(0.3, 0.42, 0.06), 0.03, { bevel: 0.008, curve: 4 }), 0.52, 0.42, 5.032));
  p.add('bolt', ...bolts(edge(0.25, 0.37, 0.05, 0.16, 0.52, 0.42).map(([x, y]): Vec3 => [x, y, 5.046]), [0, 0, 1], 0.012)); // prettier-ignore
  p.anchors.push([0.6, 0.8, 5.02], [-0.6, 0, 5.02]);
}

const boltsOnFace = (n: number, r: number, [x, y, z]: Vec3) => bolts(Kit.circle(n, r, 0.2).map(([a, b]): Vec3 => [x + a, y + b, z]), [0, 0, 1], 0.013); // prettier-ignore
