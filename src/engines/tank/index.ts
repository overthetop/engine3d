import { buildHarness } from '../../modeling/harness/build';
import { fourStroke } from '../../motion/four-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { block } from './parts/block';
import { cams } from './parts/cams';
import { caps } from './parts/caps';
import { cooler } from './parts/cooler';
import { covers } from './parts/covers';
import { crank } from './parts/crank';
import { damper } from './parts/damper';
import { exhaust } from './parts/exhaust';
import { filters } from './parts/filters';
import { flywheel } from './parts/flywheel';
import { flywheelcase } from './parts/flywheelcase';
import { gears } from './parts/gears';
import { heads } from './parts/heads';
import { injectionpump } from './parts/injectionpump';
import { injectors } from './parts/injectors';
import { intake } from './parts/intake';
import { liners } from './parts/liners';
import { oilpump } from './parts/oilpump';
import { pan } from './parts/pan';
import { pistons } from './parts/pistons';
import { rings } from './parts/rings';
import { rods } from './parts/rods';
import { starter } from './parts/starter';
import { timingcase } from './parts/timingcase';
import { turbos } from './parts/turbos';
import { valves } from './parts/valves';
import { waterpumps } from './parts/waterpumps';
import { createPose } from './pose';
import { bore } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'tank',
  accent: 0xc3cf6a,
  backdrop: { inner: '#2a2d22', mid: '#1a1c16', outer: '#0c0d0a' },
  view: [36, 20],
  mmPerUnit: 200,
  heroes: ['pistons', 'crank', 'turbos', 'gears'],
  bankDeg: dims.bankDeg,
  catalog,
  motion: fourStroke(dims, bore),
  parts: {
    block,
    crank,
    caps,
    rods,
    pistons,
    rings,
    liners,
    heads,
    valves,
    cams,
    covers,
    gears,
    timingcase,
    damper,
    waterpumps,
    intake,
    cooler,
    injectionpump,
    injectors,
    turbos,
    exhaust,
    flywheel,
    flywheelcase,
    pan,
    oilpump,
    filters,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
