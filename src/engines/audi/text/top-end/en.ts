import type { AudiText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Head Gasket',
    material: 'Two layers of steel with beads around the bores',
    what: 'A thin sheet between block and cylinder head, with four large holes for the bores and small ones for coolant and oil.',
    purpose:
      'It keeps combustion gas, coolant and oil apart. Ten bolts press it together. Around every bore a raised bead works like a spring, so that the seal stays tight when the pressure lifts the head a little.',
    note: 'Only 5.5 mm of metal remain between two bores, and boost raises the pressure on this strip. An engine that has overheated once usually fails here first.',
    wear: [
      ['White smoke and falling coolant level', 'coolant leaks into a cylinder.'],
      ['Rough running on two neighboring cylinders', 'the gasket has burned through between them.'],
    ],
    service: ['Two layers of metal (920243). Use it only once.'],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'Steel, high strength',
    what: 'Ten long bolts that pass through the head down into the block.',
    purpose: 'They press the gasket together and hold the head against the pressure of combustion.',
    note: 'They sit under the camshafts, so the camshafts must come out first. Their length here is an estimate.',
    wear: [
      ['Coolant or oil at the joint', 'bolts not tightened in the right order.'],
      ['Broken bolt', 'an old one was used again.'],
    ],
    service: [
      'Volkswagen numbers them 1 to 10 on the sister engine and renews all bolts that are tightened by an angle.',
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Cast aluminum, exhaust manifold cast in',
    what: 'The aluminum casting above the block. It holds 16 valves, four spark plugs and four injectors. The exhaust manifold is part of it: all four ports end in one flange.',
    purpose:
      'Its underside forms the roofs of the combustion chambers. The ducts of cylinders 1 and 4 join inside the casting, and so do those of 2 and 3. This way one pulse does not disturb the next one.',
    note: 'Coolant flows around the exhaust ducts. It cools the gas before the turbo, so the engine needs no extra fuel for cooling at full load. After a cold start, the same heat warms the engine quickly.',
    wear: [
      ['Coolant in the oil or oil in the coolant', 'a crack, or a leaking gasket.'],
      ['Hesitation and rough cold idle', 'carbon on the intake valves, which no gasoline washes clean.'],
    ],
    service: ['Sister engine: Volkswagen takes off cover, camshafts and turbo before it loosens the ten head bolts.'],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Hardened steel',
    what: 'Eight valves, two for each cylinder. They are larger than those on the exhaust side.',
    purpose: 'They let in the compressed air. The fuel is sprayed into the cylinder past them.',
    note: 'No gasoline ever washes over them, so carbon from oil mist grows on their backs.',
    wear: [
      ['Hesitation and rough cold idle', 'carbon on the valves.'],
      ['Misfire in one cylinder', 'a valve does not close completely.'],
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Two steels, hollow, filled with sodium',
    what: 'Eight valves that let the hot gas out. Their stems are hollow.',
    purpose: 'Sodium inside melts and splashes up and down. It carries heat from the head of the valve into the stem.',
    note: 'Audi uses them because this version makes 252 hp. The valves open by 10 mm.',
    wear: [
      ['Low compression in one cylinder', 'a burnt valve.'],
      ['Clatter and loss of power', 'a broken spring or a bent valve.'],
    ],
    service: ['Never cut or grind the stem open: sodium burns when it meets water.'],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Spring steel',
    what: 'One spring on each of the 16 valves, below a small plate.',
    purpose:
      'They close the valves and keep the roller on the cam. Without them, the valves would float at high speed.',
    note: 'This generation has weaker springs than before, because the fingers are lighter. That saves fuel.',
    wear: [
      ['Misfire at high speed', 'a tired or broken spring.'],
      ['Clatter from the head', 'a spring has cracked.'],
    ],
  },
  fingers: {
    name: 'Roller Fingers & Support Elements',
    material: 'Pressed steel, needle bearings',
    what: '16 small levers between cam and valve, each on a support that fills with oil.',
    purpose:
      'The cam presses on the roller, and the finger opens the valve. The support takes up all play with oil pressure.',
    note: 'Valves here never need adjusting. On the BMW S54, a mechanic has to set them with shims.',
    wear: [
      ['Ticking for a few seconds after starting', 'a support has lost its oil.'],
      ['Ticking that stays', 'worn roller or worn cam.'],
    ],
    service: ['Put each finger back on its own valve and support.'],
  },
  intakecam: {
    name: 'Intake Camshaft',
    material: 'Hollow steel shaft',
    what: 'The shaft over the intake valves, with two cams for each cylinder.',
    purpose:
      'It turns at half the speed of the crankshaft and opens the intake valves. A ring near its front shows the sensor its position.',
    note: 'This one is simple. The version of the engine with the B cycle has the movable pieces here, not on the exhaust side.',
    wear: [
      ['Ticking at half the engine speed', 'worn cam.'],
      ['Long cranking', 'the ring for the sensor is damaged.'],
    ],
    service: ['On the sister engine the camshafts can be lifted out once the cover is off.'],
  },
  exhaustcam: {
    name: 'Exhaust Camshaft with Valvelift',
    material: 'Steel shaft, four sliding pieces',
    what: 'The shaft over the exhaust valves. Four pieces with two sets of cams can slide on it.',
    purpose:
      'A pin drops into a spiral groove, and the turning shaft shifts the piece itself. A lower cam then opens the valves.',
    note: 'Audi calls this the valvelift system. At low speed, the exhaust of one cylinder no longer disturbs the next one.',
    wear: [
      ['Power drops and a valvelift code appears', 'a sliding piece or an actuator is stuck.'],
      ['Low fuel pressure', 'worn cam for the high-pressure pump.'],
    ],
    service: ['It also drives the vacuum pump and the high-pressure pump at its rear end.'],
  },
  cover: {
    name: 'Cylinder Head Cover',
    material: 'Die-cast aluminum',
    what: 'The lid over the camshafts, and at the same time the upper half of their bearings.',
    purpose:
      'It holds the camshafts down against the valve springs and keeps in the oil. The coils stand in the channel in its middle.',
    note: 'On other engines you can take this lid off quickly. Here the camshafts are no longer held once it is loose.',
    wear: [
      ['Smell of burnt oil', 'sealant leaks onto hot parts.'],
      ['Camshaft hard to turn after a repair', 'dirt or too much sealant in the bearings.'],
    ],
    service: ['Steel bolts and liquid sealant, no gasket (920243).'],
  },
  liftactuators: {
    name: 'Valvelift Actuators F366–F373',
    material: 'Solenoids with steel pins',
    what: 'Eight solenoids on the exhaust side of the cover, two for each cylinder.',
    purpose:
      'Each shoots a pin into the groove of a sliding piece. One moves the piece to the high cam, the other back.',
    note: 'The groove pushes the pin back by itself. This gives a small voltage, and the computer knows that the shift has worked.',
    wear: [
      ['Fault code for one cylinder', 'weak actuator or stuck sliding piece.'],
      ['Oil below an actuator', 'its seal leaks.'],
    ],
    service: [
      'F366 to F373 sit on the exhaust side in this version, and on the intake side in the one with the B cycle (920163).',
    ],
  },
  separator: {
    name: 'Oil Separator',
    material: 'Molded plastic',
    what: 'A flat black box on top of the engine. It holds narrow, winding channels, a wide membrane and two outlets for the cleaned gas.',
    purpose:
      'Some gas always slips past the piston rings and takes oil mist with it. The channels whirl the gas, the oil is thrown to the walls and runs back. The gas is burned again in the engine.',
    note: 'A turbo engine needs two ways out: into the intake manifold as long as there is vacuum, and to the inlet of the turbo under boost. Valves inside pick the right one.',
    wear: [
      ['Whistling at idle, oil cap hard to lift', 'the membrane is torn and lets in air.'],
      ['Oil in the intake pipes', 'the channels are clogged with sludge.'],
    ],
    service: [
      'The pressure valve holds the crankcase 100 mbar below the outside air (920243).',
      'Sister engine: renew the seal every time it comes off.',
    ],
  },
  breather: {
    name: 'Breather Pipes',
    material: 'Plastic, quick connectors',
    what: 'Two pipes from the oil separator, one to the turbo and one to the intake manifold.',
    purpose: 'They lead the cleaned gas from the crankcase back into the engine, where it is burned.',
    note: 'At light load the gas goes to the manifold. Under boost, valves close that way, and the turbo draws the gas in.',
    wear: [
      ['Rough idle and lean mixture', 'a cracked pipe draws in air.'],
      ['Oily pipe outside', 'loose connector.'],
    ],
    service: ['In the USA the pipe to the turbo is monitored. If it is off, the computer sets a fault (920163).'],
  },
  coils: {
    name: 'Ignition Coils',
    material: 'Plastic, copper windings',
    what: 'Four coils, each pushed over its spark plug and held by a bolt.',
    purpose: 'Each turns the 12 V of the car into the high voltage for the spark.',
    note: 'Each coil has a ground wire of its own. That keeps the signal clean and the sparks strong.',
    wear: [
      ['Shaking under full throttle', 'a coil with a crack.'],
      ['Engine light flashes', 'misfires. Unburned fuel can melt the catalyst.'],
    ],
    service: ['Pull it straight up. Volkswagen uses the puller T10530 on the sister engine.'],
  },
  plugs: {
    name: 'Spark Plugs',
    material: 'Steel, ceramic, long thread',
    what: 'Four plugs in the middle of the combustion chambers, deep below the coils.',
    purpose: 'The spark jumps shortly before the piston reaches the top and lights the mixture.',
    note: 'The long thread leaves more room for coolant around the plug. Dense, boosted air needs a strong spark, so plugs wear faster here.',
    wear: [
      ['Misfire under load', 'gap grown too large.'],
      ['Rough cold start', 'worn or wet plug.'],
    ],
    service: ['Replace every 40,000 miles or 6 years, whichever comes first (Audi USA, 2017).'],
  },
} satisfies Partial<AudiText['parts']>;
