import type { Group } from 'three';
import { chainLinks, type ChainLoop, sprocket } from '../../../modeling/chain';
import { chainGuide, chainTensioner, guideBolt } from '../../../modeling/chain-guides';
import * as Kit from '../../../modeling/kit';
import type { Part } from '../../../modeling/part';
import { HP_RATIO, LOWER, OIL_DRIVE, OIL_TEETH, UPPER } from '../chain';
import type { M47Moving } from '../moving';

/** Three chains and their wheels, with two rails and three tensioners. */
export function chain(p: Part, moving: M47Moving): void {
  moving.timingWheels = [];
  const turning = ({ wheels }: ChainLoop, i: number, ratio: number): Group => {
    const spin = p.addGroup(wheels[i].x, wheels[i].y);
    moving.timingWheels.push({ spin, ratio });
    return spin;
  };
  const crank = turning(LOWER.loop, 0, 1);
  p.mesh('forged', [Kit.at(sprocket(LOWER.loop, 0, 0.16, false), 0, 0, LOWER.z), Kit.at(sprocket(OIL_DRIVE.loop, 1, 0.16, false), 0, 0, OIL_DRIVE.z)], crank); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.168, 0.2, 0.19, 'z', 30), 0, 0, 2.11)], crank);
  // Both wheels of the high-pressure pump are one piece on its shaft
  const pump = turning(LOWER.loop, 1, HP_RATIO);
  p.mesh('forged', [Kit.at(sprocket(LOWER.loop, 1, 0.07, true), 0, 0, LOWER.z), Kit.at(sprocket(UPPER.loop, 0, 0.07, false), 0, 0, UPPER.z)], pump); // prettier-ignore
  p.mesh('steel', [Kit.at(Kit.ring(0.07, 0.2, 0.13, 'z', 30), 0, 0, 2.23), Kit.at(Kit.cyl(0.11, 0.03, 'z', 24), 0, 0, 2.315)], pump); // prettier-ignore
  p.mesh('bolt', [Kit.at(Kit.hex(0.085, 0.07, 'z'), 0, 0, 2.36)], pump);
  const cam = turning(UPPER.loop, 1, 0.5);
  p.mesh('forged', [Kit.at(sprocket(UPPER.loop, 1, 0.08, true), 0, 0, UPPER.z)], cam);
  p.mesh('steel', [Kit.at(Kit.ring(0.05, 0.16, 0.05, 'z', 30), 0, 0, 2.31)], cam);
  p.mesh(
    'bolt',
    Kit.circle(4, 0.105).map(([x, y]) => Kit.at(Kit.hex(0.028, 0.035, 'z'), x, y, 2.35)),
    cam,
  );
  const wheel = turning(OIL_DRIVE.loop, 0, OIL_TEETH.crank / OIL_TEETH.pump);
  p.mesh('forged', [Kit.at(sprocket(OIL_DRIVE.loop, 0, 0.03, false), 0, 0, OIL_DRIVE.z)], wheel);
  p.mesh('bolt', [Kit.at(Kit.hex(0.055, 0.05, 'z'), 0, 0, OIL_DRIVE.z + 0.035)], wheel);
  moving.chains = {
    lower: chainLinks(p, LOWER.loop, [0]),
    upper: chainLinks(p, UPPER.loop, [0]),
    oil: chainLinks(p, OIL_DRIVE.loop, [0], 1),
  };
  guides(p);
  p.anchors.push([0, 0.2, LOWER.z], [0.95, 1.38, 2.3], [0.33, 3.59, 2.3]);
}

/** The runs to the right carry the pull. The tensioners press on the slack ones to the left. */
function guides(p: Part): void {
  for (const drive of [LOWER, UPPER]) {
    const tight = chainGuide(p, drive, [0, 1], 0.1, 0.9);
    for (const share of [0.18, 0.82]) guideBolt(p, tight(share, 0.1));
    const slack = chainGuide(p, drive, [1, 0], 0.1, 0.9);
    guideBolt(p, slack(0.15, 0.1));
    chainTensioner(p, slack(0.66, 0.12), drive === LOWER ? [-0.82, 0.57] : [-1, -0.25], 0.8);
  }
  const oil = chainGuide(p, OIL_DRIVE, [1, 0], 0.2, 0.75);
  p.add('steel', Kit.at(Kit.torus(0.04, 0.01, 'z', 18, 6), ...oil(0.5, 0.15)));
  p.add('bolt', Kit.at(Kit.cyl(0.028, 0.14, 'z', 10), ...oil(0.5, 0.15)));
}
