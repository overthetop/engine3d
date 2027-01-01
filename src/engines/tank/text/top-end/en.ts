import type { TankText } from '../../catalog';

export const topEnd = {
  basenuts: {
    name: 'Cylinder Base Nuts',
    material: 'Steel, plated',
    what: 'Eighteen nuts round the foot of every cylinder, 216 in all.',
    purpose: 'They press the cylinder onto the crankcase, and hold it there against the gas pressure.',
    note: 'Cylinder and head are one piece here, so these nuts do the work of the head bolts of a car engine.',
    wear: [
      ['Oil round the foot of a cylinder', 'loose nuts or a damaged seal.'],
      ['Broken stud', 'nuts tightened unevenly.'],
    ],
    service: [
      'Nuts, WP 0174: 840–860 in-lb (70–72 lb-ft, 95–97 Nm).',
      'When you loosen a nut that gives way below 70 lb-ft (95 Nm), replace its stud.',
    ],
  },
  cylinders: {
    name: 'Cylinders',
    material: 'Steel barrel, aluminum head and fins',
    what: 'Twelve single cylinders. Barrel, fins and head are joined for good into one piece.',
    purpose: 'The gas burns under its domed roof. The fins give the heat to the air that the fans press through them.',
    note: 'There is no head gasket that could leak, and no coolant. A bad cylinder is pulled and replaced, while the other eleven stay.',
    wear: [
      ['One cylinder stays cold', 'a faulty nozzle or valve.'],
      ['Broken fins', 'hard handling; too much lost area means a new cylinder.'],
    ],
    service: [
      'Bore 5.751–5.753 in (146.08–146.13 mm). Oversizes of 0.010, 0.020, 0.030 and 0.040 in (0.25, 0.51, 0.76 and 1.02 mm).',
      'Replace a cylinder that has lost more than 6.25 in² (40 cm²) of fins.',
    ],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Alloy steel',
    what: 'The larger valve of each cylinder, on the outside of the bank.',
    purpose: 'It opens to let the air in from the manifold, and seals while the fuel burns.',
    note: 'It has one intake valve per cylinder, where many car engines have two. Its wide lift of 0.460 in (11.7 mm) makes up for it.',
    wear: [
      ['Weak compression', 'a burned seat or a bent stem.'],
      ['Ticking from the cover', 'too much clearance.'],
    ],
    service: [
      'Opens 25° before top dead center, closes 55° after bottom dead center (WP 0003).',
      'Stem 0.4975–0.4980 in (12.64–12.65 mm), wear limit 0.4970 in (12.62 mm). Length 6.355–6.369 in (161.4–161.8 mm).',
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Heat-resistant steel',
    what: 'The smaller valve, on the side toward the V.',
    purpose: 'It lets the burned gas out into the manifold in the V. Most of its heat leaves through the seat.',
    note: 'Its stem is thicker than that of the intake valve, because it must lead away far more heat.',
    wear: [
      ['Hissing in the exhaust', 'a burned valve edge.'],
      ['Valve sticks when warm', 'carbon on the stem.'],
    ],
    service: [
      'Opens 45° before bottom dead center, closes 20° after top dead center (WP 0003).',
      'Stem 0.5570–0.5580 in (14.15–14.17 mm), wear limit 0.5565 in (14.14 mm). Length 7.010–7.024 in (178.1–178.4 mm).',
    ],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Spring steel',
    what: 'Three springs inside each other on each of the 24 valves.',
    purpose: 'They close the valve, and keep its rocker arm on the cam at every speed.',
    note: 'Three thin springs share the load, and do not swing at the same speed. If one breaks, the others hold the valve.',
    wear: [
      ['Misfire at high speed', 'a tired spring.'],
      ['Broken coil under the cover', 'an old spring; change all three.'],
    ],
    service: [
      'Turn the crankshaft until the springs are released before you take out the last four screws of a rocker cover.',
    ],
  },
  retainers: {
    name: 'Retainers & Locks',
    material: 'Hardened steel',
    what: 'A disk on top of the springs, and a cone of two halves that grips the stem.',
    purpose:
      'The locks wedge themselves into the groove of the stem. So the springs hold the valve with their own force.',
    note: 'It is the same idea as in every engine on this page, only made for three springs at once.',
    wear: [
      ['Valve drops into the cylinder', 'a lock that was not seated.'],
      ['Worn groove in the stem', 'a lock that moves.'],
    ],
    service: ['Valves, springs and locks: WP 0145.'],
  },
  rockerarms: {
    name: 'Rocker Arms',
    material: 'Forged steel, steel roller',
    what: 'Two arms in every rocker cover. One end has a roller on the cam, the other a screw on the valve.',
    purpose: 'They swing and turn the lift of the cam into the stroke of the valve.',
    note: 'The camshaft lies between the two valves, so one cam lobe works to each side without pushrods.',
    wear: [
      ['Loud ticking', 'a loose lock nut or a worn roller.'],
      ['Flat spot on the roller', 'a lack of oil.'],
    ],
    service: [
      'Play of the roller 0.0020–0.0030 in (0.051–0.076 mm), wear limit 0.0055 in (0.140 mm).',
      'Side play in the cover 0.006–0.014 in (0.15–0.36 mm), wear limit 0.020 in (0.51 mm).',
      'Lock nut of the adjusting screw, WP 0174: 200–225 in-lb (23–25 Nm).',
    ],
  },
  rockershafts: {
    name: 'Rocker Shafts',
    material: 'Hardened steel',
    what: 'A short shaft for every rocker arm, pushed into the cover from the side and closed with a plug.',
    purpose: 'The rocker arms swing on them. Oil comes through the hollow camshaft and the cover.',
    note: 'Each arm has its own shaft. So one can be changed without touching the next.',
    wear: [
      ['Oil at a plug', 'a missing or hard sealing ring.'],
      ['Arm with a lot of play', 'a worn sleeve.'],
    ],
    service: ['Sleeve in the rocker arm 0.7495–0.7505 in (19.04–19.06 mm), wear limit 0.7520 in (19.10 mm).'],
  },
  rockercovers: {
    name: 'Rocker Covers',
    material: 'Cast aluminum',
    what: 'Twelve covers that close the top of each cylinder, and carry the rocker arms and half of each camshaft bearing.',
    purpose: 'They hold the rocker shafts in place and the oil inside. The injector passes through the middle.',
    note: 'In a car the cover is a thin lid. Here it takes the full load of the valves, so its screws need the right torque.',
    wear: [
      ['Oil on the hot fins', 'a hard gasket.'],
      ['Camshaft turns heavily after a repair', 'a cover tightened crookedly.'],
    ],
    service: [
      'Screws, WP 0174: 150–175 in-lb (17–20 Nm), but 275–325 in-lb (31–37 Nm) beside the camshaft bearings.',
      'Cover and cylinder are bored together. Keep them as a pair.',
    ],
  },
  adjustcovers: {
    name: 'Adjusting Covers',
    material: 'Aluminum',
    what: 'Two small lids on each rocker cover, 24 in all.',
    purpose:
      'Behind them are the adjusting screws of the valves. Through the openings the clearance can be measured and set, with the rocker covers in place.',
    note: 'The car engines here have hydraulic tappets and no adjusting. This engine is set by hand.',
    wear: [
      ['Oil at a lid', 'a damaged gasket.'],
      ['Valves tick after a service', 'clearance set on a warm engine.'],
    ],
    service: [
      'Clearance on a cold engine: intake 0.010 in (0.25 mm), exhaust 0.025 in (0.64 mm). Procedure: WP 0034.',
      'Screws of the lids, WP 0174: 150–175 in-lb (17–20 Nm).',
    ],
  },
} satisfies Partial<TankText['parts']>;
