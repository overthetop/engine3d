import type { TankText } from '../../catalog';

export const camDrive = {
  camshafts: {
    name: 'Camshafts',
    material: 'Hardened steel, hollow',
    what: 'One long hollow shaft along the top of each bank, with twelve lobes and eight journals.',
    purpose:
      'Its lobes open the valves through the rocker arms. It turns at half the speed of the crankshaft, and brings oil to them from inside.',
    note: 'It is a single overhead camshaft for each bank, as in the small cars here. But it lies across six separate cylinders, and is made to bend a little with them.',
    wear: [
      ['Weak cylinder and ticking', 'a worn lobe.'],
      ['Valve timing off in a whole bank', 'an inclined shaft put in at the wrong splines.'],
    ],
    service: [
      'Journals, WP 0149: the large one at least 2.4960 in (63.40 mm), the seven small ones at least 1.3085 in (33.24 mm).',
      'Run-out at most 0.015 in (0.38 mm). Reject it if a lobe lifts less than 0.4140 in (10.52 mm).',
      'Check the valve timing after every repair here (WP 0035).',
    ],
  },
  cambearings: {
    name: 'Camshaft Bearings',
    material: 'Bronze, split',
    what: 'Two halves round the camshaft at every cylinder, one in the cylinder and one in the cover.',
    purpose: 'They carry the push of the valve springs, and take oil from the hollow shaft.',
    note: 'Because they are split, the camshaft lifts out as soon as the covers are off.',
    wear: [
      ['Oil pressure falls when warm', 'worn bearings let too much oil through.'],
      ['Marks on one journal', 'dirt below a shell.'],
    ],
    service: ['Inside diameter when fitted 1.3115–1.3135 in (33.31–33.36 mm), wear limit 1.3140 in (33.38 mm).'],
  },
  camsleeves: {
    name: 'Camshaft Sleeves & Flanges',
    material: 'Rubber, aluminum flanges',
    what: 'Five rubber sleeves round each camshaft, one in every gap between two cylinders.',
    purpose: 'They close the camshaft in where it leaves one rocker box and enters the next, so that no oil gets out.',
    note: 'Single cylinders grow when they get hot, and each on its own. Soft sleeves let them move and still seal.',
    wear: [
      ['Oil on the fins between two cylinders', 'a hard sleeve.'],
      ['Oil only after a repair', 'a flange tightened crookedly.'],
    ],
    service: ['The five sleeves of a bank are replaced each time the camshaft comes out (WP 0146).'],
  },
  draintubes: {
    name: 'Oil Drain Tubes',
    material: 'Steel tubes, rubber hoses',
    what: 'A tube along the outside of each bank, with a branch to every cylinder.',
    purpose: 'The oil from rocker arms and camshaft runs through it back to the oil pan.',
    note: 'In a one-piece block, holes in the metal do this. Twelve single cylinders need pipes outside.',
    wear: [
      ['Oil mist on the outside of the bank', 'a loose clamp.'],
      ['Smoke from one cylinder', 'a blocked branch that lets oil stand over the valves.'],
    ],
    service: ['Bolts, WP 0174: 275–300 in-lb (31–34 Nm).'],
  },
  camhousings: {
    name: 'Camshaft Gear Housings',
    material: 'Cast aluminum',
    what: 'A box at the rear of each bank, over the gears that drive the camshaft.',
    purpose: 'It holds the gears in mesh, and the end of the camshaft.',
    note: 'It sits behind cylinder 6, high above the gear chamber. An inclined shaft links the two.',
    wear: [
      ['Oil at the rear of a bank', 'a gasket or the tube of the inclined shaft.'],
      ['Growl at the top rear', 'a worn bearing.'],
    ],
    service: ['Screws, WP 0174: 400–450 in-lb (45–51 Nm).'],
  },
  camgears: {
    name: 'Camshaft Bevel Gears',
    material: 'Hardened steel',
    what: 'A pair of bevel gears at the rear of each camshaft.',
    purpose: 'They turn the drive from the inclined shaft into the camshaft, and slow it down.',
    note: 'Bevel gears pass the corner without a belt or a chain, and need no tensioner. But they must be set with care.',
    wear: [
      ['Singing from the top rear', 'wrong backlash.'],
      ['Chipped teeth', 'shims left out after a repair.'],
    ],
    service: ['Nuts of the gear on the camshaft, WP 0174: 275–325 in-lb (31–37 Nm).'],
  },
  quillshafts: {
    name: 'Inclined Drive Shafts',
    material: 'Steel, splined',
    what: 'Two thin shafts from the middle of the gear chamber up to the camshafts.',
    purpose: 'They carry the drive to both banks. Splines at each end let the cylinder heads grow.',
    note: 'The two ends have different numbers of splines. That gives a fine setting of the valve timing without cutting the gears.',
    wear: [
      ['Camshaft stands still', 'a broken shaft; the bank stops firing.'],
      ['Timing wrong after assembly', 'a shaft put in at the wrong splines.'],
    ],
    service: ['Splines: 24 on the inner end, 28 on the outer end.'],
  },
  accessoryshaft: {
    name: 'Accessory Shaft',
    material: 'Steel with bevel gears',
    what: 'A shaft above the crankshaft, along the floor of the V.',
    purpose: 'It takes the drive from the accessory gear to the camshafts, the fans and the injection pump.',
    note: 'One shaft does the work of the belts and chains in the other engines on this page.',
    wear: [
      ['Several drives fail at once', 'a broken shaft or gear.'],
      ['Backlash at the fan and at the pump', 'worn splines.'],
    ],
    service: ['Accessory drive housing: WP 0158. Its camshaft drive gears: WP 0159.'],
  },
  advance: {
    name: 'Injection Advance Unit',
    material: 'Steel, oil-operated',
    what: 'A unit on the accessory shaft that turns the gear of the injection pump a little ahead.',
    purpose:
      'Oil pressure on its vanes turns it as the speed rises, and the fuel comes earlier. So it has enough time to burn at every speed.',
    note: 'The car diesels here leave this to a computer. Here oil pressure does it alone.',
    wear: [
      ['Smoke and low power at high speed', 'an advance that sticks.'],
      ['Hard knock at idle', 'an advance that stays fully on.'],
    ],
    service: [
      'Injection starts 26° before top dead center at rest. Up to 11° more are reached at 1,850 rpm (WP 0003).',
      'The bearing cap belongs to its housing. Never swap it. Test: WP 0162.',
    ],
  },
  accessoryhousing: {
    name: 'Accessory Drive Housing',
    material: 'Cast aluminum',
    what: 'The cover on top of the gear chamber, at the rear of the V.',
    purpose: 'It carries the accessory shaft and the feet of the two inclined shafts.',
    note: 'It lifts out upward, and the crankshaft below can stay where it is.',
    wear: [
      ['Oil in the rear of the V', 'its gasket.'],
      ['Gears whine after a repair', 'a housing that is not seated.'],
    ],
    service: ['Nuts, WP 0174: 275–300 in-lb (31–34 Nm).'],
  },
} satisfies Partial<TankText['parts']>;
