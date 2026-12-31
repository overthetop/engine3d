import type { TsiText } from '../../catalog';

export const topEnd = {
  timingbelt: {
    name: 'Timing Belt',
    material: 'Rubber with fibers inside',
    what: 'A toothed belt that joins the crankshaft to both camshafts at the front of the engine.',
    purpose:
      'It turns the camshafts at exactly half the speed of the crankshaft, so that the valves open at the right moment.',
    note: 'The Audi and the BMW use chains. A belt runs more quietly and needs no oil, but it must stay dry.',
    wear: [
      ['Cracks or missing teeth', 'replace it at once. If it breaks, valves and pistons can collide.'],
      ['Oil on the belt', 'leaking seal of a shaft.'],
    ],
    service: ['The timing is set with the camshaft clamp VAS 611 007.'],
  },
  tensioner: {
    name: 'Belt Tensioner and Guide Roller',
    material: 'Steel and plastic',
    what: 'Two smooth rollers that press on the back of the belt. The larger one has a spring.',
    purpose:
      'The spring keeps the belt tight when it grows warm and when it ages. The small roller leads it around the engine mount.',
    note: 'The tensioner sits on the side where the belt is slack: the crankshaft pulls on the other side.',
    wear: [
      ['Whistling or rumbling at the front', 'worn bearing in a roller.'],
      ['Belt flutters', 'the spring has lost its force.'],
    ],
  },
  crankwheel: {
    name: 'Crankshaft Belt Wheel',
    material: 'Sintered steel',
    what: 'The small toothed wheel on the crankshaft that drives the timing belt.',
    purpose: 'It has 22 teeth in this model, half as many as the wheels above. So the camshafts turn half as fast.',
    note: 'A key and the large bolt of the damper hold it. If that bolt is loose, the whole timing can shift.',
    wear: [
      ['Engine runs rough after belt work', 'the wheel sits askew or without its key.'],
      ['Belt wears at one edge', 'damaged rim.'],
    ],
  },
  intakeadjuster: {
    name: 'Intake Cam Adjuster',
    material: 'Steel, driven by oil pressure',
    what: 'The toothed wheel on the intake camshaft, with vanes inside.',
    purpose:
      'Oil pressure turns the camshaft against the wheel by up to 70° of the crankshaft. That moves the moment when the valves close.',
    note: 'Early closing makes the Miller cycle. For more power the adjuster lets the valves close later.',
    wear: [
      ['Rattle after a start', 'the lock inside does not hold.'],
      ['Weak pulling at low speed', 'the adjuster is stuck.'],
    ],
    service: ['The bolt in the middle has a right-hand thread, says the family manual.'],
  },
  exhaustadjuster: {
    name: 'Exhaust Cam Adjuster',
    material: 'Steel, driven by oil pressure',
    what: 'The toothed wheel on the exhaust camshaft. A spring at its front helps to turn it back.',
    purpose:
      'It moves the exhaust valves by up to 40° of the crankshaft. That controls how much burned gas stays in the cylinder.',
    note: 'The spring works against the drag of the camshaft, so that the adjuster finds its locked position when the engine stops.',
    wear: [
      ['Rough idle', 'the adjuster does not return to its lock.'],
      ['Fault code for cam position', 'low oil pressure or dirt in its valve.'],
    ],
  },
  uppercover: {
    name: 'Upper Timing Cover',
    material: 'Plastic',
    what: 'The black cover over both camshaft wheels and the upper half of the timing belt.',
    purpose: 'It keeps dirt and fingers away from the belt and dampens its sound. Oil pressure does not reach here.',
    note: 'Because the belt runs dry, a light cover with a simple seal is enough. The case of the Audi must hold oil.',
    wear: [
      ['Scraping noise', 'a broken clip, and the cover touches the belt.'],
      ['Dirt on the belt', 'missing seal.'],
    ],
    service: [
      'A string of digits for the tolerances is printed on the timing cover. Copy it before you replace the cover.',
    ],
  },
  lowercover: {
    name: 'Lower Timing Cover',
    material: 'Plastic',
    what: 'The long cover over the belt from the camshaft wheels down to the crankshaft.',
    purpose: 'It protects the belt from water and stones, which come from the road below.',
    note: 'The damper sits in front of it, so that must come off first. The outline of the cover is an estimate.',
    wear: [
      ['Squeaking in wet weather', 'water gets in at a crack.'],
      ['Chirping', 'a small stone between belt and wheel.'],
    ],
  },
  mount: {
    name: 'Engine Mount Bracket',
    material: 'Cast aluminum',
    what: 'A strong arm in front of the timing covers. The engine hangs on it at this end.',
    purpose: 'It leads the weight of the engine and its torque into the body of the car.',
    note: 'The belt runs behind this bracket. The engine must be held from below before the bracket is taken off.',
    wear: [
      ['Clunk when pulling away', 'loose bolts or a torn mount.'],
      ['Vibration at idle', 'the rubber of the mount has aged.'],
    ],
  },
  gasket: {
    name: 'Head Gasket',
    material: 'Steel layers',
    what: 'A thin gasket of steel sheets between block and head, with a raised bead around each bore.',
    purpose: 'It seals the gas in the cylinder and keeps oil and coolant apart where they pass from block to head.',
    note: 'The beads are flattened when the head is tightened. That works only once, so a gasket is never used again.',
    wear: [
      ['White smoke and lost coolant', 'the gasket leaks into a cylinder.'],
      ['Bubbles in the coolant', 'gas gets past the bead.'],
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'High-strength steel',
    what: 'Ten long bolts that press the head on the block. In the model they sit under the camshaft housing.',
    purpose:
      'They must hold against the gas pressure of all cylinders, hot and cold. For that they are stretched like springs.',
    note: 'Bolts that were stretched once are usually replaced. The model does not show their order or torque.',
    wear: [
      ['Coolant at the joint', 'bolts tightened unevenly.'],
      ['Head gasket fails again', 'old bolts were used again.'],
    ],
  },
  head: {
    name: 'Cylinder Head',
    material: 'Cast aluminum',
    what: 'The aluminum casting over the cylinders, with ports, chambers and valves. The exhaust manifold is part of it.',
    purpose: 'It closes the chambers and leads air in and exhaust out. Coolant flows around the hot manifold.',
    note: 'The built-in manifold heats the coolant quickly and cools the exhaust before the turbo. The valves lean by 13° and 18.54°.',
    wear: [
      ['Coolant and oil mix', 'a crack, or the gasket.'],
      ['Uneven compression', 'burned valve seats.'],
    ],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Steel',
    what: 'Eight valves on the intake side, two for each cylinder. They lean by 13°.',
    purpose: 'They let in the air and seal the chamber during combustion. The spring presses each one on its seat.',
    note: 'They close up to 70° before the piston reaches the bottom. That short time is the heart of the Miller cycle.',
    wear: [
      ['Weak compression', 'a valve does not seal.'],
      ['Rough running when cold', 'carbon on the backs of the valves.'],
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Hollow steel with sodium',
    what: 'Eight valves on the exhaust side, two for each cylinder. They lean by 18.54°.',
    purpose:
      'They let out gas of up to 950 °C. Sodium inside melts, shakes in the stem and carries heat from the head to the guide.',
    note: 'The training manual says that the exhaust valves are filled with sodium. The intake valves stay cooler and do not need it.',
    wear: [
      ['Loss of compression', 'burned edge of a valve.'],
      ['Ticking under load', 'bent valve.'],
    ],
    service: ['Do not cut or scrap these valves like others. Sodium burns when it meets water.'],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Spring steel',
    what: 'Sixteen springs, each with a retainer and two small keepers on the stem.',
    purpose: 'They close the valves and keep the fingers in touch with the cams, at any speed.',
    note: 'The keepers sit in a groove of the stem. They fly far when they jump out, so cover the open oil passages first.',
    wear: [
      ['Misfires at high speed', 'weak or broken spring.'],
      ['Loud clatter and loss of power', 'a valve has dropped after its keepers came out.'],
    ],
  },
  fingers: {
    name: 'Roller Fingers and Hydraulic Lifters',
    material: 'Pressed steel, steel rollers',
    what: 'Sixteen levers between cams and valves. Each rocks on a small hydraulic element.',
    purpose:
      'The cam pushes on the roller, and the end of the finger opens the valve. Oil in the element takes up all play.',
    note: 'There is nothing to adjust. The elements stand on the outer side of the valves, as in the training manual.',
    wear: [
      ['Ticking after a long rest', 'air in an element. It should fade soon.'],
      ['Constant ticking', 'worn roller or dead element.'],
    ],
  },
  intakecam: {
    name: 'Intake Camshaft',
    material: 'Steel tube with pressed-on lobes',
    what: 'The hollow shaft over the intake valves, with two lobes for each cylinder.',
    purpose:
      'Each lobe pushes on a finger and opens a valve by a few millimeters. The shape decides how the engine breathes.',
    note: 'Volkswagen says that the hybrid has a newly designed intake camshaft. Its exact shape is not published, so lift and timing are estimates.',
    wear: [
      ['Ticking that follows half the engine speed', 'worn lobe.'],
      ['Rough running and fault code', 'the sensor ring has moved.'],
    ],
    service: ['It cannot be replaced alone. It comes with the complete camshaft housing.'],
  },
  exhaustcam: {
    name: 'Exhaust Camshaft',
    material: 'Steel tube with pressed-on lobes',
    what: 'The hollow shaft over the exhaust valves. It also drives two pumps.',
    purpose:
      'Besides the valve lobes it has four lobes for the high-pressure fuel pump. Its rear end drives the coolant pump with a belt.',
    note: 'Four pump lobes mean four strokes per turn, one for each injection of the four cylinders.',
    wear: [
      ['Fuel pressure drops', 'worn pump lobe or roller.'],
      ['Coolant pump stands still', 'broken wheel or belt at its rear end.'],
    ],
    service: ['It cannot be replaced alone. It comes with the complete camshaft housing.'],
  },
  camhousing: {
    name: 'Camshaft Housing',
    material: 'Die-cast aluminum',
    what: 'The top of the engine. Both camshafts turn inside this closed housing.',
    purpose:
      'It holds the camshafts down against the valve springs, and carries the coils, the fuel pump and the breather.',
    note: 'The bearings are closed rings. At the factory the shafts are cooled and the parts pressed on them inside the housing.',
    wear: [
      ['Oil along the edge', 'leaking sealing surface.'],
      ['Oil in the tubes of the plugs', 'worn seal.'],
    ],
    service: [
      'Housing and camshafts are one spare part.',
      'A square code on the housing holds the tolerances. The scan tool asks for them after a replacement.',
    ],
  },
  cambearings: {
    name: 'Camshaft Ball Bearings',
    material: 'Steel balls, wire rings',
    what: 'A ball bearing at the belt end of each camshaft. The other bearings are plain.',
    purpose:
      'The timing belt pulls hard on the ends of the shafts. Balls carry this load with less friction than a film of oil.',
    note: 'A wire ring holds each bearing in the housing. The rest of the shaft turns directly in the aluminum.',
    wear: [
      ['Howling from the top front', 'worn ball bearing.'],
      ['Oil behind the timing cover', 'leaking seal at the shaft.'],
    ],
    service: ['The family manual says that these bearings cannot be replaced on their own.'],
  },
  camsolenoids: {
    name: 'Valves for the Cam Adjusters',
    material: 'Solenoid valves',
    what: 'Two valves on top of the camshaft housing, close to the belt end.',
    purpose:
      'They lead oil to one or the other side of the vanes in the adjusters. The engine computer sets them with short pulses.',
    note: 'Their place comes from a small picture in the training manual, so it is only partly certain.',
    wear: [
      ['Fault code for cam position', 'dirt in a valve.'],
      ['Rough idle after an oil change', 'wrong oil or a sticking valve.'],
    ],
  },
  breather: {
    name: 'Crankcase Breather Module',
    material: 'Plastic',
    what: 'The black box on top of the camshaft housing, with a round valve under its lid.',
    purpose: 'It keeps the crankcase at about 90 mbar below the outside air, and sends the cleaned gas to be burned.',
    note: 'Two flaps choose the way: to the intake ports without boost, or in front of the turbo with boost.',
    wear: [
      ['Whistling and rough idle', 'torn membrane in the round valve.'],
      ['Oil at the seals', 'pressure in the crankcase is too high.'],
    ],
  },
  oilcap: {
    name: 'Oil Filler Cap',
    material: 'Plastic with rubber seal',
    what: 'The cap on the filler neck, on top of the engine.',
    purpose: 'Oil is filled in here. Fresh air for the crankcase also enters through this neck.',
    note: 'Because the crankcase is under slight vacuum, a missing or leaking cap disturbs the idle speed.',
    wear: [
      ['Whistling at the cap', 'hardened seal.'],
      ['White slime inside the cap', 'water from many short trips.'],
    ],
  },
} satisfies Partial<TsiText['parts']>;
