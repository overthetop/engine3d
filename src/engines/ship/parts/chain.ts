import { Group, Shape } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { chainDims, dims } from '../dims';
import type { ShipMoving } from '../moving';

const { z, teeth, r, pitch, links, strand } = chainDims;
const ROLLER = pitch * 0.3;

/** Chain drive of the camshaft: two equal wheels, a double roller chain and its guide bars. */
export function chain(p: Part, moving: ShipMoving): void {
  moving.chainWheels = [
    [0, 0, 0.36],
    [dims.camX, dims.camY, 0.1],
  ].map(([x, y, bore]) => {
    const spin = new Group();
    spin.position.set(x, y, 0);
    p.content.add(spin);
    const rows = [-0.045, 0.045].map((dz) => Kit.at(sprocket(bore + 0.002, bore < 0.2), 0, 0, z + dz));
    p.mesh('forged', rows, spin);
    p.mesh('satin', [Kit.at(Kit.ring(bore + 0.002, bore + (bore < 0.2 ? 0.07 : 0.005), 0.15, 'z', 32), 0, 0, z)], spin);
    return spin;
  });
  const link = (outer: boolean) => {
    const plate = Kit.ext(linkPlate(), 0.01, { bevel: 0, curve: 3 });
    const offsets = outer ? [-0.081, 0, 0.081] : [-0.069, -0.021, 0.021, 0.069];
    const pins = [0, pitch].map((x) => Kit.at(Kit.cyl(0.011, 0.176, 'z', 6, 0), x, 0, 0));
    const rollers = [0, pitch].flatMap((x) =>
      [-0.045, 0.045].map((dz) => Kit.at(Kit.cyl(ROLLER, 0.036, 'z', 8, 0), x, 0, dz)),
    );
    return p.instanced(
      {
        [outer ? 'satin' : 'forged']: offsets.map((dz) => Kit.at(plate.clone(), 0, 0, dz)),
        steel: outer ? pins : rollers,
      },
      links / 2,
    );
  };
  moving.chain = { inner: link(false), outer: link(true) };
  // Rubber-lined bars keep both straight runs from swinging
  const direction = Math.atan2(dims.camY, dims.camX);
  const length = strand * pitch * 0.62;
  for (const side of [1, -1]) {
    const away = r + ROLLER + 0.042;
    const place = [dims.camX / 2 - Math.sin(direction) * side * away, dims.camY / 2 + Math.cos(direction) * side * away, z, 0, 0, direction] as const; // prettier-ignore
    p.add('rubber', Kit.at(Kit.box(length, 0.03, 0.15, 0.006), ...place));
    const back = away + 0.03;
    p.add('forged', Kit.at(Kit.box(length, 0.03, 0.13, 0.006), dims.camX / 2 - Math.sin(direction) * side * back, dims.camY / 2 + Math.cos(direction) * side * back, z, 0, 0, direction)); // prettier-ignore
  }
  p.anchors.push([0, 0.4, z], [dims.camX, dims.camY, z]);
}

/** Wheel whose gaps hold the rollers. A gap is on +X, where the chain's joints are counted from. */
function sprocket(bore: number, spoked: boolean) {
  const s = new Shape();
  const step = (Math.PI * 2) / teeth;
  // The first joint lies at a right angle to the straight run
  const start = Math.atan2(dims.camY, dims.camX) + Math.PI / 2;
  for (let i = 0; i < teeth; i++) {
    const a = start + i * step;
    const [cx, cy] = [Math.cos(a) * r, Math.sin(a) * r];
    const seat = ROLLER + 0.002;
    // Roller seat, then the flank up to the tip
    for (let k = 0; k <= 3; k++) {
      const b = a + Math.PI - 1.2 + (k / 3) * 2.4;
      const point = [cx + Math.cos(b) * seat, cy + Math.sin(b) * seat] as const;
      if (i === 0 && k === 0) s.moveTo(...point);
      else s.lineTo(...point);
    }
    const tip = r + ROLLER * 0.9;
    s.lineTo(Math.cos(a + step * 0.44) * tip, Math.sin(a + step * 0.44) * tip);
    s.lineTo(Math.cos(a + step * 0.56) * tip, Math.sin(a + step * 0.56) * tip);
  }
  Kit.hole(s, 0, 0, bore);
  if (spoked) for (const [x, y] of Kit.circle(6, 0.26)) Kit.hole(s, x, y, 0.065);
  return Kit.ext(s, 0.03, { bevel: 0.004, curve: 10 });
}

/** Figure-eight side plate from one joint to the next. */
function linkPlate(): Shape {
  const s = new Shape();
  const h = pitch * 0.36;
  s.absarc(0, 0, h, Math.PI / 2, Math.PI * 1.5, false);
  s.quadraticCurveTo(pitch / 2, -h * 0.6, pitch, -h);
  s.absarc(pitch, 0, h, -Math.PI / 2, Math.PI / 2, false);
  s.quadraticCurveTo(pitch / 2, h * 0.6, 0, h);
  return s;
}
