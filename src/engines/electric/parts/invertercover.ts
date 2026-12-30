import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { dims } from '../dims';
import { TRAY } from '../layout';
import { boltsUp } from '../shapes';
import { lidBolts } from './invertercase';

/** Lid of the inverter. It also keeps radio noise in. */
export function invertercover(p: Part): void {
  const { x, z0, z1 } = TRAY;
  const middle = (z0 + z1) / 2;
  const y = dims.trayY[1];
  const plate = (grow: number, r: number) => Kit.rect(2 * (x + grow), z1 - z0 + 2 * grow, r, 0, -middle);
  p.add('rubber', Kit.plan(plate(0.04, 0.12), y, y + 0.012, { bevel: 0 }));
  p.add('aluDark', Kit.plan(plate(0.075, 0.12), y + 0.01, y + 0.06, { bevel: 0.012 }));
  p.add('aluDark', Kit.plan(plate(-0.05, 0.14), y + 0.05, y + 0.11, { bevel: 0.025, round: 3 }));
  // Ribs pressed into the top, with a flat field for the warning sign
  for (let i = 0; i < 8; i++) {
    const z = z0 + 0.26 + i * 0.26;
    const short = i > 2 && i < 6;
    p.add('aluDark', Kit.at(Kit.box(short ? 0.72 : 1.66, 0.04, 0.06, 0.014), short ? -0.47 : 0, y + 0.115, z));
  }
  p.add('zinc', boltsUp(lidBolts, y + 0.06, 0.032));
  p.label(['HIGH', 'VOLTAGE'], 0.62, 0.42, [0.46, y + 0.113, z0 + 1.3, -Math.PI / 2, 0, 0], {
    background: '#e0a100',
    color: '#15130a',
    metalness: 0,
    roughness: 0.5,
  });
  // Vent that lets air through but no water
  p.add('black', Kit.at(Kit.cyl(0.07, 0.04, 'y', 28), -0.78, y + 0.13, z1 - 0.2));
  p.add('black', Kit.at(Kit.gear(0.055, 12, 0.03).rotateX(Math.PI / 2), -0.78, y + 0.16, z1 - 0.2));
  p.anchors.push([0.5, y + 0.11, 0.4], [-0.5, y + 0.11, -0.6]);
}
