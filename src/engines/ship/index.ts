import { buildHarness } from '../../modeling/harness/build';
import { crankAt } from '../../motion/crank';
import { twoStroke } from '../../motion/two-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims, MM_PER_UNIT } from './dims';
import { actuators } from './parts/actuators';
import { bedplate } from './parts/bedplate';
import { cages } from './parts/cages';
import { camshaft } from './parts/camshaft';
import { chain } from './parts/chain';
import { covers } from './parts/covers';
import { crank } from './parts/crank';
import { crossheads } from './parts/crossheads';
import { exhaust } from './parts/exhaust';
import { frame } from './parts/frame';
import { gallery } from './parts/gallery';
import { injectors } from './parts/injectors';
import { jacket } from './parts/jacket';
import { liners } from './parts/liners';
import { mains } from './parts/mains';
import { pistons } from './parts/pistons';
import { pumps } from './parts/pumps';
import { rods } from './parts/rods';
import { rotor } from './parts/rotor';
import { scavenge } from './parts/scavenge';
import { startair } from './parts/startair';
import { stuffing } from './parts/stuffing';
import { tierods } from './parts/tierods';
import { turbo } from './parts/turbo';
import { valves } from './parts/valves';
import { wheel } from './parts/wheel';
import { createPose } from './pose';
import { bore } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'ship',
  accent: 0x4fd3c4,
  backdrop: { inner: '#17303a', mid: '#0e1d25', outer: '#070f14' },
  view: [40, 14],
  mmPerUnit: MM_PER_UNIT,
  heroes: ['pistons', 'crossheads', 'valves', 'turbo'],
  catalog,
  motion: twoStroke(dims, {
    boreR: dims.boreR,
    bore,
    ends: (phase, cylinder) => [crankAt(dims, phase, cylinder).pin + dims.pinToCrown, dims.headY],
  }),
  parts: {
    frame,
    bedplate,
    crank,
    mains,
    rods,
    crossheads,
    pistons,
    stuffing,
    jacket,
    tierods,
    liners,
    covers,
    valves,
    cages,
    camshaft,
    actuators,
    pumps,
    injectors,
    startair,
    scavenge,
    exhaust,
    turbo,
    rotor,
    chain,
    wheel,
    gallery,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
