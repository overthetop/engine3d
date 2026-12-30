import { type BufferGeometry, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2, Vec3 } from '../../../types';
import { type ChainLoop, TIMING } from '../chain';
import type { BmwMoving, Links } from '../moving';

const { z, loop } = TIMING;
const ROWS = [-0.035, 0.035];

/** Double roller chain, its three wheels, the guides and the tensioner. */
export function chain(p: Part, moving: BmwMoving): void {
  moving.timingWheels = loop.wheels.map((wheel, i) => {
    const spin = p.addGroup(wheel.x, wheel.y);
    const large = i > 0;
    p.mesh('forged', ROWS.map((dz) => Kit.at(sprocket(loop, i, large ? 0.1 : 0.12, large), 0, 0, z + dz)), spin); // prettier-ignore
    if (large) {
      p.mesh('satin', [Kit.at(Kit.ring(0.06, 0.16, 0.17, 'z', 28), 0, 0, z)], spin);
      p.mesh('bolt', Kit.circle(6, 0.125).map(([x, y]) => Kit.at(Kit.hex(0.022, 0.04, 'z'), x, y, z + 0.1)), spin); // prettier-ignore
    }
    return { spin, ratio: large ? 0.5 : 1 };
  });
  moving.timingChain = links(p, loop, ROWS);
  guides(p);
  p.anchors.push([0, 0.2, z], [loop.wheels[1].x, loop.wheels[1].y, z], [loop.wheels[2].x, loop.wheels[2].y, z]);
}

/** Links of a chain with one row of rollers at each z in "rows". */
export function links(p: Part, { links: count, pitch }: ChainLoop, rows: readonly number[]): Links {
  const plate = linkPlate(pitch);
  const width = rows[rows.length - 1] - rows[0];
  const plates = (gap: number) => rows.flatMap((dz) => [-gap, gap].map((g) => Kit.at(Kit.ext(plate, 0.008, { bevel: 0, curve: 2 }), 0, 0, dz + g))); // prettier-ignore
  const both = (make: () => BufferGeometry) => [0, pitch].map((x) => Kit.at(make(), x, 0, 0));
  return {
    inner: p.instanced({ forged: plates(0.0165), steel: rows.flatMap((dz) => both(() => Kit.at(Kit.cyl(pitch * 0.3, 0.025, 'z', 7, 0), 0, 0, dz))) }, count / 2), // prettier-ignore
    outer: p.instanced({ satin: plates(0.0255), steel: both(() => Kit.cyl(0.012, width + 0.068, 'z', 5, 0)) }, count / 2), // prettier-ignore
  };
}

/** Wheel whose gaps hold the rollers of the chain. */
export function sprocket({ wheels, pitch }: ChainLoop, index: number, inner: number, light: boolean): BufferGeometry {
  const { r, teeth, turn } = wheels[index];
  const step = (Math.PI * 2) / teeth;
  const seat = pitch * 0.3 + 0.001;
  const outline = Array.from({ length: teeth }, (_, i): Vec2[] => {
    const a = turn + i * step;
    const gap = [-1.1, -0.4, 0.4, 1.1].map((b): Vec2 => [Math.cos(a) * r + Math.cos(a + Math.PI + b) * seat, Math.sin(a) * r + Math.sin(a + Math.PI + b) * seat]); // prettier-ignore
    const tip = [0.42, 0.58].map((share): Vec2 => [Math.cos(a + step * share) * (r + 0.02), Math.sin(a + step * share) * (r + 0.02)]); // prettier-ignore
    return [...gap, ...tip];
  }).flat();
  const s = Kit.poly(outline);
  Kit.hole(s, 0, 0, inner);
  if (light) for (const [x, y] of Kit.circle(6, 0.23, 0.5)) Kit.hole(s, x, y, 0.05);
  return Kit.ext(s, 0.022, { bevel: 0, curve: 5 });
}

function linkPlate(pitch: number): Shape {
  const s = new Shape();
  const h = pitch * 0.36;
  s.absarc(0, 0, h, Math.PI / 2, Math.PI * 1.5, false);
  s.quadraticCurveTo(pitch / 2, -h * 0.55, pitch, -h);
  s.absarc(pitch, 0, h, -Math.PI / 2, Math.PI / 2, false);
  s.quadraticCurveTo(pitch / 2, h * 0.55, 0, h);
  return s;
}

/** Rails beside the three runs. The one on the slack side is pressed on by the tensioner. */
function guides(p: Part): void {
  const [crank, intake, exhaust] = loop.wheels;
  const rail = (a: Vec2, b: Vec2, out: Vec2, from: number, to: number) => {
    const at = (t: number, away: number): Vec3 => [a[0] + (b[0] - a[0]) * t + out[0] * away, a[1] + (b[1] - a[1]) * t + out[1] * away, z]; // prettier-ignore
    const line = (away: number) => [from, (from + to) / 2, to].map((t) => at(t, away));
    p.add(
      'nylon',
      Kit.bar(line(0.05), 0.15, 0.036, () => [out[0], out[1], 0]),
    );
    p.add(
      'alu',
      Kit.bar(line(0.092), 0.12, 0.05, () => [out[0], out[1], 0]),
    );
    return at;
  };
  const slope = Math.asin((intake.r - crank.r + intake.x) / intake.y);
  for (const [side, wheel] of [
    [1, intake],
    [-1, exhaust],
  ] as const) {
    // prettier-ignore
    const out: Vec2 = [side * Math.cos(slope), -Math.sin(slope)];
    const a: Vec2 = [out[0] * crank.r, out[1] * crank.r];
    const b: Vec2 = [wheel.x + out[0] * wheel.r, wheel.y + out[1] * wheel.r];
    const at = rail(a, b, out, 0.07, 0.93);
    for (const t of [0.12, 0.88]) p.add('bolt', Kit.at(Kit.hex(0.045, 0.2, 'z'), ...at(t, 0.1)));
    if (side > 0) continue;
    // Tensioner: a piston with oil pressure and a spring behind it
    const [x, y] = at(0.55, 0.12);
    p.add('satin', Kit.at(Kit.cyl(0.05, 0.14, 'x', 16), x - 0.05, y, z));
    p.add('steel', Kit.at(Kit.cyl(0.085, 0.16, 'x', 20), x - 0.19, y, z), Kit.at(Kit.hex(0.12, 0.07, 'x'), x - 0.29, y, z)); // prettier-ignore
  }
  rail([exhaust.x, exhaust.y + exhaust.r], [intake.x, intake.y + intake.r], [0, 1], 0.28, 0.72);
}
