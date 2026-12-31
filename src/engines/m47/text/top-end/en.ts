import type { M47Text } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Cylinder Head Gasket',
    material: 'Several layers of steel',
    what: 'Thin sheets of steel between block and head, with a raised bead around every bore.',
    purpose:
      'It seals the gas at up to 180 bar, and keeps oil and coolant apart. It also seals the opening for the chain in front.',
    note: 'A diesel piston rises above the block. The gasket comes in three thicknesses, so that every engine gets the right gap to the head.',
    wear: [
      ['White smoke and bubbles in the coolant', 'gas leaks into the cooling system.'],
      ['Oil and coolant mix', 'the gasket is burnt between two channels.'],
    ],
    service: [
      'One, two or three holes at the edge mark the thickness. Measure how far all pistons rise before you choose one.',
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'High-strength steel',
    what: 'Ten long bolts between the camshafts, and short ones at the front.',
    purpose:
      'They press the head on the block against the force of combustion. They are tightened in steps from the middle to the ends, last by an angle.',
    note: 'They sit under the camshafts, close to the valve springs. The short bolts at the front hold the head on the timing case and are easily forgotten.',
    wear: [
      ['Coolant or oil leaks at the joint', 'bolts that have lost their tension.'],
      ['A bolt turns without getting tight', 'it has stretched or pulled out the thread.'],
    ],
    service: [
      'The long bolts are M12 × 1.5 × 147 and are used only once. The bolts at the front are M8 × 38.',
      'No free official source gives the steps. Take them from BMW’s repair instructions.',
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Cast aluminum, sixteen valves',
    what: 'The upper end of the cylinders with valves, camshafts and injectors. The case for the upper chain is cast on in front.',
    purpose:
      'It closes the bores and guides air and exhaust. Coolant flows around the injectors and between the valves, where the metal gets hottest.',
    note: 'Each cylinder has two different intake ports. One comes from the side and fills the cylinder, the other one from above and makes the air swirl.',
    wear: [
      ['White smoke, coolant is lost, gasket is fine', 'a crack between valve and injector.'],
      ['One weak cylinder', 'a burnt valve or its seat.'],
    ],
    service: [
      'The lower intake ports clog with soot from the exhaust gas. BMW describes cleaning them only for the larger M57 engine.',
    ],
  },
  valves: {
    name: 'Valves',
    material: 'Heat-resistant steel',
    what: 'Sixteen valves, two for the intake and two for the exhaust of each cylinder. They hang upright beside each other.',
    purpose:
      'They let the air in and the exhaust out, and seal the cylinder in between. Heat leaves them through the seat and the guide.',
    note: 'Upright valves leave the roof of the combustion chamber flat. A diesel needs that, because the space for combustion lies in the piston.',
    wear: [
      ['Low compression in one cylinder', 'a burnt valve that no longer seals.'],
      ['Bent valves', 'the chain has jumped or broken.'],
    ],
    service: ['Heads measure 25.9 mm, stems 5.92 mm.'],
  },
  springs: {
    name: 'Valve Springs and Seals',
    material: 'Spring steel, seals of rubber',
    what: 'A spring around each valve with a plate on top, held by two small collets. A seal sits on the guide below it.',
    purpose:
      'They close the valves and press them on their seats. The seals let just enough oil pass to grease the stems.',
    note: 'The collets are only as large as a grain of rice. If one is not seated, the valve drops into the cylinder.',
    wear: [
      ['Blue smoke after rolling downhill', 'hardened stem seals.'],
      ['Engine misses at high speed', 'a broken spring.'],
    ],
    service: ['The collets fit stems of 6 mm. Count all of them before the camshafts go back in.'],
  },
  fingers: {
    name: 'Roller Fingers and Lifters',
    material: 'Pressed steel, hydraulic lifters',
    what: 'Sixteen levers with a roller each. One end rests on a lifter, the other one on a valve.',
    purpose:
      'The cam rolls over the roller and pushes the lever down. The lifter fills with oil and takes up any gap, so that nothing has to be adjusted.',
    note: 'A roller rubs far less than a flat tappet. That is why such a valve drive saves fuel at low speed.',
    wear: [
      ['Ticking that fades once the oil is warm', 'an empty lifter.'],
      ['Ticking that stays', 'a worn roller or cam.'],
    ],
    service: ['Mark the place of each one, and store the lifters upright in oil.'],
  },
  intakecam: {
    name: 'Intake Camshaft',
    material: 'Hollow steel tube with cams',
    what: 'The shaft above the intake valves. The chain wheel sits at its front, and a gear just behind it.',
    purpose:
      'Its eight cams open the intake valves. The gear takes the exhaust camshaft along, and a mark on the shaft shows the sensor its position.',
    note: 'Two camshafts joined by gears need only one chain wheel. This makes the head narrow at the front.',
    wear: [
      ['Loss of power, ticking from the top', 'a worn cam.'],
      ['Fault for the camshaft sensor', 'the mark cannot be read, or the chain has stretched.'],
    ],
    service: ['The sensor sits in the head cover, with a sealing ring of 17 × 2.8 mm.'],
  },
  exhaustcam: {
    name: 'Exhaust Camshaft',
    material: 'Hollow steel tube with cams',
    what: 'The shaft above the exhaust valves. A gear at its front meshes with that of the intake camshaft.',
    purpose: 'Its eight cams open the exhaust valves. A claw at the front end turns the vacuum pump.',
    note: 'It turns against the intake camshaft, because gears reverse the direction. The marks on both gears must face each other.',
    wear: [
      ['Clatter from the front of the head', 'worn gears or claw.'],
      ['Weak brakes and ticking', 'the vacuum pump is jammed and damages the claw.'],
    ],
    service: ['Loosen and tighten the caps evenly in small steps, or the shaft can break.'],
  },
  camcaps: {
    name: 'Camshaft Bearing Caps',
    material: 'Cast aluminum',
    what: 'Small bridges over the bearings of both camshafts, five for each. Two bolts hold each of them.',
    purpose:
      'They hold the shafts down against the force of the valve springs. Oil reaches every bearing through a hole in the head.',
    note: 'The caps are bored together with the head. They carry a number and a letter, and none can be bought on its own.',
    wear: [
      ['Camshaft is stiff after a repair', 'caps are mixed up or turned round.'],
      ['Low oil pressure at the top', 'worn bearings in the head.'],
    ],
    service: ['The bolts are M6 × 30. Write down the marks before you take off the first cap.'],
  },
  cover: {
    name: 'Cylinder Head Cover',
    material: 'Plastic, rubber gasket',
    what: 'The upper end of the engine. The housing of the air filter, the swirl ports and the oil separator are all part of it.',
    purpose:
      'It keeps the oil in and carries the upper intake ports to the head. The injectors pass through it in the middle.',
    note: 'A cover with so many tasks saves parts, but every job on the injectors or valves starts with the air filter. The sound cover above it is left out here.',
    wear: [
      ['Oil runs down on the exhaust side, smell of burning', 'a hardened gasket.'],
      ['Whistling at idle', 'a crack in the cover or a torn diaphragm.'],
    ],
    service: ['Change its gasket and the profile rings of the four upper ports whenever it was off.'],
  },
  separator: {
    name: 'Oil Separator and Pressure Valve',
    material: 'Plastic, rubber diaphragm, spring',
    what: 'A flat unit on top of the cover. It cleans the gas from the crankcase, and a valve with a diaphragm sets the pressure.',
    purpose:
      'Some gas always leaks past the pistons. The separator takes the oil out of it, and the turbo draws in the rest. The valve keeps a slight vacuum in the crankcase.',
    note: 'This small valve causes large faults. BMW warns in a bulletin that many turbos are changed for oil that really comes from here.',
    wear: [
      ['Oil in the intake pipes or the intercooler', 'a blocked separator, often mistaken for a bad turbo.'],
      ['Whistling and rough idle', 'a torn diaphragm draws in too much.'],
    ],
    service: [
      'Too much pressure: leaking seals, high oil consumption, dipstick pushed out. Too much vacuum: whistling, rough idle, oil consumption.',
      'BMW measures the vacuum at the oil filler with the engine running. This model names no value, because none is published for the M47.',
    ],
  },
  oilcap: {
    name: 'Oil Filler Cap',
    material: 'Plastic with a rubber ring',
    what: 'The square cap in front on the head cover, with an oil can as a mark.',
    purpose: 'It closes the opening through which oil is filled in. Its ring keeps the vacuum in the crankcase.',
    note: 'With the engine idling, the cap shows how healthy the engine is: light suction is normal, strong blowing is not.',
    wear: [
      ['Whistling that stops when the cap is pressed', 'a hard sealing ring.'],
      ['White sludge below the cap', 'water from many short trips.'],
    ],
    service: [
      'BMW’s values for the engine: about 5.5 liters with a new filter in the 320d of 2002. Read the amount for the X3 in its own manual.',
    ],
  },
  vacuumpump: {
    name: 'Vacuum Pump',
    material: 'Aluminum housing, vane of plastic',
    what: 'A small pump on the front of the head, turned by the exhaust camshaft.',
    purpose:
      'A diesel has no throttle that makes a vacuum. This pump makes it for the brakes, the turbo and the valves for exhaust gas and swirl.',
    note: 'In a gasoline engine, the intake pipe does this job for free. Without the pump, the pedal of this X3 would be as hard as stone.',
    wear: [
      ['Hard brake pedal', 'a worn vane or a leaking hose.'],
      ['Oil at the front of the head', 'the sealing ring has hardened.'],
    ],
    service: ['The ring measures 61 × 3.5 mm, and the bolts are M8. Turn the claw to match the slot of the camshaft.'],
  },
} satisfies Partial<M47Text['parts']>;
