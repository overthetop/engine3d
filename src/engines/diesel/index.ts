import { buildHarness } from '../../modeling/harness/build';
import { fourStroke } from '../../motion/four-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { accessory } from './parts/accessory';
import { block } from './parts/block';
import { cams } from './parts/cams';
import { caps } from './parts/caps';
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
import { oilpump } from './parts/oilpump';
import { pan } from './parts/pan';
import { pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rods } from './parts/rods';
import { starter } from './parts/starter';
import { timing } from './parts/timing';
import { valves } from './parts/valves';
import { createPose } from './pose';
import { bore } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'diesel',
  accent: 0xf2a24b,
  backdrop: { inner: '#1c2638', mid: '#131a26', outer: '#0b0f17' },
  view: [52, 17],
  heroes: ['pistons', 'crank', 'injectors', 'intake'],
  catalog,
  motion: fourStroke(dims, bore),
  parts: {
    block,
    crank,
    caps,
    pistons,
    rings,
    rods,
    head,
    valves,
    cams,
    injectors,
    glow,
    intake,
    exhaust,
    timing,
    flywheel,
    pan,
    cover,
    gasket,
    accessory,
    hpump,
    egr,
    oilpump,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
