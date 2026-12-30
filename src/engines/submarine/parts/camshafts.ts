import { type BufferGeometry, Group, Shape } from 'three';
import { RAD, wrap } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, lower } from '../dims';
import type { Chain, SubmarineMoving } from '../moving';
import { onBothSides } from '../shapes';

const { camX, camY, camBase, chainZ, top, lead } = dims;
const SPROCKET_TEETH = 18;
const LINKS = 74;
/** The shorter run is the slope from a camshaft up to the crankshaft; all three sprockets are equal. */
const SLOPE = Math.hypot(camX, top - camY);
const STRAIGHT = 2 * SLOPE + 2 * camX;
const PITCH = STRAIGHT / (LINKS - SPROCKET_TEETH);
const RADIUS = (SPROCKET_TEETH * PITCH) / (Math.PI * 2);

/** How far a lobe lifts its tappet, 0 to 1, a number of degrees from its tip. */
export function lobe(degrees: number): number {
  const d = Math.abs(wrap(degrees + 180, 360) - 180);
  return d < 38 ? Math.cos((d / 38) * (Math.PI / 2)) ** 2 : 0;
}

/** Angle of a camshaft from the tip of a cylinder's lobe pointing down, in degrees. */
export const camAngle = (phase: number, cylinder: number): number =>
  phase - lower.tdcOffset[cylinder] + dims.injectionDeg - lead / 2;

const RISE = Math.atan2(top - camY, camX);
/** The chain counterclockwise from below the right camshaft: each wheel, where the chain meets it, and the run after it. */
const RUNS = [
  { x: camX, y: camY, from: -Math.PI / 2, wrapped: Math.PI - RISE, straight: SLOPE },
  { x: 0, y: top, from: Math.PI / 2 - RISE, wrapped: 2 * RISE, straight: SLOPE },
  { x: -camX, y: camY, from: Math.PI / 2 + RISE, wrapped: Math.PI - RISE, straight: 2 * camX },
];

/** Sprocket of one of the wheels, turned so that the rollers of the chain lie between its teeth. */
export function sprocket(wheel: 0 | 1 | 2, boreR: number): BufferGeometry {
  const before = RUNS.slice(0, wheel).reduce((sum, { wrapped, straight }) => sum + wrapped * RADIUS + straight, 0);
  const roller = RUNS[wheel].from - (before + PITCH / 2) / RADIUS;
  const gap = (0.86 / SPROCKET_TEETH) * Math.PI * 2;
  const wheelShape = Kit.gear(RADIUS + 0.012, SPROCKET_TEETH, 0.03, { bore: boreR, depth: 0.03, bevel: 0.003 });
  return Kit.at(wheelShape, 0, 0, chainZ, 0, 0, roller - gap);
}

/** One camshaft on each side, driven at crankshaft speed, and the tappets of the injection pumps. */
export function camshafts(p: Part, moving: SubmarineMoving): void {
  const spin = (bank: 0 | 1, x: number) => {
    const g = new Group();
    g.position.set(x, camY, 0);
    p.banks[bank].add(g);
    return g;
  };
  moving.camshafts = [spin(0, camX), spin(1, -camX)];
  onBothSides((side, bank) => {
    const g = moving.camshafts[bank];
    const lobes = dims.cylinders.map((z, i) => {
      const outline = new Shape();
      // Steps are fine on the flanks, and coarse on the round back
      for (let a = 0; a < 360; a += a < 40 || a >= 320 ? 5 : 20) {
        const r = camBase + dims.camLift * lobe(a);
        // At phase 0 the shaft stands at -lead, and each lobe still has to turn to its own angle
        const at = (a - 90 + camAngle(0, i) + lead) * RAD;
        const point: Vec2 = [Math.cos(at) * r, Math.sin(at) * r];
        if (a) outline.lineTo(...point);
        else outline.moveTo(...point);
      }
      return Kit.at(Kit.ext(outline, 0.07, { bevel: 0, crease: 0.5 }), 0, 0, z);
    });
    p.mesh('lobe', lobes, g);
    p.mesh('steel', [Kit.at(Kit.cyl(0.04, 6, 'z', 20), 0, 0, 1.15)], g);
    p.mesh(
      'satin',
      dims.mains.slice(0, 10).map((z) => Kit.at(Kit.cyl(0.056, 0.09, 'z', 16, 0), 0, 0, z)),
      g,
    );
    p.mesh('satin', [sprocket(bank ? 2 : 0, 0.04)], g);
    p.mesh('bolt', [Kit.at(Kit.hex(0.045, 0.04, 'z'), 0, 0, chainZ + 0.035)], g);
    // Caps that hold the bearings to the frame
    p.addBank(bank, 'aluDark', ...dims.mains.slice(0, 10).map((z) => Kit.at(Kit.ring(0.057, 0.085, 0.06, 'z', 18, 0), side * camX, camY, z))); // prettier-ignore
    p.anchors.push([side * camX, camY, 1.05]);
  });
  moving.tappets = p.instanced(
    {
      steel: [Kit.at(Kit.cyl(0.02, 0.036, 'z', 12, 0), 0, -0.02, 0)],
      satin: [Kit.at(Kit.cyl(0.032, 0.07, 'y', 12, 0), 0, -0.07, 0)],
    },
    dims.cylinders.length * 2,
  );
}

/** The timing chain. It belongs to the upper crankshaft, which drives it. */
export function timingChain(p: Part, moving: SubmarineMoving): void {
  const length = LINKS * PITCH;
  moving.chain = {
    links: LINKS,
    length,
    at: (distance) => {
      let s = wrap(distance, length);
      for (const [i, { x, y, from, wrapped, straight }] of RUNS.entries()) {
        const a = from + Math.min(s / RADIUS, wrapped);
        const beyond = Math.max(0, s - wrapped * RADIUS);
        if (beyond <= straight || i === RUNS.length - 1) {
          return [
            x + Math.cos(a) * RADIUS - Math.sin(a) * beyond,
            y + Math.sin(a) * RADIUS + Math.cos(a) * beyond,
            a + Math.PI / 2,
          ];
        }
        s = beyond - straight;
      }
      return [0, 0, 0];
    },
  } satisfies Chain;
  const strap = (z: number): BufferGeometry => {
    const s = new Shape();
    s.absarc(-PITCH / 2, 0, 0.021, Math.PI / 2, Math.PI * 1.5, false);
    s.absarc(PITCH / 2, 0, 0.021, -Math.PI / 2, Math.PI / 2, false);
    return Kit.at(Kit.ext(s, 0.006, { bevel: 0, curve: 2 }), 0, 0, z);
  };
  const roller = () =>
    Kit.at(
      Kit.lathe(
        [
          [0.015, -0.023],
          [0.015, 0.023],
        ],
        7,
        'z',
      ),
      -PITCH / 2,
      0,
      0,
    );
  moving.links = [
    p.instanced('satin', [strap(-0.024), strap(0.024), roller()], LINKS / 2),
    p.instanced('bolt', [strap(-0.032), strap(0.032), roller()], LINKS / 2),
  ];
}

/** Distance the chain travels per radian of the crankshaft. */
export const CHAIN_RADIUS = RADIUS;
