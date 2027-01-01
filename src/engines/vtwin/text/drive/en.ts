import type { VTwinText } from '../../catalog';

export const drive = {
  stator: {
    name: 'Alternator Coils',
    material: 'Copper wire on iron',
    what: 'A ring of coils, bolted to the left crankcase half.',
    purpose:
      'The magnets around it turn, and the coils make alternating current. A regulator turns it into 14 volts for the battery.',
    note: 'Nothing touches anything else, so nothing wears. In the cars here a belt drives the alternator, and here it sits right on the crankshaft.',
    wear: [
      ['Battery goes flat', 'a burned coil, or a bad plug at the crankcase.'],
      ['Oil at the plug', 'a leaking seal.'],
    ],
  },
  rotor: {
    name: 'Alternator Rotor',
    material: 'Steel with magnets',
    what: 'A steel cup with ten magnets on the left end of the crankshaft.',
    purpose: 'It turns around the coils, and its own weight also helps the flywheels to run smoothly.',
    note: 'The magnets are strong enough to pull a tool out of your hand. So S&S lists the spacer that the larger 45 A alternator needs behind it.',
    wear: [
      ['Scraping noise', 'a loose magnet.'],
      ['Little current', 'magnets that got too hot.'],
    ],
    service: ['A 45 A alternator needs the S&S spacer 31-4033, 0.325 in (8.25 mm) thick.'],
  },
  compensator: {
    name: 'Engine Sprocket & Spring',
    material: 'Steel',
    what: 'The sprocket of the primary chain, with stacked spring washers and a large nut.',
    purpose: 'Its springs give way a little at each power stroke. So the chain feels a softer pull.',
    note: 'The engine pushes twice in two turns, and with long gaps. Without the springs, every push would hit chain and gearbox.',
    wear: [
      ['Knock on the drive side at idle', 'tired springs.'],
      ['Loud bang at the start', 'a loose nut.'],
    ],
  },
  primarychain: {
    name: 'Primary Chain',
    material: 'Steel, two rows',
    what: 'A double chain that runs in oil from the engine to the clutch.',
    purpose: 'It brings the power to the clutch, and slows it down in the ratio 24 to 37 in this model.',
    note: 'In the cars here, the gearbox sits right on the crankshaft. Here it is a separate unit behind the engine, and this chain joins them.',
    wear: [
      ['Clatter from the left cover', 'a loose chain.'],
      ['Jerks when you open the throttle', 'an uneven, worn chain.'],
    ],
    service: ['S&S asks that engine sprocket and clutch line up within 0.030 in (0.762 mm).'],
  },
  chainshoe: {
    name: 'Chain Adjuster Shoe',
    material: 'Plastic on steel',
    what: 'A plastic shoe below the upper run of the chain, on a plate with one bolt.',
    purpose: 'It keeps the chain from swinging. As the chain wears, the shoe is moved up.',
    note: 'The timing chains of the cars have tensioners that follow by themselves. This one waits for the mechanic.',
    wear: [
      ['Chain hits the cover', 'a worn shoe.'],
      ['Chain hums', 'set too tight.'],
    ],
  },
  clutch: {
    name: 'Clutch Basket',
    material: 'Steel',
    what: 'A large wheel with teeth for the chain, a ring for the starter and twelve fingers.',
    purpose: 'The chain turns it all the time. Its fingers take the lined plates along.',
    note: 'It also carries the teeth in which the starter bites. A car has them on the flywheel.',
    wear: [
      ['Grabbing clutch', 'notches in the fingers.'],
      ['Crunching at the start', 'worn teeth on the ring.'],
    ],
  },
  clutchplates: {
    name: 'Clutch Plates',
    material: 'Steel and friction lining',
    what: 'Seven lined plates and seven plain ones in turns, pressed together by a disc spring.',
    purpose:
      'Pressed together, they pass the power to the gearbox. When you pull the lever, they come apart and run in oil.',
    note: 'One plate is enough for a car, because it is much larger. Many small ones do the same in less space.',
    wear: [
      ['Engine revs up but the bike does not', 'worn linings.'],
      ['Hard to find neutral', 'warped plates.'],
    ],
  },
  innerprimary: {
    name: 'Inner Primary Housing',
    material: 'Cast aluminum',
    what: 'The housing behind the primary chain. It is bolted to the engine and to the gearbox.',
    purpose: 'It holds the two at the right distance, and keeps the oil of the chain.',
    note: 'If its bolts are tightened while engine and gearbox do not line up, something must bend. So fit it first, and tighten their feet last.',
    wear: [
      ['Bolts break again and again', 'engine and gearbox out of line.'],
      ['Oil between engine and housing', 'a torn seal.'],
    ],
  },
  primarycover: {
    name: 'Primary Cover',
    material: 'Polished aluminum',
    what: 'The long cover on the left side, with a round lid over the clutch.',
    purpose: 'It closes the primary drive. Through the lids you can set clutch and chain without taking off the cover.',
    note: 'It is the widest part on the left. After a fall, look for cracks here first.',
    wear: [
      ['Oil at the lower edge', 'an old gasket.'],
      ['Scraping noise', 'a dent that touches the chain.'],
    ],
  },
  gearcase: {
    name: 'Gearbox Housing',
    material: 'Cast aluminum',
    what: 'The separate gearbox of the motorcycle, behind the engine.',
    purpose: 'It carries the shafts in ball bearings, and takes the pull of chain and belt.',
    note: 'It is not part of the S&S engine, and is shown here only to make the drive clear. Its shape is an example.',
    wear: [
      ['Oil below the gearbox', 'a leaking shaft seal.'],
      ['Jumps out of gear', 'worn dogs or forks.'],
    ],
  },
  gears: {
    name: 'Gears & Shafts',
    material: 'Hardened steel',
    what: 'Two shafts with five pairs of gears, and a drum that moves the forks.',
    purpose: 'The pairs turn all the time. A fork joins one of them to its shaft, and that sets the ratio.',
    note: 'The rider works the drum by foot, one step at a time. So a gear cannot be skipped, as it can in a car.',
    wear: [
      ['Gear jumps out under load', 'rounded dogs.'],
      ['Howling in one gear', 'pitted teeth.'],
    ],
  },
  pulley: {
    name: 'Drive Pulley',
    material: 'Steel, black',
    what: 'The toothed wheel for the belt to the rear wheel.',
    purpose: 'It sits behind the clutch, and passes the power on to the belt.',
    note: 'The belt needs no oil and runs quietly. To change it, the whole primary drive must come off, because the pulley sits behind it.',
    wear: [
      ['Squeaking and ticking', 'a dry or damaged belt.'],
      ['Teeth that look hooked', 'worn by sand.'],
    ],
  },
  starter: {
    name: 'Starter Motor',
    material: 'Steel, copper windings',
    what: 'An electric motor on top of the gearbox, with its switch on its back.',
    purpose: 'Its small gear moves into the ring of the clutch and turns the engine until it fires.',
    note: 'It has to push over a liter of cylinder. The compression releases and a strong battery make that possible.',
    wear: [
      ['Only a click', 'an empty battery or burned contacts.'],
      ['It spins but the engine does not', 'a worn gear.'],
    ],
  },
  harness: {
    name: 'Wiring Harness',
    material: 'Copper wire in plastic tube',
    what: 'The cables between the engine computer, its sensors, injectors and the coil.',
    purpose:
      'It brings the values of the sensors to the computer, and the commands back. The colors follow the wiring diagram of S&S.',
    note: 'An engine with a carburetor needs only a few of these wires. Fuel injection needs all of them, and a sensor against tilting too.',
    wear: [
      ['Engine cuts out on bumps', 'a loose plug or a rubbed wire.'],
      ['Runs badly after the installation', 'plugs of front and rear swapped.'],
    ],
    service: [
      'S&S protects every circuit with a fuse of 15 A.',
      'The cables of the knock sensor and of the crankshaft sensor are twisted, about 8 turns per foot.',
      'Keep the harness away from hot and moving parts, and leave some slack for the movement of the engine.',
    ],
  },
} satisfies Partial<VTwinText['parts']>;
