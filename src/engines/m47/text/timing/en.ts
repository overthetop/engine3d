import type { M47Text } from '../../catalog';

export const timing = {
  pumpchain: {
    name: 'Oil Pump Chain',
    material: 'Steel roller chain, sprocket on the pump',
    what: 'A short chain at the very rear of the chain case. It runs from the crankshaft down to the oil pump.',
    purpose:
      'It turns the oil pump whenever the engine runs. It has no tensioner, because the distance is short and the load even.',
    note: 'A diesel depends on its oil pump twice: bearings and turbo both need oil at once after the start.',
    wear: [
      ['Oil pressure is gone while the engine runs on', 'the chain or its bolt has broken. Stop at once.'],
      ['Light rattle from below', 'a worn chain.'],
    ],
    service: ['The wheel on the pump has one bolt M8 × 35.'],
  },
  crankwheel: {
    name: 'Crankshaft Sprocket',
    material: 'Hardened steel, one sleeve with two rows of teeth',
    what: 'A sleeve on the front end of the crankshaft with teeth for the lower timing chain and the oil pump chain.',
    purpose: 'It drives both chains. The seal of the timing case runs on its smooth front part.',
    note: 'A small key in a groove fixes the position, so that the timing cannot slip. Many newer engines hold their sprocket only by friction.',
    wear: [
      ['Oil behind the pulley', 'a groove worn into the sleeve by the seal.'],
      ['Timing far off after work at the front', 'a sheared key.'],
    ],
    service: ['The key is a Woodruff key of 5 × 6.5 mm. Check it whenever the pulley was loose.'],
  },
  lowerchain: {
    name: 'Lower Timing Chain',
    material: 'Steel roller chain',
    what: 'The first of the two timing chains. It runs from the crankshaft up to the high-pressure pump.',
    purpose:
      'It turns the pump for the fuel at two thirds of the crankshaft speed, and through it the camshafts. It runs in oil from the engine.',
    note: 'The drive is split into two short chains, because one long chain would swing. The pump in the middle carries the wheels of both.',
    wear: [
      ['Rattle for a few seconds after a cold start', 'weak tensioner or worn guide.'],
      ['Engine stops and will not start', 'broken chain. The valves have probably hit the pistons.'],
    ],
    service: ['It sits at the front of the engine, behind the timing case, so the gearbox can stay in place.'],
  },
  lowerguides: {
    name: 'Lower Chain Guides',
    material: 'Nylon with glass fiber',
    what: 'Two rails along the lower chain. One is fixed, and the other one swings on a bolt.',
    purpose:
      'The fixed rail guides the run that pulls. The other one is pressed against the loose run by a tensioner and takes up the slack.',
    note: 'The plastic becomes brittle with age and heat. Pieces of it in the oil pan are the first sign.',
    wear: [
      ['Plastic chips in the oil or the strainer', 'a broken rail.'],
      ['Rattle at the front that does not go away', 'a rail worn down to its base.'],
    ],
    service: [
      'Change rails, tensioners and chain together. Turn the engine twice by hand after that, before you use the starter.',
    ],
  },
  pumpwheel: {
    name: 'Double Sprocket on the Pump',
    material: 'Hardened steel',
    what: 'Two rows of teeth on the shaft of the high-pressure pump. The rear row belongs to the lower chain, the front row to the upper one.',
    purpose:
      'It passes the drive on to the camshaft and turns the pump on the way. The larger row slows the drive down in two steps.',
    note: 'It sits on a cone without a key and is held only by its nut. A round plug in the timing case leads to it.',
    wear: [
      ['Timing is off after changing the pump', 'the wheel has turned on the cone.'],
      ['Pump cannot be pulled out', 'the cone still holds; it needs the special puller.'],
    ],
    service: [
      'The nut is M14 × 1.5. The plug in front of it is M40 × 1.5 with a ring of 35 × 2 mm.',
      'With the right holding tool, the pump can be changed without taking off the chains.',
    ],
  },
  upperchain: {
    name: 'Upper Timing Chain',
    material: 'Steel roller chain',
    what: 'The second timing chain. It runs from the high-pressure pump up to the intake camshaft.',
    purpose:
      'It turns the intake camshaft at half the speed of the crankshaft. A pair of gears takes the exhaust camshaft along.',
    note: 'Its case is part of the cylinder head, so the head cannot come off before this chain has been taken from its wheel.',
    wear: [
      ['Rattle from the top after a cold start', 'a tensioner that loses its oil.'],
      ['Hard starting, engine shakes, fault for camshaft position', 'a stretched chain.'],
    ],
    service: ['Lock the crankshaft and the camshafts with the special tools before you open it.'],
  },
  upperguides: {
    name: 'Upper Chain Guides',
    material: 'Nylon with glass fiber',
    what: 'Two rails along the upper chain, half in the timing case and half in the head.',
    purpose:
      'They keep the chain from swinging between the pump and the camshaft. One is fixed, and the tensioner presses on the other.',
    note: 'The bolts on which they sit are reached through the front of the head. They have to come out before the head can be lifted.',
    wear: [
      ['Rattle that changes with the engine speed', 'a worn rail.'],
      ['Grooves in the inner side of the head', 'the chain has eaten through a rail.'],
    ],
    service: ['Look at them through the oil filler with a camera before you open the engine.'],
  },
  tensioners: {
    name: 'Chain Tensioners',
    material: 'Steel pistons with a spring and oil pressure',
    what: 'Two equal pistons in the timing case, one for each chain.',
    purpose:
      'A spring and the engine oil push the piston out against the swinging rail. So the chain stays tight although it wears and gets longer.',
    note: 'BMW uses the same tensioner for both chains. After a long stand they are empty, and the chains rattle until the oil has come.',
    wear: [
      ['Rattle for a few seconds after the start', 'oil runs out of the tensioner.'],
      ['Rattle at all speeds', 'the piston has reached the end of its travel.'],
    ],
    service: ['Each is held by M6 × 30 bolts. Press the piston in and lock it with a pin before you take it off.'],
  },
  camwheel: {
    name: 'Camshaft Sprocket',
    material: 'Hardened steel, slots for the bolts',
    what: 'The wheel for the upper chain at the front end of the intake camshaft. Four bolts hold it.',
    purpose:
      'It has a third more teeth than the upper wheel on the pump. Together, both chains turn the camshaft at exactly half speed.',
    note: 'Its bolts sit in slots. Before they are tightened, the camshaft can be turned a little, and so the valve timing is set exactly.',
    wear: [
      ['Rough idle after a repair', 'the timing was not set with the tools.'],
      ['Teeth look like hooks', 'wheel and chain have worn together.'],
    ],
    service: ['The bolts are M7 × 18. Tighten them only while camshaft and crankshaft are locked.'],
  },
  timingcase: {
    name: 'Timing Case',
    material: 'Cast aluminum with the front seal',
    what: 'The cover over the lower chain at the front of the block. It reaches up to the cylinder head.',
    purpose:
      'It keeps the oil in and carries the tensioners inside. Water pump, belt tensioner and alternator are bolted to it from outside.',
    note: 'Two round plugs give access from outside. Behind the larger one lies the nut of the high-pressure pump. The upper case is one piece with the head.',
    wear: [
      ['Oil behind the lower pulley', 'the front seal has hardened.'],
      ['Oil at the corner between head and case', 'the front of the head gasket leaks.'],
    ],
    service: [
      'Bolts are M7 × 38, and the steel gasket is new each time. The seal measures 55 × 68 × 8 mm.',
      'The plugs are M40 × 1.5 and M30 × 1.',
    ],
  },
} satisfies Partial<M47Text['parts']>;
