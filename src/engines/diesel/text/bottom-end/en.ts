import type { DieselText } from '../../catalog';

export const bottomEnd = {
  block: {
    name: 'Cylinder Block',
    material: 'Gray cast iron GJL 250',
    what: 'The backbone of the engine: four bores of 81 mm, 88 mm apart, and five walls for the crankshaft. Each side has a tunnel for a balancer shaft.',
    purpose:
      'Combustion pushes the head up and the crankshaft down. The force runs through the head bolts, whose threads sit deep in the walls, so that the bores stay round.',
    note: 'The bores are honed while a plate is bolted on with the force of the head. A short coolant jacket lets the block warm up quickly and saves fuel.',
    wear: [
      ['Blue smoke and rising oil consumption', 'worn bores or stuck piston rings.'],
      ['Coolant disappears without a puddle', 'a leaking head gasket or a crack.'],
    ],
    service: ['The engine code is CRUA in the Golf and the Audi A3, and CVCA in the Passat, Jetta and Beetle.'],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel',
    what: 'The shaft that turns the push of the pistons into rotation. It has four throws and five main bearings, and its stroke is 95.5 mm.',
    purpose:
      'Each combustion pushes on a crankpin 47.75 mm away from the axis, and this lever makes the torque. The gear at its rear end drives both balancer shafts.',
    note: 'It has only four counterweights instead of the usual eight. That saves weight and takes load off the main bearings, because less mass pulls on them.',
    wear: [
      ['Deep knocking under load', 'worn main or rod bearings; measure the oil pressure first.'],
      ['Oil drips between engine and gearbox', 'the rear seal leaks.'],
    ],
    service: [
      'The wheel for the timing belt and the one for the oil pump are pressed onto its front end.',
      'Volkswagen locks it with tool T10490 when the timing is set.',
    ],
  },
  mainbearings: {
    name: 'Main Bearing Shells',
    material: 'Steel with a soft bearing layer',
    what: 'Ten half shells around the five main journals. The pair in the middle has collars at its sides.',
    purpose:
      'The crankshaft floats in them on a film of oil and never touches metal. The collars hold it lengthways when the clutch pushes against it.',
    note: 'The bearings of a diesel carry far higher peaks than those of a gasoline engine. Here the light crankshaft with four counterweights eases their work.',
    wear: [
      ['Low oil pressure at hot idle', 'the gap in the bearings has grown.'],
      ['Metal glitter in the oil', 'the bearing layer is wearing off.'],
    ],
  },
  caps: {
    name: 'Main Bearing Caps',
    material: 'Cast iron, two bolts each',
    what: 'Five bridges that hold the crankshaft in the block from below. Each one is held by two bolts.',
    purpose:
      'Combustion tries to push the crankshaft out of the block with a force of several tonnes. The caps take it up and pass it on to the walls.',
    note: 'Each cap was machined together with its place in the block. So caps must never be swapped or turned around.',
    wear: [
      ['Low oil pressure at hot idle', 'the gaps in the bearings have grown.'],
      ['Knocking that changes with the clutch', 'too much play lengthways at the middle bearing.'],
    ],
  },
  baffle: {
    name: 'Baffle Plate',
    material: 'Plastic',
    what: 'Curved troughs close below the crankshaft, between the crankcase and the oil pan.',
    purpose:
      'It keeps the oil in the pan away from the spinning crankshaft. Otherwise the shaft would beat the oil to foam and lose power in it.',
    note: 'It matters here because the balancer shafts sit above the crankshaft, out of the oil. Nothing below it has to dip into the pan.',
    wear: [
      ['Rattle from the oil pan', 'a loose bolt or a broken trough.'],
      ['Oil pressure drops in long bends', 'foam in the oil; check the level and the plate.'],
    ],
  },
  balancer1: {
    name: 'First Balancer Shaft',
    material: 'Forged steel on roller bearings',
    what: 'A shaft with weights on the exhaust side of the block. An idler gear between it and the crankshaft turns it the other way.',
    purpose:
      'It turns twice as fast as the crankshaft. Its weights pull against the shaking of the four pistons, which also comes twice per turn.',
    note: 'The shafts sit in the block above the crankshaft, not in the oil pan as in many engines. Roller bearings save friction, and oil mist is enough for them.',
    wear: [
      ['Humming that rises with speed', 'a worn roller bearing or gear.'],
      ['New vibration after a repair', 'the gears were joined with the wrong teeth.'],
    ],
    service: ['A helical gear at the flywheel end of the crankshaft drives both shafts.'],
  },
  balancer2: {
    name: 'Second Balancer Shaft',
    material: 'Forged steel on roller bearings',
    what: 'The second shaft with weights, on the intake side. The gear of the crankshaft drives it directly.',
    purpose:
      'Both shafts turn in opposite directions. So their sideways pulls cancel each other, and only the push up and down remains against the pistons.',
    note: 'While the pistons stand at their ends, the weights of both shafts hang down. Start the animation in X-ray and watch them pass each other.',
    wear: [
      ['Humming that rises with speed', 'a worn roller bearing or gear.'],
      ['Vibration at high speed', 'the shafts no longer stand in step with the crankshaft.'],
    ],
  },
  pistons: {
    name: 'Pistons',
    material: 'Aluminum with a steel ring carrier',
    what: 'Four pistons of 81 mm with a deep bowl in the crown. Three grooves carry the rings.',
    purpose:
      'Air is squeezed in the bowl to one sixteenth of its volume. Fuel sprays into it, burns, and presses the piston down with several tonnes.',
    note: 'The crown is flat, without pockets for the valves. That gives the air a strong swirl, but the valves hit the piston if the timing belt breaks.',
    wear: [
      ['Blue smoke after long idling', 'worn or stuck rings.'],
      ['Ticking that fades as it warms up', 'a worn skirt taps against the bore.'],
    ],
    service: ['Jets spray oil into a channel inside the piston from below.'],
  },
  pins: {
    name: 'Piston Pins',
    material: 'Case-hardened steel',
    what: 'Hollow pins that join each piston to its rod. Two spring rings keep each one in place.',
    purpose:
      'All the force of combustion passes through the pin into the rod. It turns a little to and fro at every stroke, and oil mist keeps it from seizing.',
    note: 'The rod is shaped like a wedge around the pin. So the pressed-down side of both the piston and the rod gets more area.',
    wear: [
      ['Light double knock at idle', 'a worn pin or bushing.'],
      ['Deep marks on the bore', 'a spring ring came out.'],
    ],
  },
  rings: {
    name: 'Piston Rings',
    material: 'Steel and cast iron',
    what: 'Two rings that seal and one ring that scrapes oil, on each piston. They press outward against the bore.',
    purpose:
      'They keep the gas above the piston and the oil below it. They also pass much of the heat of the piston on to the bore.',
    note: 'Round bores let the rings press less hard and still seal. That is why this block is honed with a plate that imitates the head.',
    wear: [
      ['Blue smoke and oil consumption', 'worn or stuck rings.'],
      ['Weak compression in one cylinder', 'a broken ring or a scored bore.'],
    ],
  },
  rods: {
    name: 'Connecting Rods',
    material: 'Forged steel, cracked caps',
    what: 'Four rods between the pistons and the crankshaft, with the cap of the lower end held by two bolts.',
    purpose:
      'They push the crankshaft around and pull the pistons back. At high speed the pull is larger than the push.',
    note: 'The caps were cracked off after machining. The rough faces fit only each other, like the pieces of a broken plate, and need no pins.',
    wear: [
      ['Hard knocking that rises with speed', 'a worn rod bearing; stop the engine at once.'],
      ['Bent rod', 'water was sucked in through the air filter.'],
    ],
    service: ['Never swap the caps, and never file the cracked faces.'],
  },
  rodbearings: {
    name: 'Rod Bearing Shells',
    material: 'Steel with a hard upper layer',
    what: 'Two half shells in the lower end of each rod, around the crankpin.',
    purpose:
      'Oil from a hole in the crankpin fills the gap. The upper shell carries the push of combustion on a film thinner than a hair.',
    note: 'The upper shell carries most of the load and the lower one little. So the two can be made of different materials and must not be swapped.',
    wear: [
      ['Knocking under load', 'the bearing layer is worn through.'],
      ['Glitter in the filter', 'metal from the shells; find the cause before you renew them.'],
    ],
  },
  jets: {
    name: 'Piston Cooling Jets',
    material: 'Steel pipes with a check valve',
    what: 'Four small nozzles in the block, one below each bore.',
    purpose:
      'They spray oil against the underside of the pistons. The oil carries heat away and grooves and rings stay below the temperature at which oil cokes.',
    note: 'The oil pump feeds them only in its high stage. At low speed and load no oil is sprayed, so the pistons warm up sooner.',
    wear: [
      ['One piston fails again after a repair', 'its jet is bent or blocked.'],
      ['Low oil pressure', 'a jet broke off.'],
    ],
  },
  rearseal: {
    name: 'Rear Seal Flange',
    material: 'Aluminum with a sealing lip',
    what: 'The cover around the rear end of the crankshaft, with the seal and a ring of magnetic poles in front of the flywheel.',
    purpose:
      'The lip keeps the oil in the block while the shaft turns inside it. The ring turns with the shaft and tells the sensor speed and position.',
    note: 'Cover, seal and ring of poles belong together. If one of them is damaged, the whole flange is replaced.',
    wear: [
      ['Oil at the joint between engine and gearbox', 'a worn lip.'],
      ['Engine dies or does not start', 'the ring is damaged and the speed signal is missing.'],
    ],
  },
  flywheel: {
    name: 'Dual-Mass Flywheel',
    material: 'Steel, two masses with springs',
    what: 'Two heavy discs joined by long springs, bolted to the rear end of the crankshaft. The ring gear for the starter sits on its rim.',
    purpose:
      'The first mass follows the jerks of combustion. The springs smooth them out, and the second mass turns evenly into the clutch and the gearbox.',
    note: 'A diesel jerks harder than a gasoline engine, most of all at low speed. Without these springs the gears would rattle at every traffic light.',
    wear: [
      ['Rattle when the engine is switched off', 'worn springs or too much play between the masses.'],
      ['Shaking while driving off', 'heat marks on the clutch face.'],
    ],
  },
  damper: {
    name: 'Belt Pulley with Damper',
    material: 'Steel and rubber',
    what: 'The pulley for the ribbed belt at the front end of the crankshaft. A ring of rubber joins its hub and its heavy rim.',
    purpose:
      'The crankshaft twists a little at every combustion. The heavy rim lags behind, and the rubber turns this movement into heat.',
    note: 'It hides the lower belt cover. The ribbed belt and this pulley must come off before anyone can reach the whole timing belt.',
    wear: [
      ['The rim wobbles', 'the rubber has come loose; replace the pulley before it throws the belt off.'],
      ['Squeal after a cold start', 'a worn belt or oil on the grooves.'],
    ],
    service: ['The ribbed belt drives the alternator and the compressor of the air conditioning.'],
  },
} satisfies Partial<DieselText['parts']>;
