import type { TankText } from '../../catalog';

export const bottomEnd = {
  crankcase: {
    name: 'Crankcase',
    material: 'Cast aluminum',
    what: 'One light casting with seven bearing walls. Everything else is bolted to it, and the twelve cylinders stand on its two sloping decks.',
    purpose:
      'It holds the crankshaft against the push of the pistons, and carries the cylinders, the fans and the gear train. An oil gallery runs along its side to the main bearings.',
    note: 'It has no cylinders and no water jackets, unlike the blocks of the car engines here. A damaged cylinder is changed alone, and the crankcase stays in place.',
    wear: [
      ['Oil at the split line of the pan', 'a tired gasket or a loose nut.'],
      ['Stud pulled out of the metal', 'a thread in aluminum that was overtightened.'],
    ],
    service: ['Crankcase repair: WP 0137. Main bearing inspection: WP 0138.'],
  },
  maincaps: {
    name: 'Main Bearing Caps',
    material: 'Forged aluminum',
    what: 'Seven caps below the crankshaft, each on four studs, and tied to both walls of the crankcase.',
    purpose: 'They hold the crankshaft up in the crankcase. Each power stroke pulls at the cap next to it.',
    note: 'The caps are marked 1 to 7 from front to rear. They are bored together with the crankcase, so none fits in the place of another.',
    wear: [
      ['Falling oil pressure when warm', 'bearings worn more than the limit.'],
      ['Deep knock under load', 'a loose cap or a damaged shell.'],
    ],
    service: [
      'Stud nuts, WP 0174: first 500, then 700–825 in-lb (79–93 Nm), with a stretch of 0.019–0.022 in (0.48–0.56 mm), never above 0.024 in (0.61 mm).',
      'Never retighten one nut alone. Loosen and tighten the whole cap again.',
    ],
  },
  tierods: {
    name: 'Cross Tie Rods',
    material: 'High-strength steel',
    what: 'Fourteen long rods that go straight across the crankcase, two through each main bearing cap.',
    purpose:
      'They keep the two walls of the crankcase from spreading when the cylinders pull at them, and hold the caps sideways.',
    note: 'With the V open below the crankshaft, the walls would move. Large truck engines use short side bolts for the same job.',
    wear: [
      ['Oil at the nuts on the outside', 'a flattened sealing washer.'],
      ['Marks between cap and crankcase', 'rods that have lost their tension.'],
    ],
    service: ['Nuts, WP 0174: 640 in-lb (53 lb-ft, 72 Nm), after the caps are tight.'],
  },
  mainbearings: {
    name: 'Main Bearings',
    material: 'Steel shells, lined',
    what: 'Fourteen half shells round the seven journals. The pair in the middle has collars.',
    purpose:
      'Pumped oil floats the crankshaft in them. The collars in the middle, at bearing 4, keep it from moving to front or rear.',
    note: 'Plain bearings like these carry sudden loads better than balls or rollers, as long as the oil pressure holds.',
    wear: [
      ['Low oil pressure at idle', 'shells worn past the limit.'],
      ['Crankshaft moves to front and rear', 'worn collars at bearing 4.'],
    ],
    service: [
      'Inside diameter when fitted, WP 0139: 4.2520–4.2539 in (108.00–108.05 mm), wear limit 4.2549 in (108.07 mm).',
      'End play of the crankshaft: 0.007–0.015 in in WP 0003, but 0.011–0.019 in in WP 0139. Check the current manual.',
    ],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel',
    what: 'A shaft with six throws on seven journals. Two rods share each throw, one from either bank.',
    purpose:
      'It turns the push of twelve pistons into rotation. Counterweights balance the throws, and drilled passages take oil to the rods.',
    note: 'With 90° between the banks, the power strokes follow after 30° and 90° in turn. It turns clockwise, seen from the front.',
    wear: [
      ['Scored crankpins', 'dirty oil or a lack of it.'],
      ['Vibration at one speed', 'a failed damper, or bent shaft.'],
    ],
    service: [
      'Crankpins 3.7495–3.7505 in (95.24–95.26 mm), main journals 4.2495–4.2505 in (107.94–107.96 mm), WP 0139.',
      'Run-out at most 0.025 in (0.64 mm).',
      'Before lifting it out, turn it until the counterweights of throws 1 and 6 point up.',
    ],
  },
  damper: {
    name: 'Vibration Damper',
    material: 'Steel ring in silicone oil',
    what: 'A closed ring-shaped housing on the front of the crankshaft, with a heavy ring floating in thick oil inside.',
    purpose:
      'Each power stroke twists the long crankshaft a little. The ring lags behind, and the oil turns that swing into heat.',
    note: 'A rubber damper, as in the car engines here, ages. This one fails when its housing is dented or leaks.',
    wear: [
      ['Broken crankshaft or gear teeth', 'a damper that no longer works.'],
      ['Oil film on the damper itself', 'a leaking housing.'],
    ],
    service: [
      'Screws, WP 0174: 975–1,025 in-lb (110–116 Nm).',
      'Never pry or hit the damper. A dent stops the ring inside, and the damper must be replaced.',
    ],
  },
  accessorygear: {
    name: 'Accessory Drive Gear',
    material: 'Hardened steel',
    what: 'The large gear on the rear of the crankshaft, inside the gear chamber.',
    purpose:
      'It turns everything else: the camshafts, fans and injection pump above it, the generator on the right, the starter gear on the left, and the oil pump below.',
    note: 'The crankshaft needs no belt or chain. A failed tooth here stops the whole engine, so its backlash is measured at each overhaul.',
    wear: [
      ['Whine that follows the engine speed', 'worn teeth or too much backlash.'],
      ['Steel chips in the oil pan', 'a broken tooth.'],
    ],
    service: [
      'Backlash 0.004–0.009 in (0.10–0.23 mm), wear limit 0.012 in (0.30 mm).',
      'Torque: WP 0174 gives 400–450 in-lb, WP 0141 gives 52 lb-ft for the 12 screws. Check the current manual.',
    ],
  },
  oilseal: {
    name: 'Rear Oil Seal & Housing',
    material: 'Aluminum, rubber lip',
    what: 'Two halves that close the gear chamber round the end of the crankshaft, with the seal between them.',
    purpose: 'It keeps the oil in the engine, where the crankshaft leaves to the transmission.',
    note: 'The housing is split, so it can be fitted after the crankshaft is in place.',
    wear: [
      ['Oil between engine and transmission', 'a hardened lip.'],
      ['New seal leaks at once', 'a groove in the running surface.'],
    ],
    service: ['Oil seal housing: WP 0136.'],
  },
  flywheel: {
    name: 'Flywheel',
    material: 'Forged steel',
    what: 'A heavy disk at the rear of the crankshaft, with the timing marks on its rim.',
    purpose: 'It evens out the turning between the power strokes, and passes the torque to the transmission.',
    note: 'Here the starter does not turn a ring on the flywheel, as in a car. It has a gear of its own in the gear chamber.',
    wear: [
      ['Vibration after a repair', 'run-out above the limit.'],
      ['Clatter when coupling', 'worn splines or loose screws.'],
    ],
    service: [
      'The nine screws, WP 0174: 1,300–1,350 in-lb (147–153 Nm). Run-out at most 0.015 in (0.38 mm).',
      'The mark “1R INJ PORT CLOSE” shows where the injection for cylinder 1R starts.',
    ],
  },
  adapter: {
    name: 'Flywheel Adapter',
    material: 'Cast aluminum',
    what: 'The ring-shaped housing behind the gear chamber, round the flywheel.',
    purpose:
      'It closes the rear of the engine and carries the transmission. Engine and transmission leave the tank as one piece.',
    note: 'It also holds the adapters of the starter and generator, so both come off first.',
    wear: [
      ['Oil at its lower edge', 'the seal of the crankshaft or the gasket.'],
      ['Cracks round a bolt hole', 'an engine that was set down hard.'],
    ],
    service: ['Flywheel, adapter and seal come off after the cylinders and before the crankshaft (WP 0178).'],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, I-section',
    what: 'Twelve rods of the same kind. The two on each throw sit side by side.',
    purpose: 'They pass the push of the pistons to the crankshaft. Oil goes up through them to the piston pin.',
    note: 'The rods of the right bank sit toward the damper, and those of the left toward the flywheel. So the left bank stands a little farther back.',
    wear: [
      ['Knock that grows with load', 'a worn rod bearing.'],
      ['Bent rod', 'water or fuel in the cylinder while starting.'],
    ],
    service: [
      'Nuts, WP 0174: 100–150, then 600–650, then 1,250–1,300 in-lb (141–147 Nm).',
      'Side clearance 0.009–0.017 in (0.23–0.43 mm), wear limit 0.020 in (0.51 mm).',
      'The numbers on rod and cap face the oil pan. Never swap caps.',
    ],
  },
  rodbearings: {
    name: 'Rod Bearings',
    material: 'Steel shells, lined',
    what: 'Two half shells of steel and copper-lead in the big end of every rod.',
    purpose: 'Each pair carries the full push of its piston, on an oil film thinner than a hair.',
    note: 'They can be changed from below, with the oil pan and the baffle off. The crankshaft stays in.',
    wear: [
      ['Bright metal in the oil filter', 'a bearing that breaks up.'],
      ['Light knock at idle', 'too much clearance.'],
    ],
    service: [
      'Inside diameter when fitted, WP 0135: 3.7525–3.7540 in (95.31–95.35 mm), wear limit 3.7550 in (95.38 mm).',
    ],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Hardened steel, hollow',
    what: 'Short thick tubes that join piston and rod, with a retaining ring at both ends.',
    purpose: 'They pass the gas force from the piston to the rod, while the two swing against each other.',
    note: 'The pin is free to turn in both. That spreads the wear evenly over its surface.',
    wear: [
      ['Sharp double knock at idle', 'a worn bushing in the rod.'],
      ['Grooves in the cylinder', 'a retaining ring that came out.'],
    ],
    service: [
      'Bore in the piston 2.1268–2.1270 in (54.02–54.03 mm), wear limit 2.1280 in (54.05 mm).',
      'Bushing in the rod 2.1275–2.1277 in (54.04 mm).',
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Aluminum alloy',
    what: 'Twelve pistons with a domed crown, and a shallow bowl in its middle where the fuel burns.',
    purpose:
      'They squeeze the air to a sixteenth, until it is hot enough to light the fuel, and take the push of the burning gas. Oil from below cools them.',
    note: 'The dome follows the round roof of the cylinder. Most diesels here have a flat crown and a flat roof.',
    wear: [
      ['Blue smoke', 'worn rings, or a scored skirt.'],
      ['Hole in the crown', 'a nozzle that drips.'],
    ],
    service: [
      'Skirt 5.7410–5.7420 in (145.82–145.85 mm), wear limit 5.7380 in (145.75 mm).',
      'The arrow on the pin boss points to the exhaust side, which faces the V.',
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Cast iron, plated',
    what: 'Three compression rings and one oil ring on each piston. A spring behind the oil ring presses it out.',
    purpose:
      'The upper rings keep the gas above the piston. The lowest one scrapes the oil off, so that only a film stays.',
    note: 'The cars here have two compression rings. A third one helps a large cylinder to start in the cold.',
    wear: [
      ['Oil use and blue smoke', 'worn or stuck rings.'],
      ['Pressure in the crankcase', 'gas that blows past them.'],
    ],
    service: [
      'Gaps, WP 0135: compression rings 0.025–0.035 in (0.64–0.89 mm), oil ring 0.035–0.045 in (0.89–1.14 mm).',
      'Side clearance: second ring 0.0055–0.0075, third 0.0045–0.0065, oil ring 0.0015–0.0035 in (0.14–0.19, 0.11–0.17 and 0.04–0.09 mm).',
    ],
  },
  sprayers: {
    name: 'Piston Oil Sprayers',
    material: 'Steel tubes',
    what: 'Small nozzles in the crankcase, one below each cylinder.',
    purpose: 'Each throws a jet of oil at the underside of its piston, which takes away heat that air alone could not.',
    note: 'A blocked sprayer gives no warning on a gauge. The piston above it simply gets too hot.',
    wear: [
      ['One piston seizes, the others are fine', 'a blocked or bent sprayer.'],
      ['Oil pressure a little low', 'a sprayer that came loose.'],
    ],
    service: ['Screws, WP 0174: 125–150 in-lb (14–17 Nm). Blow each one through before you fit it.'],
  },
} satisfies Partial<TankText['parts']>;
