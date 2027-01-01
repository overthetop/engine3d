import type { BufferGeometry } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { TRAY } from '../layout';

/** Top wall of the inverter, and the middle of both plugs along Z. */
const Y = TRAY.y + TRAY.halfH;
const Z = TRAY.z + 0.36;
const HV = TRAY.x + 1.03;
const SIGNAL = TRAY.x - 0.86;

/** High-voltage socket of the inverter, screwed into its top wall. */
export function dcheader(p: Part): void {
  p.add('alu', Kit.at(Kit.box(0.6, 0.05, 0.34, 0.012), HV, Y + 0.03, Z));
  p.add('orange', Kit.at(Kit.box(0.44, 0.1, 0.22, 0.02), HV, Y + 0.09, Z));
  for (const dx of [-0.13, 0.13]) p.add('copper', Kit.at(Kit.box(0.1, 0.34, 0.03, 0.004), HV + dx, Y - 0.06, Z));
  for (const dx of [-0.26, 0.26])
    for (const dz of [-0.13, 0.13]) p.add('zinc', Kit.boltAt(0.02, 0.025, HV + dx, Y + 0.055, Z + dz));
  p.anchors.push([HV - 0.2, Y + 0.1, Z + 0.1]);
}

/** Plug with its lever, the two orange cables to the battery, and the bracket that holds them. */
export function hvcable(p: Part): void {
  p.add('orange', Kit.at(Kit.box(0.5, 0.2, 0.27, 0.03), HV, Y + 0.2, Z));
  for (const dx of [-0.262, 0.262]) p.add('black', Kit.at(Kit.box(0.02, 0.07, 0.3, 0.006), HV + dx, Y + 0.22, Z));
  p.add('black', Kit.at(Kit.box(0.54, 0.07, 0.025, 0.006), HV, Y + 0.22, Z - 0.155));
  p.add('red', Kit.at(Kit.box(0.09, 0.05, 0.03, 0.006), HV + 0.1, Y + 0.28, Z - 0.145));
  for (const [dx, reach] of [[-0.13, 0.62], [0.13, 0.38]] as const) cable(p, HV + dx, reach); // prettier-ignore
  p.add('black', Kit.at(Kit.box(0.07, 0.36, 0.05, 0.01), HV + 1.05, Y + 0.7, Z));
  p.anchors.push([HV, Y + 0.28, Z]);
}

/** Small plug for signals and 12 V, locked by a lever. */
export function signalplug(p: Part): void {
  p.add('black', Kit.at(Kit.box(0.42, 0.12, 0.24, 0.016), SIGNAL, Y + 0.06, Z));
  p.add('plastic', Kit.at(Kit.box(0.36, 0.18, 0.18, 0.014), SIGNAL, Y + 0.17, Z));
  p.add('filter', Kit.at(Kit.box(0.44, 0.07, 0.03, 0.008), SIGNAL, Y + 0.2, Z - 0.1)); // lever
  p.anchors.push([SIGNAL, Y + 0.2, Z]);
}

/** One cable: up, then away to the side, where its cut end shows screen, insulation and copper. */
function cable(p: Part, x: number, reach: number): void {
  const y = Y + 0.28 + reach;
  const end = HV + 1.55;
  p.add('black', Kit.at(Kit.cyl(0.098, 0.13, 'y', 28), x, Y + 0.32, Z));
  p.add('orange', Kit.tube([[x, Y + 0.27, Z], [x, y - 0.24, Z], [x + 0.07, y - 0.06, Z], [x + 0.26, y, Z], [end - 0.4, y, Z], [end, y, Z]], 0.072, 48, 18)); // prettier-ignore
  const along = (g: BufferGeometry, dx: number) => Kit.at(g, end + dx, y, Z);
  p.add('satin', along(Kit.cyl(0.06, 0.12, 'x', 24), 0.04));
  p.add('porcelain', along(Kit.cyl(0.05, 0.2, 'x', 24), 0.06));
  p.add('copper', along(Kit.cyl(0.038, 0.32, 'x', 20), 0.08));
}
