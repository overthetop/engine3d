import { type BufferGeometry, Group } from 'three';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { chainDims, dims } from '../dims';
import type { ShipMoving } from '../moving';
import { type Cam, camOutline } from '../timing';

/** Camshaft with a cam for the exhaust valve and one for the fuel pump of each cylinder. */
export function camshaft(p: Part, moving: ShipMoving): void {
  const spin = (moving.camshaft = new Group());
  spin.position.set(dims.camX, dims.camY, 0);
  p.content.add(spin);
  const cams = (cam: Cam): BufferGeometry[] =>
    dims.bores.map((z, i) =>
      Kit.at(Kit.ext(Kit.poly(camOutline(cam, i)), 0.09, { bevel: 0.006, crease: 0.4 }), 0, 0, z + dims[cam].z),
    );
  p.mesh('lobe', [...cams('exhaustCam'), ...cams('fuelCam')], spin);
  p.mesh('satin', [Kit.at(Kit.cyl(0.09, 4.42, 'z', 28), 0, 0, 0.02)], spin);
  // Shrunk-on hubs of the cams, couplings between the sections, and the flange of the chain wheel
  const hubs = dims.bores.flatMap((z) =>
    [dims.exhaustCam.z, dims.fuelCam.z].map((dz) => Kit.at(Kit.cyl(0.118, 0.13, 'z', 18), 0, 0, z + dz)),
  );
  p.mesh('forged', [...hubs, Kit.at(Kit.cyl(0.17, 0.04, 'z', 28), 0, 0, chainDims.z + 0.16)], spin);
  p.mesh('bolt', Kit.circle(6, 0.135).map(([x, y]) => Kit.at(Kit.hex(0.018, 0.02, 'z'), x, y, chainDims.z + 0.19)), spin); // prettier-ignore
  for (const z of [1.7, -1.7]) p.anchors.push([dims.camX, dims.camY, z]);
}
