import type { M264Text } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Head Gasket',
    material: 'Two layers of steel with beads',
    what: 'A thin sheet of steel between block and head, with four large holes for the bores and many small ones.',
    purpose:
      'It keeps gas, coolant and oil apart. A raised bead around every bore works like a spring and seals the gap when the pressure lifts the head.',
    note: 'Only 7 mm lie between two bores, and the deck is open. An engine that has overheated once often fails here first.',
    wear: [
      ['White smoke and falling coolant level', 'coolant leaks into a cylinder.'],
      ['Rough running on two neighboring cylinders', 'the gasket has burned through between them.'],
    ],
    service: [
      'Close the oil ducts before cleaning the faces and use no abrasive pads. Change oil and filter afterwards (bulletin LI01.30-P-072328).',
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'High-strength steel',
    what: 'Ten long bolts that go through the head down into the block, five on each side.',
    purpose: 'They press head and gasket onto the block and hold them against the pressure of combustion.',
    note: 'They sit under the camshafts, so the camshafts come out first. Their size in this model is an estimate.',
    wear: [
      ['Coolant or oil at the joint', 'bolts tightened in the wrong order.'],
      ['Broken bolt', 'an old one was used again.'],
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Aluminum-silicon casting',
    what: 'The casting on top of the block. It holds 16 valves, four upright injectors and four spark plugs that lean beside them.',
    purpose:
      'Its underside forms the roofs of the combustion chambers. Air flows in on one side, and exhaust leaves on the other.',
    note: 'The injector stands in the middle and sprays straight down. The spark plug is right at the edge of the spray, so even a lean mixture catches fire.',
    wear: [
      ['Loss of compression and misfires', 'leaking valve seats.'],
      ['Coolant in the oil', 'a crack or a leaking gasket.'],
    ],
    service: [
      'If the seats of the exhaust valves leak, they cannot be cut again. Mercedes replaces the whole head (bulletin LI01.30-P-072328).',
    ],
  },
  liftingeyes: {
    name: 'Lifting Eyes',
    material: 'Steel plate',
    what: 'Two thick steel plates with a hole, one at the front and one at the rear of the cylinder head.',
    purpose:
      'The workshop hangs the whole engine on them when it comes out or goes in. They are not needed for driving.',
    note: 'They stay on the engine for its whole life. Chains hooked in anywhere else would bend the thin covers or break plastic.',
    wear: [
      ['Scratched or bent plate', 'the engine was once taken out.'],
      ['Rattle at the rear of the head', 'a loose bolt.'],
    ],
  },
  valveseats: {
    name: 'Valve Seats',
    material: 'Sintered steel rings',
    what: 'Sixteen rings of hard steel, pressed into the aluminum of the head. The valves close against them.',
    purpose:
      'They take the blow of the closing valve and lead its heat into the head. Aluminum alone would be beaten flat.',
    note: 'Leaking seats are a known fault of this engine family. The engine then shakes, and fault codes name one or more cylinders.',
    wear: [
      ['Misfire codes P0300 to P0304', 'a seat does not seal.'],
      ['Ticking and loss of power', 'a seat has come loose.'],
    ],
    service: [
      'Typical codes of the bulletin: P030085 to P030485. Mercedes says the seats cannot be reworked (LI01.30-P-072328).',
    ],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Hardened steel',
    what: 'Eight valves, two for each cylinder. They are larger than those on the exhaust side.',
    purpose: 'They let in the compressed air. At low load they open only a little, because a low lobe moves them.',
    note: 'Fuel never washes over them, so oil mist leaves carbon on their backs. Every engine with direct injection has this problem.',
    wear: [
      ['Hesitation and rough cold idle', 'carbon on the valves.'],
      ['Misfire in one cylinder', 'a valve does not close completely.'],
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Heat-resistant steel',
    what: 'Eight valves that let the hot gas out. They lean toward the side of the turbocharger.',
    purpose:
      'They open against the pressure that is left in the cylinder, and they close tightly again more than 50 times per second at full speed.',
    note: 'They glow at full load. Most of their heat flows into the head through the seat, so a leaking seat soon burns the valve.',
    wear: [
      ['Misfire and hot smell', 'a burned valve.'],
      ['Low compression on one cylinder', 'a valve is bent or does not seal.'],
    ],
  },
  stemseals: {
    name: 'Valve Stem Seals',
    material: 'Rubber with a steel spring',
    what: 'Sixteen small caps on the valve guides. A thin ring of spring steel presses their lip to the stem.',
    purpose:
      'They let only a trace of oil pass down the stem. It is enough to grease the guide and too little to smoke.',
    note: 'Heat makes the rubber hard over the years. The intake side then draws in oil as soon as the throttle closes.',
    wear: [
      ['Blue smoke after long idling', 'hard seals.'],
      ['Oil consumption without leaks', 'oil runs down the stems.'],
    ],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Spring steel',
    what: 'Sixteen springs around the valve stems, each held by a plate at the top.',
    purpose: 'They close the valves and keep the rollers pressed to the cams, also at 6,500 rpm.',
    note: 'With the low lobe the valve opens less and the spring is pressed less. This saves work at part load, which means fuel.',
    wear: [
      ['Misfire at high speed', 'a tired spring.'],
      ['Loud ticking and loss of power', 'a broken spring.'],
    ],
  },
  lifters: {
    name: 'Hydraulic Lifters',
    material: 'Steel, filled with oil',
    what: 'Sixteen small cylinders that stand in the head. Each one carries a finger on its round tip.',
    purpose:
      'Oil pressure pushes them out until there is no play between finger and valve. Valve play never has to be set.',
    note: 'They stand still while the fingers rock on them. This is lighter than a lifter that has to travel with the valve.',
    wear: [
      ['Ticking after a start', 'a lifter has lost its oil.'],
      ['Ticking that stays', 'a worn lifter or dirty oil.'],
    ],
    service: [
      'Before the cover goes on, check that every finger sits on its lifter. Then turn the engine at least two turns by hand (LI01.30-P-072328).',
    ],
  },
  intakefingers: {
    name: 'Intake Rocker Fingers',
    material: 'Steel with a narrow roller',
    what: 'Eight levers between the intake cam and the valves. One end rocks on a lifter, the other pushes the valve.',
    purpose:
      'A roller in the middle follows the cam with little friction. The lever makes the valve move further than the roller.',
    note: 'Two lobes lie side by side above each finger, so its roller is narrower than on the exhaust side. This is the easy way to tell them apart.',
    wear: [
      ['Ticking on one cylinder', 'a worn roller.'],
      ['Finger has fallen off', 'the lifter was empty during assembly.'],
    ],
    service: [
      'The intake side has the narrower roller. Never swap them with the exhaust side, and mark their places (LI01.30-P-072328).',
    ],
  },
  exhaustfingers: {
    name: 'Exhaust Rocker Fingers',
    material: 'Steel with a wide roller',
    what: 'Eight levers between the exhaust cam and the valves. They look like those of the intake side, but the roller is wider.',
    purpose: 'They press the exhaust valves open. The roller turns on fine needles, so that the cam hardly rubs.',
    note: 'The exhaust cam has one lobe for each valve. Its roller may use the full width, and it has to push against more pressure.',
    wear: [
      ['Ticking on one cylinder', 'a worn roller.'],
      ['Worn cam lobe', 'a roller that no longer turns.'],
    ],
  },
  intakecam: {
    name: 'Intake Camshaft',
    material: 'Solid steel shaft with splines',
    what: 'The solid inner shaft of the intake side. It has splines on the outside, and two hollow sleeves with the lobes slide on it.',
    purpose: 'It turns the sleeves, and at its rear end a cam with four lobes drives the high-pressure fuel pump.',
    note: 'In most engines the lobes are part of the shaft. Here they can move endways, which gives the valves two heights of lift.',
    wear: [
      ['Fault code for the camshaft position', 'a slipped adjuster or a long chain.'],
      ['Low fuel pressure at high load', 'a worn pump cam at the rear.'],
    ],
  },
  camsleeves: {
    name: 'Cam Sleeves',
    material: 'Steel, two lobes for each valve',
    what: 'Two hollow sleeves on the intake camshaft. For every valve they hold a low lobe and a high lobe side by side.',
    purpose:
      'They slide by a few millimeters. Then the rollers run on the other lobe, and the valves open by a different height. Mercedes calls this CAMTRONIC.',
    note: 'The low lobe cuts the losses at part load, because the engine has less need to throttle its air. Audi does the same on the exhaust side for another reason.',
    wear: [
      ['Engine stays weak', 'a sleeve hangs on the low lobe.'],
      ['Jerk when accelerating', 'one sleeve shifts late.'],
    ],
  },
  exhaustcam: {
    name: 'Exhaust Camshaft',
    material: 'Steel tube with pressed-on lobes',
    what: 'The camshaft above the exhaust valves. Each valve has one lobe of fixed height.',
    purpose: 'It opens the eight exhaust valves, and its rear end drives the vacuum pump of the brakes.',
    note: 'A tube with pressed-on lobes is lighter than a solid shaft. Only the intake side can change its lift.',
    wear: [
      ['Ticking that follows engine speed', 'a worn lobe.'],
      ['Hard brake pedal', 'the drive of the vacuum pump is broken.'],
    ],
  },
  cambridges: {
    name: 'Camshaft Bearing Caps',
    material: 'Aluminum, two bolts each',
    what: 'Small bridges over the camshafts. Together with the head they form the round bearings.',
    purpose:
      'They hold the shafts down against the force of the valve springs. Oil under pressure keeps shaft and cap apart.',
    note: 'The caps are bored together with the head, so each one fits only in its own place. Numbers show where it belongs.',
    wear: [
      ['Camshaft hard to turn', 'caps mixed up or bolts tightened crooked.'],
      ['Scored bearing', 'too little oil at the top.'],
    ],
    service: [
      'Loosen all caps bit by bit, or the springs bend the shaft. Mercedes uses special tools to hold the camshafts down.',
    ],
  },
  covergasket: {
    name: 'Cover Gasket',
    material: 'Rubber',
    what: 'A molded rubber seal in the groove of the cylinder head cover. Rings in it also seal the shafts of the injectors and spark plugs.',
    purpose: 'It keeps the oil mist of the valve gear inside. At the same time it dampens the noise of the cover.',
    note: 'Each ring has its own job. If one around a spark plug leaks, oil collects at the coil and can cause misfires.',
    wear: [
      ['Oil on the exhaust manifold and a burnt smell', 'a hard gasket.'],
      ['Oil around a spark plug', 'a leaking ring in the middle.'],
    ],
  },
  cover: {
    name: 'Cylinder Head Cover',
    material: 'Die-cast aluminum',
    what: 'The cover over both camshafts. It carries the coils, the camshaft sensors, the oil filler and the actuator of the valve lift.',
    purpose: 'It closes the valve gear and holds many small parts in exactly the right place above the moving shafts.',
    note: 'The actuator in it must meet grooves in the sleeves below. A plastic cover would not hold this distance precisely enough.',
    wear: [
      ['Oil at the edge', 'an old gasket or a bent cover.'],
      ['Oil mist at a sensor', 'a hard rubber ring.'],
    ],
    service: ['It comes off before the timing can be set (StarTuned 2022).'],
  },
  liftactuator: {
    name: 'Valve Lift Actuator',
    material: 'Two solenoids in one housing',
    what: 'A round black housing on top of the cover, above the intake camshaft. Two thin pins point down from it.',
    purpose:
      'When a pin drops, it falls into a groove of the turning sleeves. The slanted groove then pushes the sleeves to the other lobe.',
    note: 'The maker describes this place on the cover. The force for the shift comes from the turning camshaft, so the magnets can be tiny.',
    wear: [
      ['Fault code for the valve lift', 'a pin sticks or a magnet has failed.'],
      ['High fuel consumption', 'the engine stays on the high lobe.'],
    ],
  },
  cableduct: {
    name: 'Cable Duct',
    material: 'Plastic',
    what: 'A flat black channel along the middle of the engine. It lies between the coils and the injectors.',
    purpose:
      'It holds the cables of both in place, away from hot and moving parts. Clips keep each branch at its own cylinder.',
    note: 'Injector cables carry high voltage in short pulses. In a fixed channel they cannot rub through, and they disturb the sensor cables less.',
    wear: [
      ['Misfire that comes and goes', 'a cable rubbed through beside the duct.'],
      ['Rattle from above', 'a broken clip.'],
    ],
  },
  enginecover: {
    name: 'Engine Cover',
    material: 'Plastic with foam below',
    what: 'A large plastic cover on top of the engine. It stands on four rubber feet and is just pulled off.',
    purpose: 'It dampens the ticking of the injectors and the high-pressure pump, and keeps dirt off the cables.',
    note: 'It is no part that the engine needs to run. Yet without it a cold engine sounds clearly harsher.',
    wear: [
      ['Rattle from above', 'a rubber foot is missing.'],
      ['Burnt smell', 'foam has touched hot parts.'],
    ],
  },
} satisfies Partial<M264Text['parts']>;
