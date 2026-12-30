import { buildHarness } from '../../modeling/harness/build';
import { twoStroke } from '../../motion/two-stroke-motion';
import { defineEngine } from '../define';
import { catalog } from './catalog';
import { cycle, dims } from './dims';
import { block } from './parts/block';
import { blower, rotors } from './parts/blower';
import { camshafts } from './parts/camshafts';
import { coupling } from './parts/coupling';
import { covers } from './parts/covers';
import { crank, uppercrank } from './parts/crank';
import { exhaust } from './parts/exhaust';
import { gearcase } from './parts/gearcase';
import { armature, generator } from './parts/generator';
import { injectors } from './parts/injectors';
import { liners } from './parts/liners';
import { oilpump } from './parts/oilpump';
import { pan } from './parts/pan';
import { pistons, upperpistons } from './parts/pistons';
import { pumps } from './parts/pumps';
import { receiver } from './parts/receiver';
import { rods, upperrods } from './parts/rods';
import { startair } from './parts/startair';
import { topcover } from './parts/topcover';
import { verticaldrive } from './parts/verticaldrive';
import { waterpumps } from './parts/waterpumps';
import { createPose } from './pose';
import { bore, ends } from './shapes';
import { wiring } from './wiring';

export default defineEngine({
  id: 'submarine',
  accent: 0x4fc3d9,
  backdrop: { inner: '#17302f', mid: '#0e1d1f', outer: '#070f11' },
  view: [48, 14],
  mmPerUnit: 500,
  heroes: ['pistons', 'crank', 'verticaldrive', 'blower'],
  catalog,
  motion: twoStroke(cycle, { boreR: dims.boreR, bore, ends }),
  parts: {
    block,
    crank,
    uppercrank,
    rods,
    upperrods,
    pistons,
    upperpistons,
    liners,
    verticaldrive,
    coupling,
    armature,
    generator,
    blower,
    rotors,
    receiver,
    injectors,
    pumps,
    camshafts,
    exhaust,
    startair,
    covers,
    topcover,
    pan,
    gearcase,
    waterpumps,
    oilpump,
    harness: (p) => buildHarness(p, wiring),
  },
  wiring,
  createPose,
});
