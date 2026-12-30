import { type BufferGeometry, Group, Shape } from 'three';
import { RAD } from '../../../math';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import type { Vec2 } from '../../../types';
import { dims, GEARS } from '../dims';
import type { TankMoving } from '../moving';
import { BANKS, gearTurns, inBank, sideOf, timingGear, zsOf } from '../shapes';

/** Two hollow camshafts above each bank, with their bearings and gears. */
export function cams(p: Part, moving: TankMoving): void {
  moving.cams = [];
  for (const bank of BANKS) {
    const side = sideOf(bank);
    const zs = zsOf(bank);
    const middle = side * dims.stagger;
    const turns = gearTurns(bank);
    for (const exhaust of [false, true]) {
      const x = (exhaust ? side : -side) * dims.valveX;
      const spin = new Group();
      spin.position.set(x, dims.camY, 0);
      p.banks[bank].add(spin);
      p.mesh('lobe', lobes(bank, exhaust, zs), spin);
      p.mesh(
        'satin',
        [
          Kit.at(Kit.cyl(0.062, 6.5, 'z', 24), 0, 0, 0.35),
          ...bearings(middle).map((z) => Kit.at(Kit.cyl(0.085, 0.13, 'z', 24), 0, 0, z)),
        ],
        spin,
      );
      const turn = exhaust ? turns.exhaust : turns.intake;
      p.mesh('forged', [Kit.at(timingGear(GEARS.cam.r, GEARS.cam.teeth, 0.13, 0.05).rotateZ(turn + side * dims.bankDeg * RAD), 0, 0, GEARS.z[1])], spin); // prettier-ignore
      p.mesh('bolt', [Kit.at(Kit.hex(0.055, 0.05, 'z'), 0, 0, GEARS.z[1] + 0.09)], spin);
      moving.cams.push({ spin, ratio: -0.5 });
      for (const z of bearings(middle)) saddle(p, bank, x, z);
      p.anchors.push([...inBank(dims.camY, exhaust ? dims.valveX : -dims.valveX, side), zs[0]]);
    }
  }
}

const bearings = (middle: number) => [3, 2, 1, 0, -1, -2, -3].map((z) => middle + z * 0.97);

/** Lobes whose shape is the base circle plus the lift of the valve. */
function lobes(bank: 0 | 1, exhaust: boolean, zs: readonly number[]): BufferGeometry[] {
  const [open, close] = exhaust ? [dims.evoDeg, dims.evcDeg] : [dims.ivoDeg, dims.ivcDeg];
  const half = (close - open) / 4;
  const outline = Array.from({ length: 36 }, (_, i): Vec2 => {
    const a = (i / 36) * Math.PI * 2;
    const from = Math.min(a, Math.PI * 2 - a) / RAD; // degrees from the nose, on +X
    const lift = from < half ? dims.valveLift * Math.cos(((from / half) * Math.PI) / 2) ** 2 : 0;
    return [Math.cos(a) * (dims.camBase + lift), Math.sin(a) * (dims.camBase + lift)];
  });
  return zs.flatMap((z, i) => {
    const peak = (open + close) / 2 + dims.tdcOffset[bank * 6 + i];
    const down = -Math.PI / 2 + (peak / 2) * RAD;
    return [-1, 1].map((s) =>
      Kit.at(Kit.ext(Kit.poly(outline), 0.095, { bevel: 0.005 }).rotateZ(down), 0, 0, z + s * dims.valveZ),
    );
  });
}

/** A bearing block on the head with its cap and two bolts. */
function saddle(p: Part, bank: 0 | 1, x: number, z: number): void {
  const y = dims.camY;
  const lower = new Shape();
  lower.moveTo(-0.13, dims.headTopY + 0.004);
  lower.lineTo(0.13, dims.headTopY + 0.004);
  lower.lineTo(0.13, y);
  lower.lineTo(0.087, y);
  lower.absarc(0, y, 0.087, 0, -Math.PI, true);
  lower.lineTo(-0.13, y);
  const cap = new Shape();
  cap.moveTo(-0.13, y + 0.003);
  cap.lineTo(-0.087, y + 0.003);
  cap.absarc(0, y, 0.087, Math.PI, 0, true);
  cap.lineTo(0.13, y + 0.003);
  cap.lineTo(0.13, y + 0.05);
  cap.lineTo(0.08, y + 0.12);
  cap.lineTo(-0.08, y + 0.12);
  cap.lineTo(-0.13, y + 0.05);
  const options = { bevel: 0.006, curve: 6 };
  p.addBank(
    bank,
    'alu',
    Kit.at(Kit.ext(lower, 0.12, { bevel: 0, curve: 6 }), x, 0, z),
    Kit.at(Kit.ext(cap, 0.11, options), x, 0, z),
  );
  for (const s of [-1, 1]) p.addBank(bank, 'bolt', Kit.at(Kit.hex(0.02, 0.05), x + s * 0.108, y + 0.09, z));
}
