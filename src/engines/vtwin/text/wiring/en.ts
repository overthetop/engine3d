import type { VTwinText } from '../../catalog';

export const wiring: VTwinText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A sealed, finned control unit on the left of the cases, below the ignition coil. Every signal wire ends at one of its two plugs.',
    signal:
      'It reads the sensors, then works out fuel quantity and spark timing for each cylinder separately, because the firing gaps and the cooling of the two differ.',
    fault: 'The engine does not start, or runs poorly on default values with the warning light on.',
  },
  crank: {
    name: 'Crankshaft position sensor',
    what: 'A coil with a magnet at the front left of the crankcase. It looks at teeth on the edge of the left flywheel.',
    signal:
      'Each passing tooth makes one wave of alternating voltage, below 1 V while cranking and far more at speed. A gap in the teeth marks the position of the crankshaft.',
    fault:
      'Without this signal there is neither spark nor fuel: the starter turns, but the engine does not fire or cuts out while riding.',
  },
  map: {
    name: 'Intake pressure sensor',
    what: 'A small pressure cell on top of the manifold, between the throttle plate and the two intake ports.',
    signal:
      'It gives about 1 V at idle and 4 V at full throttle. The dips show which cylinder is drawing in air, so this engine needs no camshaft sensor.',
    fault: 'Rich, sooty running, a rough idle and poor starting, because the fuel no longer matches the air.',
  },
  throttle: {
    name: 'Throttle position sensor',
    what: 'A sliding contact on the end of the throttle shaft. It turns together with the butterfly plate.',
    signal:
      'The voltage rises from about 0.5 V with the throttle closed to 4.5 V when wide open. A quick rise asks for extra fuel at once.',
    fault: 'The engine hesitates when you open the throttle, or the idle speed hunts.',
  },
  air: {
    name: 'Intake air temperature sensor',
    what: "A small probe in the air cleaner's back plate. It touches the air just before the throttle body.",
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 300 Ω at 80 °C. Cold air is denser and needs more fuel.',
    fault: 'Slightly rich or lean running, most noticeable on very cold or very hot days.',
  },
  engine: {
    name: 'Engine temperature sensor',
    what: 'A brass probe screwed into the metal of the front cylinder head. There is no coolant to measure here.',
    signal:
      'Its resistance falls from about 2,500 Ω at 20 °C to below 100 Ω in a hot head. The computer enriches a cold engine and retards the spark when the head overheats.',
    fault: 'Hard cold starts, a high idle that never settles, or pinging in slow traffic.',
  },
  lambda: {
    name: 'Oxygen sensors',
    what: 'One probe in each exhaust pipe, close to the head. Its ceramic tip compares the exhaust gas with the outside air.',
    signal:
      'About 0.9 V means a rich mixture and 0.1 V a lean one. It swings between them as the computer corrects the fuel. A heater brings the tip above 300 °C quickly.',
    fault: 'Higher fuel use, a warning light, and one cylinder that runs richer than the other.',
  },
  oil: {
    name: 'Oil pressure switch',
    what: 'A simple switch screwed into an oil passage at the front left of the crankcase.',
    signal:
      'It has only two states. Below about 0.4 bar it connects its wire to the engine metal, and the warning light comes on.',
    fault:
      'If the light comes on while riding, stop at once and check the oil. A failed switch often leaks oil as well.',
  },
  gear: {
    name: 'Gear position sensor',
    what: 'A rotary sensor at the back of the gearbox, on the end of the shift drum.',
    signal:
      'Each position of the drum gives its own voltage between 0 and 5 V, one for each of the five gears and one for neutral.',
    fault: 'The gear display is wrong or blank, and the starter may refuse to turn although neutral is engaged.',
  },
  speed: {
    name: 'Vehicle speed sensor',
    what: 'A Hall sensor at the back of the gearbox. It looks at the teeth of a gear that always turns with the rear wheel.',
    signal:
      'It switches between 0 and 5 V with every tooth. The computer counts these pulses for the speedometer and for a smooth idle when coasting to a stop.',
    fault: 'The speedometer drops to zero or jumps, and the engine may stall as you roll to a stop.',
  },
  injectors: {
    name: 'Fuel injectors',
    what: 'Two solenoid valves in the manifold, one aimed at each intake port. Each sprays when its coil lifts a small needle.',
    signal:
      'They have a steady 12 V supply, and the computer connects the other wire to ground. That lasts about 3 ms at idle and longer under load.',
    fault: 'One cylinder drops out or runs lean: uneven beat, less power and popping in the exhaust.',
  },
  coil: {
    name: 'Ignition coil plug',
    what: 'The low-voltage plug under the ignition coil. The housing holds two coils, one for each cylinder.',
    signal:
      'The computer lets current build up in a coil for about 3 ms, then cuts it off. The collapsing magnetic field produces more than 20,000 V for the spark plug.',
    fault: 'One cylinder misfires, or both do when the shared supply wire breaks.',
  },
  idle: {
    name: 'Idle air valve',
    what: 'A small stepper motor on top of the throttle body. It moves a pin that lets air pass around the closed throttle plate.',
    signal:
      'Pulses on four wires turn the motor step by step. The computer opens it for a cold start and closes it as the engine warms to about 1,000 rpm.',
    fault: 'The engine stalls at traffic lights, or idles too fast. Carbon on the pin is a common cause.',
  },
  starter: {
    name: 'Starter connections',
    what: 'A heavy cable straight from the battery, and a thin wire that tells the solenoid to engage.',
    signal:
      'The thin wire carries a few amps. The cable, 16 mm² thick, then feeds well over 100 A, so any poor contact costs cranking speed.',
    fault: 'Only a click, or slow cranking. Often it is a loose nut or a corroded cable, not the motor.',
  },
  regulator: {
    name: 'Voltage regulator',
    what: 'A metal box at the front of the crankcase, where air can cool it. The alternator behind the primary cover feeds it from inside.',
    signal:
      "It turns the alternator's alternating current into direct current and holds it at about 14 V. One cable leads to the battery, and the engine metal is the way back.",
    fault: 'A flat battery, or at more than 15 V boiled battery acid and burnt-out bulbs.',
  },
  vehicle: {
    name: 'Motorcycle connector',
    what: 'The plug between the engine harness and the rest of the motorcycle, above the primary cover.',
    signal:
      'It brings fused battery supply for the computer. A twisted pair of data wires talks to the instruments, brakes and lock at 500,000 bits per second.',
    fault:
      'Without supply the engine is dead. With a data fault it often runs, but the instruments go blank or warning lights come on.',
  },
};
