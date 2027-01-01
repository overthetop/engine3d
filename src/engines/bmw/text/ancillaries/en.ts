import type { BmwText } from '../../catalog';

export const ancillaries = {
  waterpump: {
    name: 'Coolant Pump',
    material: 'Die-cast aluminum, steel gasket',
    what: 'The pump at the front of the timing case, with its large pulley. Its wheel turns in the coolant.',
    purpose:
      'It pushes the coolant into the block. From there it rises to the exhaust side of the head and flows across to the intake side.',
    note: 'In the car the radiator fan sits on its shaft. It is left out here, so that you can see the front of the engine.',
    wear: [
      ['Coolant dripping at the front', 'the seal on its shaft is worn.'],
      ['Rumbling that rises with speed', 'the bearing is worn.'],
    ],
    service: [
      'Turn the pulley by hand with the belt off. It must run smoothly and without play.',
      'Renew the steel gasket.',
    ],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Aluminum housing, capsule of wax',
    what: 'A valve in a housing at the front of the head. The thick hose to the radiator is joined to it.',
    purpose:
      'While the engine is cold, it sends the coolant back to the pump. At 80 °C the wax melts and opens the way to the radiator.',
    note: 'It opens early, since an engine for high speeds makes a lot of heat. The V-twin has no coolant at all.',
    wear: [
      ['Engine does not get warm', 'the thermostat stays open.'],
      ['Temperature climbs quickly', 'it stays shut, or air is trapped.'],
    ],
    service: ['Opens at 80 °C.', 'Its sealing ring measures 64.77 × 2.62 mm.', 'Bleed the system after filling.'],
  },
  coolantpipe: {
    name: 'Coolant Return Pipe',
    material: 'Metal pipe, three flanges',
    what: 'A long pipe below the throttles. It collects the coolant from three outlets of the head.',
    purpose: 'It leads the hot coolant forward to the thermostat. The temperature sensor of the engine sits in it.',
    note: 'It gives every pair of cylinders its own outlet. In many engines all coolant leaves at one end, and the cylinders there run hotter.',
    wear: [
      ['Coolant on the starter', 'a leaking flange above it.'],
      ['Coolant loss that you cannot see', 'this pipe hides under the throttles.'],
    ],
    service: ['Three gaskets and rings of 18 × 3 and 38 × 3 mm seal it.', 'Six screws M6 × 50 hold it.'],
  },
  ribbedbelt: {
    name: 'Ribbed Belt',
    material: 'Rubber with six ribs',
    what: 'The long belt at the front. It drives the coolant pump, the alternator and the pump of the power steering.',
    purpose: 'Its ribs grip the grooves of the pulleys. Two smooth rollers press on its back and lead it around.',
    note: 'One belt replaces several V-belts of older engines. If it breaks, coolant, power and steering help are gone at the same time.',
    wear: [
      ['Squealing in the wet', 'a worn belt or a weak tensioner.'],
      ['Fine cracks across the ribs', 'the rubber is old.'],
    ],
    service: [
      'Size 6PK × 1460.',
      'Draw its path before you take it off. An arrow shows the direction if you use it again.',
    ],
  },
  acbelt: {
    name: 'Air Conditioning Belt',
    material: 'Rubber with five ribs',
    what: 'The short belt from the crankshaft to the compressor of the air conditioning.',
    purpose: 'It drives only the compressor. If it is missing, the engine runs on, and the car just stays warm.',
    note: 'It has no spring of its own that keeps it tight. A roller with a screw does that in the car.',
    wear: [
      ['Squeal when the air conditioning starts', 'the belt is too loose.'],
      ['Black dust near the pulley', 'the belt runs out of line.'],
    ],
    service: ['Size 5PK × 829.', 'Replace it together with the long belt.'],
  },
  belttensioner: {
    name: 'Belt Tensioner',
    material: 'Steel, plastic rollers, small cylinder',
    what: 'Two smooth rollers beside the long belt. One turns on a lever that a small cylinder presses on the belt, the other is fixed.',
    purpose:
      'The cylinder takes up the stretch of the belt and softens its jolts. The fixed roller gives the belt more grip on the pulleys.',
    note: 'The cylinder works with oil inside, like the damper of a car. Other engines use a flat spring for this.',
    wear: [
      ['Chirping at idle', 'the bearing of a roller is dry.'],
      ['Belt flaps', 'the cylinder has lost its oil.'],
    ],
    service: ['To take off the belt, remove the plastic cap and turn the tensioner clockwise with a 6 mm hex key.'],
  },
  alternator: {
    name: 'Alternator',
    material: 'Aluminum, copper windings',
    what: 'The generator at the front on the intake side. It supplies the car and charges the battery.',
    purpose:
      'A magnet turns inside copper windings and makes alternating current. Diodes turn it into direct current of about 14 V.',
    note: 'In the electric drives on this page a large battery does this job, and there is no belt at all.',
    wear: [
      ['Battery light at idle', 'worn brushes or a slipping belt.'],
      ['Howling that rises with speed', 'worn bearings.'],
    ],
    service: ['Disconnect the battery before you touch the thick cable.'],
  },
  steeringpump: {
    name: 'Power Steering Pump',
    material: 'Cast housing with vanes inside',
    what: 'The pump low at the front on the intake side. A hose brings it fluid from a small tank.',
    purpose: 'Vanes on its rotor push fluid into the steering gear, which then helps the driver to turn the wheels.',
    note: 'It uses power all the time, even when driving straight on. Modern cars have an electric motor in the steering instead.',
    wear: [
      ['Groaning when turning the wheel', 'too little fluid, or air in it.'],
      ['Heavy steering', 'a slipping belt or a worn pump.'],
    ],
    service: ['Let no dirt into the open lines.', 'Fill up and turn the wheel from stop to stop to bleed it.'],
  },
  compressor: {
    name: 'Air Conditioning Compressor',
    material: 'Aluminum housing with a magnetic clutch',
    what: 'The pump of the air conditioning, low at the front on the exhaust side.',
    purpose:
      'It squeezes gas, which gives off heat in the condenser and later cools the cabin. A magnetic clutch switches it on and off.',
    note: 'It has nothing to do with the running of the engine. For many jobs it can stay connected and be tied aside.',
    wear: [
      ['Loud clack and no cold air', 'a worn clutch.'],
      ['Oily dirt around its pipes', 'refrigerant is escaping.'],
    ],
    service: ['Never open its pipes. Refrigerant is under pressure and only a trained workshop may drain it.'],
  },
  harness: {
    name: 'Engine Wiring Harness',
    material: 'Copper wires, plastic sleeve, sealed plugs',
    what: 'Bundled wires that join 34 sensors, valves, coils and motors to the engine computer. One branch runs over the coils, one along the injectors, and one down each side.',
    purpose:
      'It brings the signals to the computer and carries its commands back. The cables of starter and alternator are far thicker, because hundreds of amps may flow there.',
    note: 'Six throttles, four VANOS valves and four oxygen sensors need many wires. In the car the computer sits in a box beside the engine. Here it is shown on the head.',
    wear: [
      ['Fault code for a sensor that is fine', 'corroded pin or a wire broken inside its insulation.'],
      ['Misfire in damp weather', 'water in a plug whose seal is damaged.'],
      ['Several faults at once', 'loose ground point or a chafed branch.'],
    ],
    service: ["Colors and pin numbers here are examples. Use BMW's wiring diagram for the car in front of you."],
  },
} satisfies Partial<BmwText['parts']>;
