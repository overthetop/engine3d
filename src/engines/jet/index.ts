import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { motion } from './motion';
import { alternator, generator, hydpump, lubeunit } from './parts/accessories';
import { bleed, bleedvalves } from './parts/bleed';
import { boosterblades, boostercase, boosterspool, boostervanes } from './parts/booster';
import { combcase, ps3line } from './parts/combcase';
import { dome, liner } from './parts/combustor';
import { bearing3, horizontalshaft, radialshaft, tgb } from './parts/drive';
import { ecu, exciters, ratingplug } from './parts/electrics';
import { fanblades, fandisk, platforms, shims, spacers } from './parts/fan';
import { fancase, fanlining } from './parts/fancase';
import { bearingsupport, fanshaft, frontbearings } from './parts/fanshaft';
import { frame, ogv, vbv } from './parts/frame';
import { igniters, manifold, nozzles } from './parts/fuel';
import { fuelfilter, fuelpump, hmu } from './parts/fuelpump';
import { chipdetectors, crankcover, gearbox, geartrain } from './parts/gearbox';
import { cdpseal, hpcblades, hpcdisk3, hpcfrontshaft, hpcspool12, hpcspool49 } from './parts/hpc';
import { fixedvanes, hpccase, variablevanes, vsvactuators } from './parts/hpccase';
import { hptblades, hptdisk, hptfrontseal, hptfrontshaft, hptrearshaft } from './parts/hpt';
import { hptinnerseal, hptnozzle, hptshroud } from './parts/hptnozzle';
import { bearing4, lptblades, lptdisks, lptshaft, lptsupport } from './parts/lpt';
import { clearancevalves, egtprobes, lptcase, lptcooling, lptnozzles } from './parts/lptcase';
import { oilcooler, oiltank } from './parts/oil';
import { bearing5, exhaustnozzle, mounts, plug, rearframe } from './parts/rear';
import { spinnerfront, spinnerrear } from './parts/spinner';
import { starter, startvalve } from './parts/starter';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'jet',
  accent: 0x4fc3ff,
  backdrop: { inner: '#223038', mid: '#141d24', outer: '#090e13' },
  view: [55, 13],
  mmPerUnit: dims.mmPerUnit,
  heroes: ['fanblades', 'hpcblades', 'liner', 'lptblades'],
  catalog,
  motion,
  parts: {
    spinnerfront,
    spinnerrear,
    fanblades,
    platforms,
    shims,
    spacers,
    fandisk,
    boosterspool,
    boosterblades,
    boostervanes,
    boostercase,
    fanshaft,
    frontbearings,
    bearingsupport,
    fancase,
    fanlining,
    frame,
    ogv,
    vbv,
    bearing3,
    radialshaft,
    tgb,
    horizontalshaft,
    gearbox,
    geartrain,
    crankcover,
    chipdetectors,
    generator,
    hydpump,
    alternator,
    lubeunit,
    starter,
    startvalve,
    oiltank,
    oilcooler,
    fuelpump,
    fuelfilter,
    hmu,
    manifold,
    nozzles,
    igniters,
    ecu,
    ratingplug,
    exciters,
    hpcfrontshaft,
    hpcspool12,
    hpcdisk3,
    hpcspool49,
    hpcblades,
    cdpseal,
    hpccase,
    variablevanes,
    vsvactuators,
    fixedvanes,
    bleed,
    bleedvalves,
    combcase,
    ps3line,
    liner,
    dome,
    hptnozzle,
    hptinnerseal,
    hptshroud,
    hptfrontshaft,
    hptfrontseal,
    hptdisk,
    hptblades,
    hptrearshaft,
    lptcase,
    lptnozzles,
    lptcooling,
    clearancevalves,
    egtprobes,
    lptshaft,
    lptsupport,
    lptdisks,
    lptblades,
    bearing4,
    rearframe,
    bearing5,
    exhaustnozzle,
    plug,
    mounts,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
