import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { motion } from './motion';
import { accessory } from './parts/accessory';
import { balancers } from './parts/balancers';
import { block } from './parts/block';
import { cams } from './parts/cams';
import { caps } from './parts/caps';
import { chain } from './parts/chain';
import { cooling } from './parts/cooling';
import { cover } from './parts/cover';
import { crank } from './parts/crank';
import { egr } from './parts/egr';
import { exhaust } from './parts/exhaust';
import { flywheel } from './parts/flywheel';
import { gasket } from './parts/gasket';
import { glow } from './parts/glow';
import { head } from './parts/head';
import { hpump } from './parts/hpump';
import { injectors } from './parts/injectors';
import { intake } from './parts/intake';
import { oilfilter } from './parts/oilfilter';
import { pan } from './parts/pan';
import { pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rods } from './parts/rods';
import { starter } from './parts/starter';
import { timingcase } from './parts/timingcase';
import { turbo } from './parts/turbo';
import { valves } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'm47',
  accent: 0xff9d86,
  backdrop: { inner: '#45302a', mid: '#221714', outer: '#0d0807' },
  view: [44, 20],
  heroes: ['turbo', 'balancers', 'chain', 'injectors'],
  catalog,
  motion,
  parts: {
    block,
    crank,
    caps,
    pistons,
    rings,
    rods,
    balancers,
    gasket,
    head,
    valves,
    cams,
    cover,
    injectors,
    hpump,
    glow,
    intake,
    egr,
    turbo,
    exhaust,
    chain,
    timingcase,
    cooling,
    accessory,
    oilfilter,
    pan,
    flywheel,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
