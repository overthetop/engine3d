import type { VTwinText } from '../../catalog';

export const valveDrive = {
  camshaft: {
    name: 'Camshaft',
    material: 'Hardened steel',
    what: 'One short shaft with four lobes and a large gear, in the gear chest on the right.',
    purpose:
      'It turns at half the speed of the crankshaft. Each lobe lifts one tappet, and through a pushrod one valve.',
    note: 'One camshaft low in the engine does the work that takes two or four in the cars here. Gears drive it, so no chain or belt can stretch.',
    wear: [
      ['Ticking that gets louder', 'a worn lobe.'],
      ['Whine from the gear chest', 'gears that do not match in size.'],
    ],
    service: [
      'S&S 640 camshaft: 265° of opening and 0.640 in (16.26 mm) of valve lift.',
      'Endplay: 0.005–0.015 in (0.127–0.381 mm), worn 0.016 in (0.406 mm) at most.',
    ],
  },
  cambearing: {
    name: 'Camshaft Bearing & Shims',
    material: 'Steel needles, bronze washer',
    what: 'A needle bearing deep in the gear chest, with a washer and a shim in front of it.',
    purpose:
      'It carries the inner end of the camshaft. The thickness of the shim sets how far the camshaft can move lengthwise.',
    note: 'The other end runs in a bronze bushing in the cover. You only find the right shim by measuring with the cover bolted on.',
    wear: [
      ['Needles in the oil', 'a broken bearing, strip the engine.'],
      ['Knock from the gear chest', 'too much endplay.'],
    ],
    service: [
      'Camshaft in the bushing of the cover: 0.0007–0.0020 in (0.018–0.051 mm), worn 0.0035 in (0.089 mm) at most.',
    ],
  },
  tappets: {
    name: 'Hydraulic Tappets',
    material: 'Hardened steel, rollers',
    what: 'Four small cylinders with a roller below, which ride on the camshaft.',
    purpose:
      'They pass the lift of the lobes to the pushrods. Oil inside takes up all play, so the valves never need adjusting.',
    note: 'Air-cooled cylinders grow a good deal as they warm up. The oil in the tappets makes up for that without any work.',
    wear: [
      ['Clatter for a few seconds at start', 'oil has drained out.'],
      ['Steady clatter', 'dirt inside, or a wrong pushrod length.'],
    ],
    service: ['Play in the guide: 0.0006–0.0017 in (0.015–0.043 mm), worn 0.0022 in (0.056 mm) at most.'],
  },
  tappetguides: {
    name: 'Tappet Guides',
    material: 'Machined aluminum',
    what: 'Two blocks on top of the gear chest, each with two bores.',
    purpose: 'They guide the tappets and keep them from turning, so that the rollers stay in line with the lobes.',
    note: 'Each block lies in line with its cylinder. Both can be changed without opening the crankcase.',
    wear: [
      ['Oil below the pushrod tubes', 'a leaking gasket.'],
      ['Worn roller on one side', 'a guide that is out of line.'],
    ],
    service: ['Bolts: 90–120 in-lb (10–14 Nm).'],
  },
  tappetscreen: {
    name: 'Tappet Oil Screen',
    material: 'Brass mesh',
    what: 'A small sieve in the oil feed of the tappets, below a slotted plug.',
    purpose: 'It stops dirt that would block the fine valves inside the tappets.',
    note: 'It is easy to forget, because it is hidden below a plain plug. On this engine it belongs to every second oil change.',
    wear: [
      ['Tappets clatter after an oil change', 'a blocked screen.'],
      ['Oil at the plug', 'an old O-ring.'],
    ],
    service: ['Check it every 2,500 miles and replace it every 5,000 miles.'],
  },
  pushrods: {
    name: 'Adjustable Pushrods',
    material: 'Steel tube with an adjuster',
    what: 'Four thin rods from the tappets up to the rocker arms. A screw at the lower end sets their length.',
    purpose: 'They carry the motion of the camshaft past the cylinders up to the heads.',
    note: 'They can be shortened until they come out with the rocker boxes still on. All four have a different length, and the front exhaust one is the longest.',
    wear: [
      ['Loose clatter after the work', 'a lock nut that came undone.'],
      ['Valve stays open, no compression', 'a pushrod that is too long.'],
    ],
    service: [
      'Work on a cold engine, one cylinder at a time, with that piston at top dead center of compression.',
      'With S&S HL2T tappets: lengthen it until it touches the piston of the tappet, then four turns more, so that the valve opens. Wait 20 to 30 minutes. Shorten until it just spins, then one more turn (6 flats).',
      'The thread has 32 turns per inch, so one turn is 0.031 in (0.787 mm). Lock nut: 90–120 in-lb (10–14 Nm).',
      'Do not turn the engine before both pushrods spin in your fingers.',
    ],
  },
  pushrodcovers: {
    name: 'Pushrod Tubes',
    material: 'Chromed steel',
    what: 'Four tubes around the pushrods, each in two halves that slide into each other.',
    purpose: 'They keep oil in, and lead it from the heads back to the gear chest.',
    note: 'Pull out the spring clip, and the upper half slides down. Then you can reach the adjuster of the pushrod.',
    wear: [
      ['Oil at the lower end', 'a hard O-ring.'],
      ['Tube rattles', 'a clip that sits wrong.'],
    ],
  },
  pinion: {
    name: 'Pinion Gear & Oil Pump Worm',
    material: 'Hardened steel',
    what: 'Two gears on the right shaft of the flywheels, held by one nut.',
    purpose: 'The large one turns the camshaft. The small one is a worm and turns the shaft of the oil pump.',
    note: 'Without this worm there is no oil. S&S stresses that its beveled end faces the flywheels.',
    wear: [
      ['Whine that follows engine speed', 'too little play between the gears.'],
      ['No oil pressure at all', 'a sheared key at the worm.'],
    ],
    service: ['Nut: 50 ft-lb (68 Nm), with threadlocker 272.'],
  },
  breather: {
    name: 'Breather Gear',
    material: 'Steel',
    what: 'A hollow gear with windows that turns at the speed of the crankshaft.',
    purpose:
      'It opens when the pistons come down and push air out, and closes when they go up. So little pressure builds up below them.',
    note: 'Both pistons move almost together, and push a whole liter of air out at each turn. In a car with four cylinders the air just moves from one to the next.',
    wear: [
      ['Oil leaks at many places', 'pressure in the crankcase.'],
      ['Oil in the air cleaner', 'a worn gear or a full tank.'],
    ],
    service: [
      'Endplay, set with the shim: 0.005–0.015 in (0.127–0.381 mm), worn 0.016 in (0.406 mm) at most.',
      'Play in the case: 0.0015–0.0030 in (0.038–0.076 mm), worn 0.0040 in (0.102 mm) at most.',
    ],
  },
  gearcover: {
    name: 'Gear Cover',
    material: 'Polished aluminum',
    what: 'The cover of the gear chest, with its cone and round lid on the right side.',
    purpose:
      'It carries the outer ends of the camshaft and of the pinion shaft in bronze bushings. Oil gets into the crankshaft through it.',
    note: 'Its cone once held the ignition points. With electronic injection it is empty, but it still gives this engine its face.',
    wear: [
      ['Falling oil pressure when hot', 'a worn bushing at the pinion shaft.'],
      ['Oil below the cover', 'a torn gasket.'],
    ],
    service: [
      'Screws: 100–120 in-lb (11–14 Nm).',
      'Pinion shaft in its bushing: 0.0010–0.0025 in (0.025–0.064 mm), worn 0.0035 in (0.089 mm) at most.',
    ],
  },
  covergasket: {
    name: 'Gear Cover Gasket',
    material: 'Coated sheet',
    what: 'The thin gasket between the gear chest and its cover.',
    purpose:
      'It seals the oil. Its thickness also counts for the play of camshaft and breather, so use the kind you measured with.',
    note: 'On the engines with a timing chain, the cover is often sealed with a bead of silicone. Here a loose particle could block the oil pump.',
    wear: [
      ['Oil at the lowest screw', 'a gasket that has shrunk.'],
      ['Camshaft binds after the work', 'a thinner gasket than before.'],
    ],
  },
} satisfies Partial<VTwinText['parts']>;
