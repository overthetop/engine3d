import type { BmwText } from '../../catalog';

export const topEnd = {
  gasket: {
    name: 'Head Gasket',
    material: 'Layers of steel, fire rings around the bores',
    what: 'A thin sheet between block and cylinder head, with six large holes for the bores and small ones for coolant and oil.',
    purpose:
      'It keeps combustion gas, coolant and oil apart. The rings around the bores are a little thicker, so the pressure is highest where the hot gas must stay in.',
    note: 'The gap between two bores is only 4 mm wide, so the gasket has little sealing surface there. After overheating, it usually fails at this place first.',
    wear: [
      ['White smoke and falling coolant level', 'coolant leaks into a cylinder.'],
      ['Rough running on two neighboring cylinders', 'the gasket has burned through between them.'],
    ],
    service: [
      'The parts catalog lists one thickness, 0.64 mm.',
      'BMW forbids machining the head, so no thicker gasket is offered for it.',
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'Steel M11, 99 mm long',
    what: 'Fourteen bolts in two rows that hold the head on the block. They sit deep inside, under the camshafts.',
    purpose: 'They stretch like stiff springs and press the head on the gasket, against the push of combustion.',
    note: 'In most engines a wrench reaches these bolts past the camshafts. Here both camshafts must come out first.',
    wear: [
      ['White smoke after a head repair', 'bolts tightened unevenly.'],
      ['A bolt that turns without getting tight', 'a damaged thread in the block.'],
    ],
    service: [
      'Fourteen bolts M11 × 99 with separate washers.',
      'Two smaller bolts at the front join head and timing case. Do not forget them before you lift the head.',
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Cast aluminum, one piece',
    what: 'The aluminum casting above the block. Air comes in on one side and exhaust leaves on the other.',
    purpose:
      'Its underside forms the roof of six combustion chambers, sloped like a tent. The spark plug sits in the middle, so the flame has an equally short way everywhere.',
    note: 'Coolant flows across the head from the hot exhaust side to the intake side, so every cylinder gets equally cool coolant. It leaves through three outlets under the throttles.',
    wear: [
      ['Coolant in the oil or oil in the coolant', 'a crack, or a leaking gasket.'],
      ['Head no longer flat', 'overheating.'],
    ],
    service: [
      'BMW does not permit the sealing face to be machined.',
      'Besides the head bolts, the upper bolt of the guide rail must come out. Renew its sealing ring.',
      'Coolant system: 2 bar.',
    ],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Steel, 35 mm',
    what: 'Twelve large valves on the intake side, two for each cylinder. Their stems are 6 mm thick.',
    purpose:
      'They let the mixture into the cylinder and then seal it. The pressure of combustion presses them onto their seats.',
    note: 'They are larger than the exhaust valves, since the air is only sucked in, but the exhaust gas is pushed out by the piston.',
    wear: [
      ['Weak compression', 'a valve does not close because of carbon, wear or too small a gap.'],
      ['Popping in the intake', 'a leaking intake valve.'],
    ],
    service: ['Head 35 mm, stem 6 mm, lift 12 mm.', 'They open for 260° of crankshaft rotation.'],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Steel, hollow stems filled with sodium',
    what: 'Twelve valves on the exhaust side, two for each cylinder. The gas makes them glow at full power.',
    purpose:
      'They let the burned gas out. Sodium inside melts and splashes up and down, and carries heat from the head to the stem.',
    note: 'Hollow valves are lighter and stay cooler. They need care, though, because sodium burns when it touches water.',
    wear: [
      ['Weak compression in one cylinder', 'a burned edge.'],
      ['Ticking exhaust and rough idle', 'a gap that has become too small.'],
    ],
    service: [
      'Head 30.5 mm, stem 6 mm, lift 12 mm.',
      'Never cut, grind or scrap them like normal valves: sodium reacts violently with water.',
    ],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Steel wire, wound more tightly at one end',
    what: 'Two springs around every valve, one inside the other. Together there are 48.',
    purpose:
      'They close the valve and keep the finger on its lobe. Two springs with different rhythms stop each other from swinging.',
    note: 'The coils lie closer together at one end. The more the spring is pressed, the stiffer it gets, which is needed at 8,000 rpm.',
    wear: [
      ['Loss of power at top speed', 'tired springs let the valves flutter.'],
      ['Clatter from one cylinder', 'a broken spring.'],
    ],
    service: ['The stripes of paint point down toward the head.', 'Replace the inner and outer spring together.'],
  },
  fingers: {
    name: 'Cam Followers',
    material: 'Steel, hard coating',
    what: '24 small levers between the lobes and the valves. Each swings on a shaft beside the camshaft.',
    purpose: 'The lobe presses on the curved back, and the end pushes the valve open.',
    note: 'They weigh far less than the bucket tappets of many engines, so the valves still follow at 8,000 rpm. In return, their gap has to be checked.',
    wear: [
      ['Ticking from the top', 'too much gap.'],
      ['Uneven idle', 'a worn back, often from old oil.'],
    ],
    service: [
      'They are all alike, but each has run in on its own lobe. Mark its place before you take it out.',
      'A spring clip holds each pair. Push it aside to reach the shim.',
    ],
  },
  fingershafts: {
    name: 'Follower Shafts',
    material: 'Hollow steel',
    what: 'Two shafts along the head, one for the followers of each side.',
    purpose:
      'The followers swing on them. Oil flows inside the shafts and reaches every follower through a small hole.',
    note: 'The exhaust shaft has a second job: it brings the oil to the bearings of both camshafts. A clogged shaft therefore harms the camshafts too.',
    wear: [
      ['Ticking of many valves at once', 'too little oil reaches the shafts.'],
      ['Tight followers', 'varnish from old oil.'],
    ],
    service: [
      'One bolt at the rear keeps each shaft from turning.',
      'Threaded plugs at the rear of the head give access for pulling the shafts out.',
    ],
  },
  shims: {
    name: 'Shims and Spring Retainers',
    material: 'Hardened steel, shims of 9 mm',
    what: '24 small round plates, one on the tip of each valve. Around each sits the retainer that holds the springs, locked to the stem by two keepers.',
    purpose:
      'The thickness of the shim sets the gap between lobe and follower. Without a gap the valve would not close when it gets hot.',
    note: 'Many engines set this gap by oil pressure. The S54 leaves that out to save weight, so the gap must be measured at the inspection.',
    wear: [
      ['Ticking that gets louder over the years', 'the gap has grown.'],
      ['Weak compression when hot', 'the gap is too small.'],
    ],
    service: [
      'Gap with the engine below 35 °C: intake 0.18 to 0.23 mm, exhaust 0.28 to 0.33 mm.',
      'Shims come in 23 sizes from 1.72 to 2.60 mm, in steps of 0.04 mm.',
    ],
  },
  intakecam: {
    name: 'Intake Camshaft',
    material: 'Hollow cast iron, hardened lobes',
    what: 'A hollow shaft with twelve lobes that opens the intake valves. Seven bearings carry it.',
    purpose:
      'The chain turns it at half the speed of the crankshaft. The shape of the lobes decides how far and how long the valves open.',
    note: 'VANOS can turn it by 60° of the crankshaft. Early opening gives torque at low speed, late opening power at high speed.',
    wear: [
      ['Uneven idle and ticking', 'worn lobes, often from old oil.'],
      ['Fault code for its position', 'check VANOS and the sensor at its rear end.'],
    ],
    service: [
      "Remove and fit it only with BMW's press for camshafts, 11 4 380. Otherwise it can break.",
      'For fitting, the lobes of cylinder 1 point inward.',
      'A pin of the timing tool fits into its rear end.',
    ],
  },
  exhaustcam: {
    name: 'Exhaust Camshaft',
    material: 'Hollow cast iron, hardened lobes',
    what: 'A hollow shaft with twelve lobes that opens the exhaust valves. Seven bearings carry it.',
    purpose: 'It opens the way for the burned gas. Fine grooves in the lobes bring oil to the followers.',
    note: 'VANOS can turn it by 45° of the crankshaft. Its chain wheel also drives the pump of the VANOS unit.',
    wear: [
      ['Ticking from the exhaust side', 'worn lobes or followers.'],
      ['Loss of VANOS', 'check the drive of its pump at the front.'],
    ],
    service: [
      'It is not the same as the intake camshaft. Mark both before you take them out.',
      "Use BMW's press 11 4 380.",
      'At rest it stands at 83°, fully advanced.',
    ],
  },
  camcaps: {
    name: 'Camshaft Bearing Caps',
    material: 'Aluminum, thrust bearing of forged steel',
    what: 'Six caps over each camshaft. At the front, a forged bearing in two halves holds the camshaft lengthwise.',
    purpose:
      'They hold the camshafts down against the push of the valve springs. Oil under pressure forms the film in them.',
    note: 'Caps and head were machined together. A damaged bearing therefore means a new head.',
    wear: [
      ['Knocking from the top', 'worn bearings.'],
      ['A camshaft that is hard to turn', 'caps in the wrong place.'],
    ],
    service: [
      'The marks show the place: E2 to E7 for the intake, A2 to A7 for the exhaust, counted from the front.',
      'The front bearing has no mark and is not sold alone.',
    ],
  },
  sensorwheels: {
    name: 'Camshaft Sensor Wheels',
    material: 'Steel',
    what: 'A small wheel with lugs at the rear end of each camshaft.',
    purpose:
      'When a lug passes the sensor, its signal switches. The computer compares it with the crankshaft and knows how far VANOS has turned.',
    note: 'The intake wheel has six lugs, and the exhaust wheel has seven, so the computer can tell the cylinders apart at once.',
    wear: [
      ['Fault code for a camshaft sensor', 'a loose or bent wheel.'],
      ['Engine starts late', 'the computer cannot find cylinder 1.'],
    ],
    service: ['One bolt M16 × 1.5 holds each wheel.', 'The sensors have sealing rings of 17 × 3 mm.'],
  },
  cover: {
    name: 'Valve Cover',
    material: 'Cast metal, black wrinkle paint',
    what: 'The lid over the camshafts. Between its two humps runs a channel in which the six ignition coils sit.',
    purpose: 'It keeps the oil in, and dirt and water out. At the front it also covers the wheels of the camshafts.',
    note: 'In the car a plastic trim hides the coils. It is left out here, so that you can see them and their wires.',
    wear: [
      ['Smell of burnt oil', 'the gasket leaks onto the hot exhaust.'],
      ['Oil in the spark plug holes', 'a seal ring around a plug tube has hardened.'],
    ],
    service: [
      'Thirteen nuts M7 with rubber washers hold it. A few small screws join it to the front end.',
      'Work out from the middle when you tighten them.',
    ],
  },
  covergasket: {
    name: 'Valve Cover Gasket',
    material: 'Rubber',
    what: 'A seal around the edge of the cover and six rings around the spark plug tubes.',
    purpose: 'It keeps the oil inside. It also decouples the cover, so less noise of the valves gets out.',
    note: 'The rubber gets hard from heat. Since the cover comes off for every check of the valve gap, a new set is always part of that job.',
    wear: [
      ['Oil on the exhaust manifold and smoke', 'the edge leaks.'],
      ['Oil in the spark plug tubes', 'the rings have hardened.'],
    ],
    service: ['The set has one edge seal and six rings. The rubber washers under the nuts are renewed as well.'],
  },
  oilcap: {
    name: 'Oil Filler Cap',
    material: 'Plastic with a rubber ring',
    what: 'The screw cap at the front of the valve cover, on the exhaust side.',
    purpose:
      'It closes the opening for new oil. It must be airtight, because the crankcase is kept slightly below the pressure outside.',
    note: 'Here is the first clue for a buyer: yellow foam under the cap comes from many short trips, or from coolant in the oil.',
    wear: [
      ['Uneven idle and a hiss', 'the ring no longer seals.'],
      ['Yellow foam below it', 'water in the oil.'],
    ],
    service: ['Use only SAE 10W-60. From the lower to the upper mark of the dipstick it takes about 1.3 l.'],
  },
  separator: {
    name: 'Oil Separator',
    material: 'Plastic box with a labyrinth',
    what: 'A box on the valve cover. A hose leads from it to the intake plenum.',
    purpose:
      'Gas that slips past the rings collects under the cover. In the labyrinth its oil settles, and the engine burns the gas again.',
    note: 'The vacuum in the plenum draws the gas out. The box has no moving parts, only walls that the oil clings to.',
    wear: [
      ['Oil inside the plenum', 'the separator is full of sludge.'],
      ['Whistle and high idle', 'a torn hose.'],
    ],
    service: [
      'Five screws M6 × 20 hold it.',
      'Renew the rubber seal below it.',
      'Oil that has collected in the plenum runs through a line of its own into the tube of the dipstick.',
    ],
  },
  oilreturn: {
    name: 'Oil Return Pipe',
    material: 'Steel tube with a short hose',
    what: 'A thin pipe from the separator down to the oil pan. It passes between the two exhaust manifolds.',
    purpose:
      'The oil that was separated from the gas flows back through it. Otherwise the engine would draw it in and burn it.',
    note: 'It runs close to very hot pipes, so it is made of steel. Only the short joint is rubber.',
    wear: [
      ['Oil in the intake', 'the pipe is clogged and the oil cannot flow back.'],
      ['Smell of burnt oil', 'the short hose has cracked.'],
    ],
    service: [
      'Check that it is free whenever the cover is off.',
      'Two pipes and a hollow bolt with rings of 12 × 15 mm belong to it.',
    ],
  },
} satisfies Partial<BmwText['parts']>;
