import type { AudiText } from '../../catalog';

export const ancillaries = {
  coolantmodule: {
    name: 'Coolant Module',
    material: 'Plastic',
    what: 'One housing on the intake side for the coolant pump and two rotary valves.',
    purpose:
      'It replaces the usual thermostat. The computer sets any temperature between 85 °C and 107 °C, and lets the coolant stand still after a cold start.',
    note: 'If the valves fail, an emergency thermostat with wax opens at 113 °C. The engine speed is then limited to 4,000 rpm.',
    wear: [
      ['Puddle or pink crust below the manifold', 'the pump or a seal leaks.'],
      ['Engine warms up slowly or runs hot', 'a rotary valve is stuck.'],
    ],
    service: [
      'The cooling system holds about 10 liters: G13 mixed with distilled water (Audi’s 2017 table).',
      'Audi: do not replace pump and housing together. Find the leak first, and replace only the part that leaks (bulletin 2052657).',
    ],
  },
  rotaryvalves: {
    name: 'Rotary Valves',
    material: 'Plastic drums with windows',
    what: 'Two drums inside the module, one behind the other.',
    purpose: 'Windows in them open or close the ways to the radiator, the heater, the oil cooler and the block.',
    note: 'A small gear shaped like a lantern couples both drums, so one motor is enough for two valves.',
    wear: [
      ['Heater stays cold', 'a drum is stuck.'],
      ['Fan runs after every trip', 'coolant does not reach the radiator.'],
    ],
    service: ['After the engine stops, coolant can keep flowing for up to 15 minutes (920243).'],
  },
  valveactuator: {
    name: 'Valve Actuator N493',
    material: 'Plastic, electric motor',
    what: 'A flat box on the module with a motor, gears and a circuit board.',
    purpose: 'It turns the rotary valves and measures their angle. The computer sends it the target.',
    note: 'The sensor sends its angle as a digital message called SENT, not as a voltage.',
    wear: [
      ['Fault code for the engine temperature', 'motor or gears are worn.'],
      ['Engine runs hot', 'the drums do not turn.'],
    ],
    service: ['Plug: pin 1 sensor ground, pin 2 signal, pin 3 sensor supply of 5 V, pin 4 minus, pin 5 plus (920243).'],
  },
  pumpwheel: {
    name: 'Coolant Pump',
    material: 'Plastic wheel, steel shaft',
    what: 'A lid with a shaft, a seal and a wheel with vanes. It closes the module toward the gearbox.',
    purpose:
      'It pushes the coolant through block, head, turbo and radiator, whenever the engine turns and the rotary valves let it pass.',
    note: 'It can be changed without the housing. A small weep hole shows whether its seal leaks.',
    wear: [
      ['Coolant from the weep hole', 'the seal of the shaft is worn.'],
      ['Whining that follows the engine speed', 'worn bearing.'],
    ],
    service: [
      'Audi: replace it only if coolant comes from the weep hole. A new seal is always needed (bulletin 2052657).',
    ],
  },
  pumpbelt: {
    name: 'Coolant Pump Belt',
    material: 'Toothed rubber belt, two wheels',
    what: 'A small toothed belt at the rear of the block.',
    purpose: 'It drives the coolant pump from the rear end of a balance shaft.',
    note: 'That is why the pump is not on the ribbed belt at the front. It must run dry, without oil or coolant.',
    wear: [
      ['Engine overheats suddenly', 'torn belt or missing teeth.'],
      ['Chirping at the rear', 'the belt has got wet.'],
    ],
  },
  beltcover: {
    name: 'Pump Belt Cover',
    material: 'Plastic',
    what: 'A small lid over the toothed belt, just in front of the flywheel.',
    purpose: 'It keeps dirt, oil and fingers away from the belt, which would soon fail if it got wet.',
    note: 'There is little room between it and the flywheel, so the gearbox side of the engine is tight to work on.',
    wear: [
      ['Scraping noise', 'the lid is loose and touches the wheel.'],
      ['Belt wet with oil', 'the lid was cracked or missing.'],
    ],
  },
  ribbedbelt: {
    name: 'Ribbed Belt',
    material: 'Rubber with fibers',
    what: 'The belt at the front, with long ribs on its inner side.',
    purpose: 'It drives the alternator and the compressor of the air conditioning from the crankshaft.',
    note: 'The power steering is electric and the coolant pump has its own belt, so this one has an easy life.',
    wear: [
      ['Squealing after starting', 'worn belt or weak tensioner.'],
      ['Battery light and hot smell', 'belt slips or has torn.'],
    ],
    service: [
      'Check every 80,000 miles and replace if needed (Audi USA, 2017).',
      'Mark its direction of travel if you want to use it again.',
    ],
  },
  tensioner: {
    name: 'Belt Tensioner',
    material: 'Aluminum arm, spring, roller',
    what: 'A roller on a spring-loaded arm, bolted to the auxiliaries bracket.',
    purpose: 'The spring presses the roller on the back of the belt, so that it does not slip.',
    note: 'It adjusts itself. The mark for its tool and its exact shape are not shown here.',
    wear: [
      ['Belt flutters', 'weak spring or damper in the arm.'],
      ['Growling at the front', 'worn bearing in the roller.'],
    ],
  },
  alternator: {
    name: 'Alternator',
    material: 'Aluminum, copper windings',
    what: 'The generator at the front on the intake side.',
    purpose: 'It feeds the electrical system of the car and charges the battery.',
    note: 'The computer sets its voltage and lets it charge more while the car slows down. The place and shape here are estimates.',
    wear: [
      ['Battery light', 'worn brushes, belt or regulator.'],
      ['Howling that changes with the lights', 'a faulty diode or bearing.'],
    ],
    service: ['Disconnect the battery first: the thick cable is always live.'],
  },
  compressor: {
    name: 'Air Conditioning Compressor',
    material: 'Aluminum, pistons inside',
    what: 'The lower unit on the belt, below the alternator.',
    purpose:
      'It compresses the refrigerant that cools the car. The gas gives off its heat at the front of the car and becomes cold when it expands.',
    note: 'A tilting plate changes the stroke of its pistons. The place and shape here are estimates.',
    wear: [
      ['Air conditioning does not cool', 'too little refrigerant or a faulty valve.'],
      ['Growling at the front', 'worn bearing in the pulley.'],
    ],
    service: [
      'For engine repairs, tie it aside with its hoses connected. Only trained people may open the refrigerant circuit.',
    ],
  },
  starter: {
    name: 'Starter Motor',
    material: 'Electric motor with planetary gears',
    what: 'A small, strong electric motor beside the flywheel, on the exhaust side. A solenoid with thick terminals is mounted on it.',
    purpose:
      'The solenoid pushes a small gear into the teeth of the flywheel and closes the main contact. The motor then turns the engine at about 250 rpm until it runs by itself, and the small gear slips back.',
    note: 'In cars that switch off at traffic lights, it starts the engine many times more often than before. It is therefore built with stronger bearings, brushes and gears.',
    wear: [
      ['Only a click', 'weak battery, or worn contacts in the solenoid.'],
      ['Whirring without turning the engine', 'the small gear does not engage.'],
    ],
  },
  harness: {
    name: 'Wiring Harness',
    material: 'Copper wires, plastic sleeves, sealed connectors',
    what: 'Bundled wires that link 41 sensors, valves, coils and motors to the engine computer. Branches run over the coils, along the turbo, and above and below the intake ports.',
    purpose:
      'It carries signals to the computer and returns its commands within thousandths of a second. The battery cables of the starter and the alternator are much thicker, because hundreds of amps can flow there.',
    note: 'Eight solenoids for the valve lift alone need sixteen wires. That is why this small engine has more plugs than the BMW with six cylinders. In the car the computer sits in a box nearby. Here it is shown at the rear of the head.',
    wear: [
      ['Fault code for a healthy sensor', 'corroded pin, or a wire broken inside its insulation'],
      ['Misfires in wet weather', 'water in a connector with a damaged seal'],
      ['Several faults at once', 'loose ground point, or a chafed branch'],
    ],
  },
} satisfies Partial<AudiText['parts']>;
