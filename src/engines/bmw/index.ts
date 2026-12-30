import { defineEngine } from '../define';
import { buildHarness } from '../../modeling/harness/build';
import { catalog } from './catalog';
import { motion } from './motion';
import { accessory } from './parts/accessory';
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
import { funnels } from './parts/funnels';
import { gasket } from './parts/gasket';
import { head } from './parts/head';
import { ignition } from './parts/ignition';
import { oilfilter } from './parts/oilfilter';
import { oilpump } from './parts/oilpump';
import { pan } from './parts/pan';
import { pistons } from './parts/pistons';
import { plenum } from './parts/plenum';
import { rings } from './parts/rings';
import { rods } from './parts/rods';
import { starter } from './parts/starter';
import { throttles } from './parts/throttles';
import { timingcase } from './parts/timingcase';
import { valves } from './parts/valves';
import { vanos } from './parts/vanos';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'bmw',
  accent: 0x5b9dff,
  backdrop: { inner: '#1b2a4a', mid: '#101a30', outer: '#070b16' },
  view: [48, 18],
  heroes: ['throttles', 'crank', 'chain', 'exhaust'],
  catalog,
  motion,
  parts: {
    block,
    crank,
    caps,
    pistons,
    rings,
    rods,
    gasket,
    head,
    valves,
    cams,
    cover,
    ignition,
    fuel,
    throttles,
    funnels,
    plenum,
    exhaust,
    chain,
    timingcase,
    vanos,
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
