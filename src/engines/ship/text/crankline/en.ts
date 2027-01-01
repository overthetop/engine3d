import type { ShipText } from '../../catalog';

export const crankline = {
  mains: {
    name: 'Main Bearing Caps',
    material: 'Forged steel, hydraulically tightened studs',
    what: 'Steel caps over the crankshaft’s main journals. Each one is held by four studs.',
    purpose: 'They hold the upper bearing shells and keep the shaft in its seat when a crank pulls upward.',
    note: 'Gas presses the shaft down almost all the time, so the caps carry much less load than the lower halves.',
    wear: [
      ['White metal flakes in the oil', 'the bearing breaks up.'],
      ['Cap moves against its stud', 'lost stud tension.'],
    ],
    service: [
      'Service letter SL09-509: measure clearance and crankshaft deflection once a year, but do not open a bearing without a reason.',
    ],
  },
  mainshells: {
    name: 'Main Bearing Shells',
    material: 'Steel with a thin layer of bearing metal',
    what: 'Two thin half rings around every journal, one in the bedplate and one in the cap.',
    purpose: 'Their soft surface carries the shaft on a film of oil and lets small bits of dirt sink in.',
    note: 'The lower half can be turned out around the shaft, once hydraulic jacks have lifted it a little.',
    wear: [
      ['Cracks or missing pieces at the edge', 'overload or a shaft out of line.'],
      ['Shiny lines all around', 'dirt in the oil.'],
    ],
    service: [
      'Service letter SL09-509: guiding life 96,000 hours. Check the edges with wire gauges once a year.',
      'Service letter SL12-552: normal wear is at most 0.01 mm in 10,000 hours.',
    ],
  },
  thrust: {
    name: 'Thrust Bearing Segments',
    material: 'Steel with white metal',
    what: 'Thick steel pads in front of and behind the collar on the rear end of the crankshaft.',
    purpose: 'They take the push of the propeller from the turning shaft and pass it on to the bedplate and the ship.',
    note: 'Each pad can tilt a little. That draws in a wedge of oil, and metal never touches metal.',
    wear: [
      ['Pad temperature rises quickly', 'too little oil or a damaged pad.'],
      ['Crankshaft moves too far along', 'worn pads.'],
    ],
    service: ['Service letter SL09-509: guiding life 96,000 hours. Check the clearance once a year.'],
  },
  crank: {
    name: 'Crankshaft',
    material: 'Forged steel, cranks shrunk onto the journals',
    what: 'The largest moving part: six cranks with their webs, shrunk together with the main journals into one shaft.',
    purpose: 'It turns the push of the connecting rods into rotation and drives the propeller without a gearbox.',
    note: 'It is built from many pieces, heated and shrunk together. A car’s crankshaft is forged or cast in one.',
    wear: [
      ['Web marks no longer in line', 'the shrink fit has slipped.'],
      ['Changed deflection', 'a worn bearing or a bent shaft.'],
    ],
    service: ['Project guide S50MC-C8: the crankshaft weighs 42.0 t.'],
  },
  damper: {
    name: 'Axial Vibration Damper',
    material: 'Steel',
    what: 'A collar on the front end of the crankshaft, which turns in a split housing filled with oil.',
    purpose:
      'Every firing makes the shaft shorter and longer by a tiny amount. Oil squeezed through a throttle brakes this.',
    note: 'This movement goes along the shaft, not around it. Long and slim cranks make it strong in an engine like this.',
    wear: [
      ['Alarm from the vibration monitor', 'no oil pressure or worn seals.'],
      ['Front casing shakes', 'damper without effect.'],
    ],
    service: ['Project guide S50MC-C8: with 5 or 6 cylinders, a monitor for axial vibration is required.'],
  },
  chain: {
    name: 'Camshaft Chain',
    material: 'Case-hardened steel',
    what: 'Two roller chains, side by side, from the crankshaft up to the camshaft at the rear end.',
    purpose:
      'They drive the camshaft at exactly the speed of the crankshaft, which opens the valves and works the fuel pumps.',
    note: 'In a two-stroke engine both shafts turn at the same speed. A four-stroke needs a camshaft at half speed.',
    wear: [
      ['Valves and fuel late on all cylinders', 'a stretched chain.'],
      ['Links with cracks or stiff joints', 'the chain is worn out.'],
    ],
    service: [
      'Service letter SL09-509: tighten it every 3,000–4,000 hours, a new one also after 500 and 1,500. Guiding life: 96,000 hours.',
    ],
  },
  chainwheels: {
    name: 'Chain Wheels',
    material: 'Steel',
    what: 'Two pairs of toothed wheels of the same size, one on the crankshaft and one on the camshaft.',
    purpose: 'Their teeth hold the chain in step, so that camshaft and crankshaft cannot slip against each other.',
    note: 'All wheels here have the same size. In a four-stroke engine the wheel on the camshaft has twice as many teeth.',
    wear: [
      ['Hooked or thin teeth', 'a worn or slack chain.'],
      ['Shiny sides', 'wheels out of line.'],
    ],
    service: ['Service letter SL09-509: look at them every 3,000–4,000 hours. Guiding life: 96,000 hours.'],
  },
  tightener: {
    name: 'Chain Tightener',
    material: 'Steel',
    what: 'A swinging arm with a third chain wheel, pulled by a long bolt with springs.',
    purpose: 'It takes up the slack as the chain wears, and keeps both chains from swinging in the long open run.',
    note: 'It does not work by itself. The crew tightens the bolt by the marks on the springs.',
    wear: [
      ['Chain swings although it was tightened', 'a broken spring.'],
      ['Marks no longer reachable', 'the chain is stretched too far.'],
    ],
  },
  guidebars: {
    name: 'Guide Bars and Oil Sprays',
    material: 'Steel with rubber',
    what: 'Long rubber-covered bars beside the straight runs of the chain, and pipes that spray oil onto it.',
    purpose: 'The bars stop the chain from swinging, and the oil cools and lubricates its rollers and the wheels.',
    note: 'The rubber only just touches the chain. Deep grooves show that the chain is loose.',
    wear: [
      ['Deep grooves in the rubber', 'a slack chain.'],
      ['Chain is dry and blue', 'a blocked spray pipe.'],
    ],
    service: ['Service letter SL09-509: guiding life of the bars 32,000 hours.'],
  },
  wheel: {
    name: 'Turning Wheel',
    material: 'Steel plate',
    what: 'The large toothed wheel on the rear flange of the crankshaft, with marks for every ten degrees.',
    purpose: 'It lets the turning gear move the engine, and sensors count its teeth to find out the speed.',
    note: 'It is not a flywheel: six heavy cranks and the propeller already keep the engine turning smoothly.',
    wear: [
      ['Broken tooth', 'the turning gear was engaged while the shaft moved.'],
      ['Loose bolts in the flange', 'lost tension.'],
    ],
  },
  turninggear: {
    name: 'Turning Gear',
    material: 'Electric motor with gearbox',
    what: 'An electric motor with a gearbox beside the wheel. Its small gear can be pushed into the teeth.',
    purpose: 'It turns the whole engine very slowly, so that the crew can reach every crank for checks and repairs.',
    note: 'While it is engaged, a switch blocks the starting air. Starting with the gear in would tear it off.',
    wear: [
      ['Start stays blocked', 'the gear is still in mesh, or its switch has moved.'],
      ['Motor trips', 'a door, tool or brake still holds the engine.'],
    ],
    service: ['Project guide S50MC-C8: the motor has 2.6 kW at 440 V and 60 Hz.'],
  },
} satisfies Partial<ShipText['parts']>;
