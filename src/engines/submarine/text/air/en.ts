import type { SubmarineText } from '../../catalog';

export const air = {
  receiver: {
    name: 'Air Receivers',
    material: 'Steel sheet',
    what: 'Two long boxes on the sides of the frame, one on each side, just below the upper crankcase.',
    purpose: 'They store the air from the blower and hand it to all cylinders at the same pressure.',
    note: 'The camshaft tappets pass right through them. No space is wasted in a narrow submarine.',
    wear: [
      ['Hiss along the edge', 'a leaking gasket.'],
      ['Oil on the floor inside', 'leaking tappet seals or oil from the blower.'],
    ],
    service: ['Engineman 3 (1957): the scavenging air space around the liners is called the air receiver.'],
  },
  aircovers: {
    name: 'Air Receiver Covers',
    material: 'Cast aluminum',
    what: 'Round covers on the outside of the air receivers.',
    purpose: 'They give a hand, a lamp and a mirror a way to the air ports of the liners.',
    note: 'Through them you can check the rings of the upper pistons without taking anything apart.',
    wear: [
      ['Whistling', 'a pinched gasket.'],
      ['Warm cover', 'hot gas blows back through the air ports.'],
    ],
    service: ['Coast Guard report 1978: check the upper gas rings for wear and breaks through the air ports.'],
  },
  ducts: {
    name: 'Air Ducts',
    material: 'Steel tube',
    what: 'Two bent pipes from the outlet under the blower to the two air receivers.',
    purpose: 'They split the air evenly between the left and right side of the engine.',
    note: 'Large bends and smooth walls matter here: every bit of pressure lost is power the blower has to make again.',
    wear: [
      ['Air pressure differs from side to side', 'a loose joint.'],
      ['Hum at one speed', 'a loose bracket.'],
    ],
  },
  blower: {
    name: 'Scavenging Blower',
    material: 'Cast aluminum',
    what: 'A ribbed casing that hangs over the end of the engine, with two rotors inside.',
    purpose:
      'It presses fresh air into the cylinders and drives the burnt gas out. This two-stroke cannot even start without it.',
    note: 'The pistons here draw in no air at all. In a four-stroke engine they would act as their own air pump.',
    wear: [
      ['Exhaust gets dark', 'too little air, often a dirty silencer.'],
      ['Metallic scraping', 'the rotors touch. Stop at once.'],
    ],
    service: [
      'Engineman 3 (1957): gears from the upper crankshaft drive this blower. A later turbocharged version feeds it in another way.',
    ],
  },
  blowercover: {
    name: 'Blower End Cover',
    material: 'Cast aluminum',
    what: 'The oval cover at the outer end of the blower.',
    purpose: 'It closes the casing and carries the outer bearings of the two rotors.',
    note: 'The bearings fix the gap between rotors and casing. The rotors must never touch, because they run without oil.',
    wear: [
      ['Oil in the air', 'a worn shaft seal.'],
      ['Hot cover', 'a dry bearing.'],
    ],
  },
  silencer: {
    name: 'Intake Silencer',
    material: 'Steel sheet, felt',
    what: 'A box with slats on top of the blower.',
    purpose: 'It lets the air in and swallows the howl of the rotors.',
    note: 'The air comes from the engine room itself. On the surface it enters the boat through a mast or an open hatch.',
    wear: [
      ['Less power at full load', 'clogged slats.'],
      ['Louder than usual', 'felt has come loose.'],
    ],
  },
  rotors: {
    name: 'Blower Rotors',
    material: 'Aluminum alloy',
    what: 'Two rotors with three twisted lobes each, one above the other.',
    purpose: 'They carry the air around the outside of the casing and push it out below.',
    note: 'The twist hands over the air gradually. Straight lobes would make it pulse and boom.',
    wear: [
      ['Shiny lines on the lobes', 'contact through worn bearings.'],
      ['Falling air pressure', 'too wide a gap between the lobes.'],
    ],
    service: [
      'Engineman 3 (1957): each rotor has three spiral lobes. The lower one is driven and turns the upper one.',
    ],
  },
  timinggears: {
    name: 'Rotor Gears',
    material: 'Alloy steel',
    what: 'Two equal gears that sit on the two rotor shafts.',
    purpose: 'The lower gear drives the upper one. Together they keep the lobes apart.',
    note: 'The rotors themselves cannot drive each other, because they must not touch.',
    wear: [
      ['Rotors rub on one side', 'a gear has slipped on its shaft.'],
      ['Rattle at idle', 'worn teeth.'],
    ],
    service: ['Engineman 3 (1957): the lower rotor gear meshes with the gear of the upper rotor.'],
  },
  blowergear: {
    name: 'Flexible Blower Gear',
    material: 'Steel, coil springs',
    what: 'A large gear on the end of the upper crankshaft, with springs between hub and rim.',
    purpose: 'It drives the blower. The springs keep the jolts of the crankshaft away from the rotors.',
    note: 'The hub turns with the shaft and the rim follows softly. You can see the springs when the end plate is off.',
    wear: [
      ['Clatter when stopping', 'broken springs.'],
      ['Rim can be turned by hand', 'worn spring seats.'],
    ],
    service: [
      'Engineman 3 (1957): the hub is keyed to the shaft. Springs and spacers sit between hub and gear. Threaded holes take a puller.',
    ],
  },
  blowerpinion: {
    name: 'Blower Pinion',
    material: 'Alloy steel',
    what: 'A small gear on the shaft of the lower rotor.',
    purpose: 'It meshes with the large flexible gear and makes the rotors spin faster than the engine.',
    note: 'With 60 teeth on the gear and 36 here, the rotors turn 1,200 times per minute at full speed.',
    wear: [
      ['Nut has come loose', 'a missing lock washer.'],
      ['Broken tooth', 'a hard jolt when starting.'],
    ],
    service: [
      'Engineman 3 (1957): the pinion is keyed to the lower rotor shaft and held by a lock nut. The tooth numbers are our estimate.',
    ],
  },
  separator: {
    name: 'Crankcase Oil Separator',
    material: 'Steel, copper ribbon',
    what: 'A cylinder with a screen of copper ribbon, joined to the blower by a pipe.',
    purpose: 'The blower sucks oil mist out of both crankcases. The screen catches the oil and lets it drip back.',
    note: 'This keeps the crankcase under a slight vacuum. Oil then stays inside, and no explosive mist builds up.',
    wear: [
      ['Vacuum is lost', 'a cracked piston, a leaking seal or a clogged screen.'],
      ['Oil in the blower', 'a torn screen.'],
    ],
    service: [
      'Engineman 3 (1957): in the 38D the separator sits in the space of the vertical drive.',
      'Coast Guard report 1978: a sudden change of the vacuum is a reason to act at once.',
    ],
  },
  exhaust: {
    name: 'Exhaust Manifolds',
    material: 'Cast iron, water-cooled',
    what: 'Two long channels inside the frame, one on each side, made of one section per cylinder.',
    purpose: 'They collect the exhaust of all cylinders and lead it to the control end.',
    note: 'Water surrounds them. A hot pipe would be a danger in a narrow room full of oil.',
    wear: [
      ['Gas at a joint', 'a burnt gasket or a warped flange.'],
      ['Steam in the exhaust', 'a crack toward the water side.'],
    ],
    service: [
      'Engineman 3 (1957): cooling water usually enters the engine through the jackets of the exhaust elbows and manifolds.',
      'Coast Guard report 1978: never let a joint go on leaking. Leaking oil and hot gas caused fires here.',
    ],
  },
  exhaustcovers: {
    name: 'Exhaust Hand Covers',
    material: 'Cast iron, copper gasket',
    what: 'Round covers on the outer wall of the manifolds, one in front of each cylinder.',
    purpose: 'They open the way for scraping carbon out of the exhaust ports.',
    note: 'Through the same opening one can see the lower piston rings. Two jobs need only one cover.',
    wear: [
      ['Soot around the edge', 'a leaking gasket.'],
      ['Ports half closed', 'too much oil or too little load.'],
    ],
    service: ['Coast Guard report 1978: look at the lower gas rings through the exhaust ports.'],
  },
  elbows: {
    name: 'Exhaust Elbows',
    material: 'Cast iron, water-cooled',
    what: 'Two thick bends at the control end that lead the exhaust upward.',
    purpose: 'They carry the gas to the main exhaust valve of the boat. Cooling water enters the engine through them.',
    note: 'The valve above must be shut before the boat dives, or the sea would flow into the engine.',
    wear: [
      ['Water drips after stopping', 'a crack in the jacket.'],
      ['Elbow gets too hot', 'no water flow. Stop the engine.'],
    ],
    service: ['Engineman 3 (1957): in some engines the water enters at the cylinder liner instead.'],
  },
} satisfies Partial<SubmarineText['parts']>;
