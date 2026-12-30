import { buildHarness } from '../../modeling/harness/build';
import { fourStroke } from '../../motion/four-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { camcover } from './parts/camcover';
import { cams } from './parts/cams';
import { cases } from './parts/cases';
import { crank } from './parts/crank';
import { cylinders } from './parts/cylinders';
import { exhaust } from './parts/exhaust';
import { fuel } from './parts/fuel';
import { gearbox } from './parts/gearbox';
import { heads } from './parts/heads';
import { ignition } from './parts/ignition';
import { oilpump } from './parts/oilpump';
import { pistons } from './parts/pistons';
import { primary } from './parts/primary';
import { primarycover } from './parts/primarycover';
import { rings } from './parts/rings';
import { rockercovers } from './parts/rockercovers';
import { rods } from './parts/rods';
import { starter } from './parts/starter';
import { valves } from './parts/valves';
import { createPose } from './pose';
import { bore } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'vtwin',
  accent: 0xff7a55,
  backdrop: { inner: '#2b2829', mid: '#1a191b', outer: '#0c0b0d' },
  view: [30, 13],
  heroes: ['cylinders', 'crank', 'ignition', 'gearbox'],
  bankDeg: dims.bankDeg,
  catalog,
  motion: fourStroke(dims, bore),
  parts: {
    cases,
    crank,
    rods,
    pistons,
    rings,
    cylinders,
    heads,
    valves,
    rockercovers,
    cams,
    camcover,
    oilpump,
    fuel,
    ignition,
    exhaust,
    primary,
    primarycover,
    gearbox,
    starter,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
