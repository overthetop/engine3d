import type { M47Text } from '../../catalog';

export const ancillaries = {
  oilfilter: {
    name: 'Oil Filter Housing',
    material: 'Cast aluminum, plastic lid',
    what: 'A housing on the left side of the block with a black lid on top. The oil cooler and the line to the turbo start here.',
    purpose:
      'All oil from the pump passes through the filter before it reaches a bearing. A valve lets it pass by if the filter is blocked.',
    note: 'The lid is reached from above, so the filter is changed without lying under the car.',
    wear: [
      ['Oil on the left side of the block', 'the gasket between housing and block.'],
      ['Oil light late after a start', 'the valve that keeps the housing full leaks.'],
    ],
    service: ['It is held by M8 × 45 bolts. The oil pressure switch has the thread M12 × 1.5.'],
  },
  filterelement: {
    name: 'Oil Filter Element',
    material: 'Folded paper',
    what: 'A paper cartridge inside the housing, pushed on a tube.',
    purpose: 'It holds back soot and metal dust. Soot makes diesel oil black soon after a change, and that is normal.',
    note: 'Only the paper is thrown away, not a steel can as in older engines. A look into the folds shows how the bearings are doing.',
    wear: [
      ['Metal glitter in the folds', 'bearing damage has begun.'],
      ['Low pressure and an old filter', 'the paper has collapsed.'],
    ],
    service: ['Always change the sealing ring of the lid as well, and oil it before you screw it on.'],
  },
  oilcooler: {
    name: 'Oil Cooler',
    material: 'Aluminum plates',
    what: 'A stack of plates beside the filter housing. Oil and coolant flow through them in turn.',
    purpose: 'It takes heat from the oil at high load, and warms the oil after a cold start.',
    note: 'Water boils at a lower temperature than oil burns, so the coolant is a gentle way to cool it. The turbo needs clean, cool oil.',
    wear: [
      ['Oil in the coolant tank, engine runs well', 'a leak inside the cooler.'],
      ['Oil gets too hot when towing', 'deposits in the plates.'],
    ],
    service: ['If oil and coolant mix, test the cooler under pressure before you take off the head.'],
  },
  waterpump: {
    name: 'Coolant Pump',
    material: 'Aluminum housing, impeller',
    what: 'A pump on the front of the timing case, turned by the main belt.',
    purpose:
      'It moves the coolant through block, head, coolers and heater, and through the radiator once the engine is warm.',
    note: 'The belt drives it, not the timing chain. If it fails, the valves stay safe, but the engine overheats within minutes.',
    wear: [
      ['Coolant drips behind the pulley', 'the seal of the shaft is worn.'],
      ['Grinding noise from the front', 'its bearing.'],
    ],
    service: [
      'It is held by M7 × 38 bolts. Clean the seat and use a new gasket.',
      'BMW gives 9.3 liters of coolant with heater for the 320d of 2002. Read the amount for the X3 in its own manual.',
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Aluminum housing, wax element',
    what: 'A housing above the coolant pump with a hose to the radiator. The valve sits inside.',
    purpose:
      'It stays closed while the engine is cold, so that it warms up fast. Then wax melts, pushes the valve open, and lets coolant through the radiator.',
    note: 'A diesel wastes little heat and warms up slowly. A thermostat stuck open is noticed more than in a gasoline engine.',
    wear: [
      ['Engine stays cool, heater is weak', 'stuck open. The most common fault here.'],
      ['Engine overheats, upper hose is cold', 'stuck closed.'],
    ],
    service: ['There is a second thermostat on the EGR cooler. If one has failed, check both.'],
  },
  coolantpipe: {
    name: 'Coolant Pipes',
    material: 'Steel tube and rubber hoses',
    what: 'A pipe along the left side of the engine that joins thermostat, oil cooler and heater.',
    purpose:
      'It takes coolant to the places that the channels in the block do not reach. The open end at the rear leads to the heater.',
    note: 'It lies below the intake manifold, where nobody sees a leak. Look for white traces that the dried coolant leaves.',
    wear: [
      ['Smell of coolant without a puddle', 'a drip that dries on the warm block.'],
      ['Coolant level sinks slowly', 'a hose clamp that has lost its tension.'],
    ],
    service: ['Its course is partly estimated. Bleed the system after every repair.'],
  },
  ribbedbelt: {
    name: 'Main Belt',
    material: 'Rubber with fabric cords, six ribs',
    what: 'The belt that drives the alternator, the steering pump and the coolant pump from the crankshaft.',
    purpose: 'Its ribs grip the grooves of the pulleys. It bends around the two rollers with its smooth back.',
    note: 'This belt drives the coolant pump, so the car must stop if it breaks. The other belt only drives the air conditioning.',
    wear: [
      ['Squeal after a cold start or in the rain', 'a glazed belt or a weak tensioner.'],
      ['Battery light, heavy steering, rising temperature at once', 'the belt is gone.'],
    ],
    service: [
      'Size 6PK × 2080 according to the parts catalog.',
      'The course around the pulleys is estimated and shorter here than the real one. Note the course of the old belt before you take it off.',
    ],
  },
  acbelt: {
    name: 'Belt of the Air Conditioning',
    material: 'Rubber with fabric cords, four ribs',
    what: 'A second belt in front of the other one. It runs from the crankshaft to the compressor only.',
    purpose: 'It turns the compressor of the air conditioning. If it breaks, only the cooling of the cabin is lost.',
    note: 'It has no roller and no tensioner. The belt is probably elastic, and it must come off before the main belt.',
    wear: [
      ['Squeal when the air conditioning is switched on', 'a worn or loose belt.'],
      ['Warm air although the system is full', 'the belt is missing.'],
    ],
    service: ['Size 4PK × 895 according to the parts catalog.'],
  },
  tensioner: {
    name: 'Belt Tensioner and Guide Roller',
    material: 'Aluminum arm, spring, plastic rollers',
    what: 'Two rollers on the back of the main belt. One sits on an arm with a spring, the other one only guides.',
    purpose:
      'The spring keeps the belt tight although it stretches with age. The guide roller leads it farther around the pulleys, so that it grips better.',
    note: 'A diesel turns unevenly at idle, and the arm swings with every combustion. This wears the tensioner sooner than in a gasoline engine.',
    wear: [
      ['Chirping or rumbling with the engine running', 'a dry roller bearing.'],
      ['Arm shakes visibly at idle', 'a tired spring, or a worn damper.'],
    ],
    service: ['The guide roller has a diameter of 70 mm. Change belt, roller and tensioner together.'],
  },
  alternator: {
    name: 'Alternator',
    material: 'Aluminum housing, copper windings',
    what: 'The generator on the left side in front. It feeds everything electric and charges the battery.',
    purpose:
      'A magnet turns inside copper windings and makes current. Diodes turn it into direct current, and a regulator keeps about 14 volts.',
    note: 'A diesel needs much current for preheating and the heater in the cabin. BMW therefore fits one with 150 A.',
    wear: [
      ['Battery light while driving', 'worn brushes, regulator or belt.'],
      ['Whining that follows the engine speed', 'a bearing or a diode.'],
    ],
    service: ['150 A, pulley of 58.8 mm. The bolts are M10 × 70 and M10 × 125. Its exact place is estimated.'],
  },
  steeringpump: {
    name: 'Power Steering Pump',
    material: 'Aluminum housing with its own oil tank',
    what: 'A vane pump on the left side at the top, with a round tank and a screw cap on it.',
    purpose:
      'It presses oil into the steering gear, so that the wheel turns easily while parking. The belt drives it all the time.',
    note: 'Pump and tank are one unit here, on a bracket of their own. Newer cars steer with an electric motor and have neither.',
    wear: [
      ['Groaning while turning the wheel', 'too little oil or air in it.'],
      ['Heavy steering at idle', 'worn pump or slipping belt.'],
    ],
    service: [
      'Read the mark on the cap before you fill the tank: it names the right oil. The position is estimated in this model.',
    ],
  },
  compressor: {
    name: 'Air Conditioning Compressor',
    material: 'Aluminum housing',
    what: 'The pump of the air conditioning, low on the right side. It has a belt of its own.',
    purpose:
      'It presses the gas of the cooling system together. The gas gives off heat in front of the car and gets cold behind the dashboard.',
    note: 'It sits on the exhaust side, away from the other pulleys, so its short belt can be changed on its own.',
    wear: [
      ['No cold air, no click', 'too little gas or a faulty clutch.'],
      ['Loud noise only with air conditioning', 'bearing or pistons in the compressor.'],
    ],
    service: [
      'For most repairs it can be unbolted and hung aside with its lines attached. Opening them is a job for a certified workshop.',
    ],
  },
  starter: {
    name: 'Starter',
    material: 'Electric motor with a gear, 2.0 kW',
    what: 'A strong electric motor on the left at the rear, bolted to the bell of the gearbox.',
    purpose:
      'A magnet pushes its small gear into the ring of the flywheel. Then the motor turns the engine until it runs on its own.',
    note: 'A compression of 17:1 is hard to overcome. The starter is therefore stronger than those of most gasoline engines of this size.',
    wear: [
      ['One click and nothing more', 'weak battery or worn contacts.'],
      ['Whirring without turning the engine', 'the small gear does not engage.'],
    ],
    service: ['Rated 2.0 kW. The bolts are M10 × 65. Disconnect the battery first, because its cable is always live.'],
  },
  mounts: {
    name: 'Engine Mounts',
    material: 'Aluminum arms, hydraulic rubber mounts',
    what: 'An arm on each side of the block that rests on a round rubber mount.',
    purpose: 'They carry the engine on the front axle and keep its shaking away from the body.',
    note: 'Without balance shafts, more shaking reaches the mounts than in the 320d. They are filled with liquid that damps it.',
    wear: [
      ['Shaking at idle, better in gear', 'mounts that have lost their liquid.'],
      ['Thump when you step on or off the gas', 'torn rubber.'],
    ],
    service: ['Bolts are M8 × 30 and M8 × 50, and the mount has an M10 nut. Support the engine before you loosen one.'],
  },
  harness: {
    name: 'Wiring Harness and Computer',
    material: 'Copper wires, plastic tubes, aluminum housing',
    what: 'The cables of the engine with their sensors and valves, and the engine computer at the rear of the head.',
    purpose:
      'It reads the sensors many times per second and decides when and how long each injector opens. BMW calls it DDE5, with 32 bits and 40 MHz in the 320d of 2002.',
    note: 'Colors and pins are typical for such an engine and not copied from BMW’s diagrams. In the car, the computer sits away from the engine.',
    wear: [
      ['Several faults at once', 'a broken ground or a plug with moisture.'],
      ['Fault comes and goes with bumps', 'a cable rubbed through.'],
    ],
    service: ['Read the fault memory first, then test plug, wire and sensor in that order.'],
  },
} satisfies Partial<M47Text['parts']>;
