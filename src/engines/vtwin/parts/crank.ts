import { Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { VTwinMoving } from '../moving';
import { dims } from '../dims';
import type { Part } from '../../../modeling/part';

/** Crankshaft and flywheels. */
export function crank(p: Part, moving: VTwinMoving): void {
  const r = dims.crankR;
  const spin = (moving.crank = p.addGroup());
  const fw = [];
  const steel = [];
  const dark = [];
  for (const f of [1, -1]) {
    const s = new Shape();
    s.absarc(0, 0, 0.86, 0, Math.PI * 2, false);
    for (const x of [-1, 1]) {
      Kit.hole(s, x * 0.5, 0.42, 0.15);
      Kit.hole(s, x * 0.62, 0.05, 0.1);
    }
    fw.push(Kit.at(Kit.ext(s, 0.27, { bevel: 0.02, curve: 40, crease: 0.5 }), 0, 0, f * 0.325));
    steel.push(
      Kit.at(Kit.ring(0.7, 0.8, 0.012, 'z', 64, 0.003), 0, 0, f * 0.462),
      Kit.at(Kit.cyl(0.21, 0.03, 'z', 36), 0, 0, f * 0.47),
      Kit.at(Kit.cyl(0.115, 0.04, 'z', 28), 0, r, f * 0.462),
    );
    dark.push(Kit.at(Kit.cyl(0.05, 0.05, 'z', 6), 0, r, f * 0.48));
    for (const x of [-0.22, 0, 0.22])
      dark.push(Kit.at(Kit.cyl(0.035, 0.006, 'z', 16, 0), x, -0.66 + Math.abs(x) * 0.12, f * 0.463));
  }
  steel.push(
    Kit.at(Kit.cyl(0.13, 0.4, 'z', 36), 0, r, 0),
    Kit.at(Kit.cyl(0.16, 0.36, 'z', 36), 0, 0, 0.63),
    Kit.at(Kit.cyl(0.13, 0.6, 'z', 32), 0, 0, 0.95),
    Kit.at(Kit.cyl(0.16, 0.42, 'z', 36), 0, 0, -0.66),
    Kit.at(Kit.cyl(0.11, 0.55, 'z', 28), 0, 0, -1.08),
  );
  for (let i = 0; i < 12; i++)
    steel.push(
      Kit.at(
        Kit.box(0.02, 0.018, 0.3, 0.004),
        Math.cos((i * Math.PI) / 6) * 0.112,
        Math.sin((i * Math.PI) / 6) * 0.112,
        -1.02,
        0,
        0,
        (i * Math.PI) / 6,
      ),
    );
  // Teeth for the crankshaft position sensor: 32 places, two of them empty
  for (let i = 0; i < 30; i++) {
    const a = (i * Math.PI) / 16;
    steel.push(Kit.at(Kit.box(0.045, 0.07, 0.02, 0.003), Math.cos(a) * 0.828, Math.sin(a) * 0.828, -0.466, 0, 0, a));
  }
  p.mesh('forged', fw, spin);
  p.mesh('steel', steel, spin);
  p.mesh('dark', dark, spin);
  p.mesh('satin', [Kit.at(Kit.gear(0.215, 20, 0.12, { bore: 0.12, depth: 0.035 }), 0, 0, 0.79)], spin);
  p.anchors.push([0, 0, 0.7], [0, 0, -0.7]);
}
