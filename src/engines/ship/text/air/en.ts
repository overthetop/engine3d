import type { ShipText } from '../../catalog';

export const air = {
  scavenge: {
    name: 'Scavenge Air Receiver',
    material: 'Welded steel',
    what: 'The long round vessel on the exhaust side, open toward all six cylinders.',
    purpose: 'It stores the compressed air, so that every cylinder finds the same pressure when its ports open.',
    note: 'It is large on purpose. All six cylinders breathe in turn, and the pressure must not fall for the next one.',
    wear: [
      ['Water drains without end', 'a leaking air cooler.'],
      ['Safety valve blows', 'a fire or a surging turbocharger.'],
    ],
    service: ['Service letter SL09-509: check flaps and butterfly valves at every port inspection.'],
  },
  flaps: {
    name: 'Non-Return Flaps',
    material: 'Steel sheet',
    what: 'Rows of thin flaps in the floor of the receiver, above the air cooler.',
    purpose:
      'The air from the turbocharger lifts them. When the blowers run, they close and keep the air from flowing back.',
    note: 'No motor moves them. The direction of the flow alone decides whether they are open.',
    wear: [
      ['Low pressure with the blowers on', 'a flap stays open.'],
      ['Rattle in the receiver', 'a broken hinge.'],
    ],
    service: ['Service letter SL09-509: check that they move at every scavenge port inspection.'],
  },
  coolerbox: {
    name: 'Air Cooler Casing',
    material: 'Welded steel',
    what: 'The casing between turbocharger and receiver, with a wide hood above and a round chamber below.',
    purpose: 'It leads the hot air down through the cooler and then turns it upward, where the water drops fall out.',
    note: 'The sharp turn is no accident: water is heavier than air and flies straight on into the drain.',
    wear: [
      ['Water in the receiver', 'a blocked drain.'],
      ['Drum-like noise', 'a surging turbocharger.'],
    ],
    service: ['Project guide S50MC-C8: the drain of a cooler with water mist must always stay open.'],
  },
  cooler: {
    name: 'Scavenge Air Cooler',
    material: 'Copper-alloy tubes with fins',
    what: 'A block of thin tubes with fins, which slides into its casing like a drawer.',
    purpose:
      'Sea water or fresh water in the tubes cools the compressed air, so that more of it fits into the cylinders.',
    note: 'Compressed air is over 150 °C hot. Cooled down, the same volume holds much more oxygen.',
    wear: [
      ['Air gets warmer, pressure falls', 'dirty fins.'],
      ['Salt water in the drain', 'a leaking tube.'],
    ],
    service: [
      'Service letter SL09-509: clean it before its pressure drop is 50 % above the value of the sea trial. Guiding life: 45,000 hours.',
      'Project guide S50MC-C8: clean it only while the engine stands still. The insert weighs 1.4 t.',
    ],
  },
  mistcatcher: {
    name: 'Water Mist Catcher',
    material: 'Stainless steel',
    what: 'A frame with bent plates behind the cooler, through which all the air has to pass.',
    purpose: 'It catches the fine drops that form when warm, damp air is cooled, and leads them to the drain.',
    note: 'Near the equator, tons of water a day come out of the air. It would wash the oil off the liners.',
    wear: [
      ['Liners wear quickly in damp weather', 'broken plates or a blocked drain.'],
      ['Loose bolts', 'vibration. They can end up in a cylinder.'],
    ],
    service: ['Service letter SL11-542: check it at every port inspection, and take the covers off every 3,500 hours.'],
  },
  blowers: {
    name: 'Auxiliary Blowers',
    material: 'Steel, electric motors',
    what: 'Two electric fans on either side of the air cooler, each with a blue motor.',
    purpose: 'They deliver air for starting and for slow running, when the exhaust is too weak for the turbocharger.',
    note: 'A two-stroke engine cannot draw in air by itself. Without these fans it would not even start.',
    wear: [
      ['Engine smokes at low load', 'one blower has stopped.'],
      ['Blowers go on and off again and again', 'load right at the switching point.'],
    ],
    service: ['Project guide S50MC-C8: two motors of 43 kW. They run below about 25–35 % load.'],
  },
  supports: {
    name: 'Receiver and Turbocharger Supports',
    material: 'Steel plate',
    what: 'Steel stands on the air receiver that carry the exhaust receiver, and a bracket for the turbocharger.',
    purpose: 'One stand holds the exhaust receiver, and the others let it slide as it gets longer in the heat.',
    note: 'Heated from room temperature to 400 °C, a steel pipe of five meters grows by over 2 cm.',
    wear: [
      ['Cracks at a stand', 'a sliding foot that has rusted tight.'],
      ['Bolts of the turbocharger loosen', 'vibration.'],
    ],
  },
  exhaust: {
    name: 'Exhaust Receiver',
    material: 'Steel with insulation and sheet metal',
    what: 'The large shiny vessel at the top, where the hot gas of all six cylinders comes together.',
    purpose: 'It evens out the pulses, so that the turbocharger gets a steady flow.',
    note: 'Small engines send every pulse straight to the turbine. Constant pressure works better in an engine this large.',
    wear: [
      ['One bright, hot spot on the sheet metal', 'damaged insulation. Oil could burn there.'],
      ['Banging inside', 'unburned fuel.'],
    ],
    service: ['Project guide S50MC-C8: the exhaust receiver weighs 5.6 t.'],
  },
  bellows: {
    name: 'Exhaust Compensators',
    material: 'Stainless steel',
    what: 'Short folded pipes between the exhaust valves and the receiver, one for each cylinder.',
    purpose: 'They let the hot receiver grow and move, without pulling on the exhaust valves.',
    note: 'Their thin folds bend like an accordion. Rigid pipes would tear within days.',
    wear: [
      ['Soot around a flange', 'a broken fold or gasket.'],
      ['Loud hissing', 'gas escapes. Keep away from it.'],
    ],
  },
  gasinlet: {
    name: 'Gas Pipe to the Turbocharger',
    material: 'Steel, with compensator and grating',
    what: 'The short wide pipe from the exhaust receiver to the turbine, with folds and a steel grating inside.',
    purpose: 'It leads the gas into the turbocharger. The grating catches broken pieces of rings or valves.',
    note: 'A bit of piston ring would destroy the turbine blades at once. The grating has saved many rotors.',
    wear: [
      ['Exhaust temperature rises on all cylinders', 'a clogged grating.'],
      ['Soot at the folds', 'a crack.'],
    ],
  },
  turbo: {
    name: 'Turbocharger Casing',
    material: 'Cast iron, aluminum',
    what: 'The casing beside the engine, with the turbine at the back and the compressor in front.',
    purpose: 'It uses the energy of the exhaust to press air into the engine, and leads oil to the rotor’s bearings.',
    note: 'Its power comes free of charge from gas that would otherwise go up the funnel. Without the extra air, little of the engine’s power would be left.',
    wear: [
      ['Loud bang and flutter', 'surging. Lower the load and look for dirt.'],
      ['Oil in the air pipe', 'worn seals.'],
    ],
    service: [
      'Project guide S50MC-C8: the turbocharger weighs 5.1 t. At full power 89,400 kg of gas per hour leave it at 245 °C.',
      'Service letter SL09-509: its overhaul follows the manual of the turbocharger’s maker.',
    ],
  },
  rotor: {
    name: 'Turbocharger Rotor',
    material: 'Nickel alloy turbine, aluminum compressor',
    what: 'A shaft with a turbine wheel at one end and a compressor wheel at the other.',
    purpose: 'The exhaust drives the turbine, and the compressor on the same shaft presses fresh air into the engine.',
    note: 'It turns over a hundred times faster than the crankshaft. Even a little dirt on one blade makes it shake.',
    wear: [
      ['Vibration', 'dirt or a damaged blade.'],
      ['Runs down too quickly after a stop', 'worn bearings.'],
    ],
    service: ['Project guide S50MC-C8: a spare rotor for a TCA66 turbocharger weighs 220 kg.'],
  },
  silencer: {
    name: 'Intake Silencer',
    material: 'Steel, felt, wire cloth',
    what: 'The large round drum in front of the compressor, covered with filter cloth.',
    purpose: 'It draws air from the engine room, keeps out dirt and swallows the whistle of the compressor.',
    note: 'The engine breathes the air of its own room. That is why large fans blow fresh air in from the deck.',
    wear: [
      ['Air pressure falls slowly', 'a dirty filter cloth.'],
      ['Whistle gets louder', 'loose or missing felt.'],
    ],
  },
  harness: {
    name: 'Sensors and Wiring',
    material: 'Copper wires, plugs, steel cabinet',
    what: 'All sensors, motors and valves that work by electricity, with their cables and the control cabinet.',
    purpose: 'It watches pressures, temperatures and speed, and slows the engine down before damage grows.',
    note: 'The engine needs no electricity to keep running: cams and pumps are mechanical. It needs it for control and protection.',
    wear: [
      ['Reading jumps to zero', 'a broken wire or a loose plug.'],
      ['Several alarms at once', 'a lost supply in the cabinet.'],
    ],
  },
} satisfies Partial<ShipText['parts']>;
