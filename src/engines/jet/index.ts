import { buildHarness } from '../../modeling/harness/build';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { dims } from './dims';
import { motion } from './motion';
import { bleed } from './parts/bleed';
import { booster, boostercase } from './parts/booster';
import { combcase } from './parts/combcase';
import { combustor } from './parts/combustor';
import { drive } from './parts/drive';
import { ecu } from './parts/ecu';
import { exhaust } from './parts/exhaust';
import { fan } from './parts/fan';
import { fancase } from './parts/fancase';
import { frame } from './parts/frame';
import { fuel } from './parts/fuel';
import { fuelpump } from './parts/fuelpump';
import { gearbox } from './parts/gearbox';
import { hpc } from './parts/hpc';
import { hpccase } from './parts/hpccase';
import { hpt } from './parts/hpt';
import { hptnozzle } from './parts/hptnozzle';
import { lpt } from './parts/lpt';
import { lptcase } from './parts/lptcase';
import { oil } from './parts/oil';
import { rearframe } from './parts/rearframe';
import { shaft } from './parts/shaft';
import { spinner } from './parts/spinner';
import { starter } from './parts/starter';
import { createPose } from './pose';
import { wiring } from './wiring';

export default defineEngine({
  id: 'jet',
  accent: 0x4fc3ff,
  backdrop: { inner: '#223038', mid: '#141d24', outer: '#090e13' },
  view: [55, 13],
  mmPerUnit: dims.mmPerUnit,
  heroes: ['fan', 'hpc', 'combustor', 'lpt'],
  catalog,
  motion,
  parts: {
    bleed,
    booster,
    combcase,
    combustor,
    drive,
    ecu,
    exhaust,
    fan,
    fancase,
    frame,
    fuel,
    fuelpump,
    gearbox,
    hpc,
    hpccase,
    hpt,
    hptnozzle,
    lpt,
    lptcase,
    oil,
    rearframe,
    shaft,
    spinner,
    starter,
    boostercase,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
