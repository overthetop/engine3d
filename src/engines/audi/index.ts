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
import { exhaust } from './parts/exhaust';
import { flywheel } from './parts/flywheel';
import { fuel } from './parts/fuel';
import { gasket } from './parts/gasket';
import { head } from './parts/head';
import { ignition } from './parts/ignition';
import { intake } from './parts/intake';
import { oilfilter } from './parts/oilfilter';
import { oilpump } from './parts/oilpump';
import { pan } from './parts/pan';
import { pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rods } from './parts/rods';
import { separator } from './parts/separator';
import { starter } from './parts/starter';
import { timingcase } from './parts/timingcase';
import { turbo } from './parts/turbo';
import { valves } from './parts/valves';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'audi',
  accent: 0xb9a2ff,
  backdrop: { inner: '#2c2647', mid: '#17132a', outer: '#0a0812' },
  view: [46, 18],
  heroes: ['turbo', 'balancers', 'cams', 'chain'],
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
    separator,
    ignition,
    fuel,
    intake,
    turbo,
    exhaust,
    chain,
    timingcase,
    cooling,
    accessory,
    oilpump,
    oilfilter,
    pan,
    flywheel,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  createPose,
  wiring,
});
