import type { BmwText } from '../../catalog';

export const timing = {
  timingchain: {
    name: 'Timing Chain',
    material: 'Double roller chain',
    what: 'A chain with two rows of rollers at the front of the engine. It runs from the crankshaft up to both camshafts.',
    purpose: 'It turns the camshafts at half the speed of the crankshaft and keeps valves and pistons in step.',
    note: 'A rubber belt would be quieter, but would have to be replaced regularly. This chain normally lasts as long as the engine.',
    wear: [
      ['Rattling for a moment after starting', 'the tensioner loses its oil.'],
      ['Engine out of time', 'worn rails or a stretched chain. Valves and pistons may collide.'],
    ],
    service: [
      'Lock the crankshaft with piston 1 at the top before you open the drive.',
      'Never turn the crankshaft or a camshaft alone while the chain is off.',
    ],
  },
  crankwheel: {
    name: 'Crankshaft Sprockets',
    material: 'Hardened steel',
    what: 'Two wheels on the nose of the crankshaft. The front one has two rows of teeth for the timing chain, the rear one drives the oil pump.',
    purpose:
      'They take the turning of the crankshaft to both chains. The hub of the damper presses them against the shaft.',
    note: 'With 14 teeth here and 28 on the camshafts, the camshafts turn exactly half as fast. The oil pump turns as fast as the crankshaft.',
    wear: [
      ['Whine that rises with speed', 'worn teeth.'],
      ['New chain rattles soon', 'an old wheel was left in.'],
    ],
    service: [
      'Look at the teeth whenever the chain is off. Hooked or shiny flanks mean that chain and wheels are replaced together.',
    ],
  },
  camwheels: {
    name: 'Camshaft Sprockets',
    material: 'Steel, hubs with slanted teeth',
    what: 'Two wheels at the front of the camshafts. Each sits on a hub with slanted teeth inside.',
    purpose:
      'The chain turns them, and the VANOS shafts pass the motion on to the camshafts. When a shaft slides, wheel and camshaft twist against each other.',
    note: 'In a normal engine the wheel is bolted firmly to the camshaft. Here a thin spring plate only presses it on, so it can turn by up to 60° of the crankshaft.',
    wear: [
      ['Rattling at idle', 'worn teeth, or screws that have come loose.'],
      ['Fault code for the camshaft position', 'the wheel has slipped on its hub.'],
    ],
    service: [
      'Six screws M6 hold each wheel. Tighten them fully only while VANOS is being timed.',
      'The exhaust wheel has two holes for the lugs of the VANOS pump. Line them up.',
    ],
  },
  guiderail: {
    name: 'Guide Rail',
    material: 'Aluminum with a plastic face',
    what: 'The straight rail beside the chain on the intake side, between the crankshaft and the intake camshaft.',
    purpose: 'This side of the chain pulls. The rail keeps it from swinging and leads it straight to the wheel.',
    note: 'It is made of aluminum, because the chain pulls hard here. The two rails on the other side have to give way instead.',
    wear: [
      ['Rattling at the front', 'the face is worn or broken.'],
      ['Bits of plastic in the oil pan', 'a rail is breaking up.'],
    ],
    service: [
      'One of its bolts passes through the head. Take it out before you lift the head, and renew its copper ring.',
    ],
  },
  tensionrails: {
    name: 'Tension Rails',
    material: 'Plastic face on metal',
    what: 'Two rails beside the chain on the exhaust side, a long one below and a short one above.',
    purpose:
      'The tensioner presses on the long rail. It bends the slack side of the chain inward and takes up its play.',
    note: 'Three holes in the long rail let oil from the tensioner drip on the chain. Few chains get their own oil supply like that.',
    wear: [
      ['Rattling after a cold start', 'the face is worn through.'],
      ['Chain marks in the timing case', 'a rail has broken.'],
    ],
    service: [
      'They can be reached only with the timing case removed. Replace all three rails together with the chain.',
    ],
  },
  tensioner: {
    name: 'Chain Tensioner',
    material: 'Steel piston with spring',
    what: 'A thick screw on the exhaust side of the timing case. Inside is a piston with a spring and oil behind it.',
    purpose:
      'The spring holds the chain tight right after starting. Then oil pressure takes over, and the oil also calms the swinging of the chain.',
    note: 'It comes out from outside, without opening the engine. So it is the first thing to replace when the chain rattles.',
    wear: [
      ['Rattling for a few seconds after starting', 'the piston no longer holds its oil.'],
      ['Oil around the large hexagon', 'an old sealing ring.'],
    ],
    service: [
      'Use a new sealing ring of 26 × 31 mm.',
      'Its spring pushes. Hold it back while you unscrew the last thread.',
    ],
  },
  timingcase: {
    name: 'Timing Case',
    material: 'Die-cast aluminum',
    what: 'The cover at the front of the block. It closes the lower part of the chain and carries the coolant pump.',
    purpose: 'It keeps the oil of the chain inside. The hub of the damper passes through a rubber seal in it.',
    note: 'It ends at the joint of the head. The head reaches forward above it and holds the upper part of the chain itself.',
    wear: [
      ['Oil on the belts', 'the front seal leaks.'],
      ['Oil at the edge of the case', 'a hardened gasket.'],
    ],
    service: [
      'Front seal: 48 × 65 × 10 mm. It can be replaced with the case in place.',
      'Two paper gaskets, and sealing compound where the joints of head and pan meet.',
    ],
  },
  vanos: {
    name: 'Double VANOS Unit',
    material: 'Aluminum housing, oil at 100 bar',
    what: 'The unit on the front of the head that turns both camshafts while the engine runs. It has one cylinder in line with each camshaft.',
    purpose:
      'Oil pushes a piston, and the piston slides a shaft with slanted teeth. The valves open earlier or later, for torque at low speed and power at high speed.',
    note: 'Most such systems work with normal oil pressure. This one makes 100 bar with its own pump, so it moves the camshafts within a fraction of a second.',
    wear: [
      ['Weak pulling below 4,000 rpm', 'hardened seals let the pressure escape.'],
      ['Rattling at idle', 'play in the drive of the pump or in the gears.'],
    ],
    service: [
      'Intake: 70 to 130°, at rest 130°. Exhaust: 83 to 128°, at rest 83°.',
      'The valve that sets the 100 bar must not be adjusted.',
      'BMW tests the unit off the car with compressed air of 2 to 8 bar.',
    ],
  },
  vanospistons: {
    name: 'VANOS Pistons',
    material: 'Steel with plastic seal rings',
    what: 'One round piston for each camshaft, inside the cylinders of the VANOS unit.',
    purpose:
      'Oil at 100 bar always presses on the small side and holds the piston at rest. When the valves let oil to the larger side, the piston moves.',
    note: 'The piston stands still while the shaft in it turns with the camshaft. A small bearing between them takes the thrust.',
    wear: [
      ['Slow or missing adjustment', 'the seal rings have hardened.'],
      ['Clatter that follows the engine speed', 'play in the bearing of the piston.'],
    ],
    service: ['Everything here must be spotless. A single fiber can block a valve of the unit.'],
  },
  vanosshafts: {
    name: 'VANOS Splined Shafts',
    material: 'Hardened steel',
    what: 'Two short shafts between the VANOS pistons and the camshafts. They have straight teeth at the rear and slanted ones in the middle.',
    purpose:
      'The straight teeth sit in the camshaft, the slanted ones in the wheel of the chain. Sliding the shaft therefore twists one against the other.',
    note: 'The idea is that of a screw. The steeper the teeth, the more the camshaft turns for the same path of the piston.',
    wear: [
      ['Rattling at idle', 'worn teeth.'],
      ['Camshaft position jumps', 'a shaft was put in one tooth off.'],
    ],
    service: [
      'Mark the position of shaft and wheel before you pull them apart. Off by one tooth, the timing is wrong.',
    ],
  },
  vanospump: {
    name: 'VANOS Oil Pump',
    material: 'Steel, pistons around a rotor',
    what: 'A small pump inside the VANOS unit, on the exhaust side. Its pistons lie around the shaft like the spokes of a wheel.',
    purpose: 'It makes a pressure of 100 bar. Two lugs of its drive disc reach into the wheel of the exhaust camshaft.',
    note: 'A small valve between head and unit lowers the engine oil to a steady 0.5 bar before it enters the pump. A rubber ring seals it.',
    wear: [
      ['Rattling at idle that stops with more speed', 'the lugs have worn play into their holes.'],
      ['Sudden loss of VANOS', 'a lug has broken off. Look for it in the pan.'],
    ],
    service: [
      'Turn the lugs of the disc to the holes of the wheel before the unit goes on. Never pull it on with the screws.',
    ],
  },
  vanossolenoids: {
    name: 'VANOS Solenoid Valves',
    material: 'Four valves in one block',
    what: 'A black block at the lower front edge of the VANOS unit. It holds four valves and has one connector.',
    purpose:
      'Two valves belong to each camshaft: one lets oil to the piston, the other lets it out again. The computer opens them in short pulses.',
    note: 'The four valves are one part and are replaced together. Fine filters in front of them catch dirt.',
    wear: [
      ['Fault code for one camshaft', 'a sticking valve or a bad contact.'],
      ['Camshafts adjust slowly', 'clogged filters.'],
    ],
    service: ['It comes off without removing the unit.', 'Renew the sealing plate behind it.'],
  },
  accumulator: {
    name: 'VANOS Accumulator',
    material: 'Steel bottle filled with nitrogen',
    what: 'A steel bottle on the exhaust side of the block, behind the compressor. A hose joins it to the VANOS unit.',
    purpose: 'It stores oil under pressure, held by the gas. When both camshafts move at once, it helps the pump.',
    note: 'The pump alone could not deliver so much oil in so short a time. The bottle fills up again while the camshafts stand still.',
    wear: [
      ['Rough idle just after starting', 'the gas has escaped.'],
      ['Oil at the hose', 'worn sealing rings at the hollow bolts.'],
    ],
    service: [
      "The oil inside can be under high pressure even with the engine off. Follow BMW's instructions before you open the line.",
      'Four sealing rings of 10 × 13.5 mm belong to the hose.',
    ],
  },
} satisfies Partial<BmwText['parts']>;
