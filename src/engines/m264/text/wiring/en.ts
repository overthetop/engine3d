import type { M264Text } from '../../catalog';

export const wiring: M264Text['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A flat aluminum box on the outer wall of the air filter housing. All signal wires of the engine end at its plugs.',
    signal:
      'It reads the sensors, then sets boost, throttle, injection, ignition, cam position and valve lift. All of them serve one goal: the torque that the pedal asks for. Mercedes calls it N3/10.',
    fault: 'The engine does not start, or runs on default values with less power. Some faults need only new software.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A Hall sensor at the rear of the block, low on the exhaust side, behind a heat shield. It looks at a ring of magnets in the seal cover.',
    signal:
      'Each magnet switches the voltage. A gap in the ring tells the computer where piston 1 is. Mercedes calls it B70.',
    fault: 'The engine dies or does not start. The starter turns, but nothing happens.',
  },
  cam: {
    name: 'Camshaft position sensors',
    what: 'Two Hall sensors in the cover, one above the front of each camshaft.',
    signal:
      'Each looks at a ring with two long and two short teeth. The computer compares it with the crankshaft and sees how far the adjuster has turned the camshaft.',
    fault: 'Long cranking and a fault code for the camshaft. Through their holes you can see the timing marks.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A probe at the rear of the cylinder head, on the intake side.',
    signal:
      'Its resistance falls as it warms. The computer uses it for the mixture after a cold start and for the heater in the thermostat.',
    fault: 'Hard starting, a fan that never stops, or reduced power as a precaution.',
  },
  knock: {
    name: 'Knock sensors',
    what: 'Two rings of piezo ceramic, bolted to the block below the intake manifold.',
    signal:
      'Knocking makes the block ring at several thousand vibrations per second. The ceramic turns that into a tiny voltage, and the computer fires that cylinder later.',
    fault:
      'Less power, since the ignition stays late as a precaution. They hear well only with the exact bolt torque from the repair manual.',
  },
  rail: {
    name: 'Fuel pressure sensor',
    what: 'A steel membrane at the front end of the fuel rail. It bends under the pressure.',
    signal:
      'It gives a small voltage without pressure and nearly 5 V at the top of its range. The computer compares it with the target and adjusts the pump.',
    fault:
      'Long cranking and less power. For code P019185, a bulletin asks for new software in the computer first (LI07.70-P-078047).',
  },
  lowpressure: {
    name: 'Low fuel pressure sensor',
    what: 'A small sensor in the fuel line on the intake side. It measures pressure and temperature of the fuel from the tank.',
    signal:
      'The computer runs the pump in the tank only as fast as needed. In hot fuel it raises the pressure, so that no bubbles form.',
    fault: 'Jerking or a stall when hot. Code P146364 belongs to this sensor (bulletin LI47.20-P-071172).',
  },
  boost: {
    name: 'Boost pressure sensor',
    what: 'A sensor on the cold pipe, before the throttle. It measures pressure and temperature of the charge air.',
    signal:
      'It shows what the turbo really delivers. The computer moves the wastegate until the value fits the target.',
    fault: 'Weak pulling and a fault code for boost. Often a hose has slipped off and the sensor is fine.',
  },
  manifold: {
    name: 'Manifold pressure sensor',
    what: 'A sensor on the outer face of the intake manifold, behind the throttle.',
    signal: 'From pressure, temperature and engine speed the computer works out how much air each cylinder gets.',
    fault: 'Rough idle or hesitation, because the amount of fuel no longer fits.',
  },
  oillevel: {
    name: 'Oil level sensor',
    what: 'A probe in the side of the upper oil pan, at the deep end. The driver reads the level on the display.',
    signal:
      'It reports the oil level and temperature. The display needs a flat place and some minutes of rest to show a true value.',
    fault:
      'A wrong level on the display. For one such case Mercedes updates the software of the instrument cluster (LI54.30-P-073761).',
  },
  oilpressure: {
    name: 'Oil pressure sensor',
    what: 'A sensor beside the housing of the oil filter, behind the filter element.',
    signal:
      'It reports the real pressure as a voltage. The computer sees whether the pump has switched between its two levels.',
    fault: 'The oil light comes on. Measure the pressure with a gauge before you blame the sensor.',
  },
  lambda: {
    name: 'Oxygen sensor before the catalyst',
    what: 'A heated probe in the gas right behind the turbine.',
    signal:
      'It measures exactly how much oxygen is left, from rich to lean. The computer corrects the fuel many times per second.',
    fault: 'Higher consumption, rough idle and a smell of fuel. Old sensors react slowly.',
  },
  lambdacat: {
    name: 'Oxygen sensor after the catalyst',
    what: 'A second, simpler probe behind the catalyst. It checks what the catalyst has done with the gas.',
    signal:
      'Behind a healthy catalyst its voltage stays calm. If it swings quickly, the catalyst no longer stores oxygen.',
    fault: 'An engine warning light. The car usually drives as before.',
  },
  injectors: {
    name: 'Piezo injectors',
    what: 'Four injectors with a stack of crystals. Each plug points to the exhaust side.',
    signal:
      'On the M274, 140 to 210 V and about 8 A open the needle in a fraction of a thousandth of a second. Several short sprays per cycle are possible.',
    fault: 'One cylinder shakes or knocks. The voltage is dangerous: switch the ignition off before you pull a plug.',
  },
  pump: {
    name: 'Fuel metering valve',
    what: 'A solenoid valve on the high-pressure pump, facing the front.',
    signal: 'It closes at some moment during each stroke. The earlier it closes, the more fuel goes to the rail.',
    fault: 'The pressure stays low, and the engine runs with little power.',
  },
  coils: {
    name: 'Ignition coils',
    what: 'Four coils with built-in power electronics, each pushed onto its spark plug.',
    signal:
      'The computer sends only a weak signal. The coil then switches the strong current itself, several times in a row if the mixture is lean.',
    fault: 'Misfires under load. Swapping two coils shows whether the fault moves with them.',
  },
  throttle: {
    name: 'Throttle motor',
    what: 'An electric motor with gears on the throttle housing. There is no cable from the pedal.',
    signal:
      'Two wires drive it in both directions. Two sensors report the angle in opposite ways, so that the computer notices any error.',
    fault: 'A warning light and a gentle emergency mode with raised idle. Often the plate is only dirty.',
  },
  camvalves: {
    name: 'Cam adjuster solenoids',
    what: 'Two magnets in the front cover, one in front of each camshaft.',
    signal:
      'The computer pulses the current, 150 times per second on the M274. The pin then pushes the oil valve in the adjuster.',
    fault: 'Uneven idle, less torque and a code for the camshaft. Oil in the plug is a warning sign.',
  },
  lift: {
    name: 'Valve lift actuator',
    what: 'Two magnets in one round housing on top of the cover. They move the sleeves of the intake camshaft.',
    signal:
      'A short pulse drops one pin into a groove. One pin shifts to the low lobe, the other back to the high one.',
    fault:
      'A fault code for the valve lift. The engine stays on one set of lobes, with less power or more consumption.',
  },
  wastegate: {
    name: 'Wastegate motor',
    what: 'An electric motor with gears that moves the flap at the turbine through a rod.',
    signal:
      'Two wires drive it, and a sensor reports the position of the rod. It can hold the flap anywhere, even without boost.',
    fault: 'Too much or too little boost and reduced power. A new motor has to learn its end stops.',
  },
  recirculation: {
    name: 'Blow-off valve',
    what: 'A solenoid valve on the housing of the compressor.',
    signal:
      'When the driver lifts off, the computer opens it for a moment. The air flows back to the inlet, and the turbo keeps spinning.',
    fault: 'Fluttering noises on lifting off, or weak boost because the valve does not close.',
  },
  purge: {
    name: 'Purge valve',
    what: 'A solenoid valve in the line from the charcoal filter to the intake manifold.',
    signal: 'The computer pulses it. The more often it opens, the more fuel vapor flows into the engine.',
    fault: 'Hard starting after filling up, or a code for a leak in the tank system.',
  },
  ventvalve: {
    name: 'Crankcase vent valve',
    what: 'A valve on the face of the oil separator. It controls the gas at part load.',
    signal: 'It opens when the manifold has a vacuum and closes under boost, so that no boost gets into the crankcase.',
    fault: 'Rough idle, whistling or oil consumption. Code P052E stands for the venting of the crankcase.',
  },
  ventheater: {
    name: 'Vent line heater',
    what: 'A small heating element in the hose from the cover to the air pipe.',
    signal: 'It warms the hose in frost. Without it, water from the gas could freeze and close the line.',
    fault: 'Nothing in summer. In hard frost, oil can be pressed out of the seals.',
  },
  coolantpump: {
    name: 'Electric coolant pump',
    what: 'A 12-volt motor with its own electronics, low at the front of the exhaust side.',
    signal:
      'The computer sends the wanted speed over one data wire, and the pump reports faults the same way. A parts maker names LIN and pulse control for it.',
    fault: 'A coolant warning and less power. Check the supply and the plug before you change the pump.',
  },
  thermostat: {
    name: 'Thermostat drive',
    what: 'An electric drive on top of the thermostat housing at the front.',
    signal:
      'The computer uses it to hold the engine warmer at low load and cooler at full load. On the M274 a heating element does this job.',
    fault: 'The engine runs hotter than it should under load, or a fault code for the thermostat.',
  },
  oilvalve: {
    name: 'Oil pressure valve',
    what: 'A solenoid valve low on the block, near the oil pump.',
    signal:
      'The computer switches it between the two stages of the pump, 1.7 and 3.9 bar on the M274. Without current the pressure is high.',
    fault: 'The pressure stays at one level, and a fault code is stored.',
  },
  compressor: {
    name: 'Compressor control valve',
    what: 'A valve at the rear of the air conditioning compressor.',
    signal: 'Pulses of current set the tilt of the plate inside, and so how much refrigerant flows.',
    fault: 'Warm air from the vents although there is enough refrigerant.',
  },
  starter: {
    name: 'Starter connections',
    what: 'A heavy cable straight from the battery, and a thin wire that tells the solenoid to engage.',
    signal:
      'The thin wire carries a few amps. The cable, 35 mm² thick, then feeds several hundred amps, so any poor contact costs cranking speed.',
    fault: 'Only a click, or slow cranking. Often it is a loose nut or a corroded cable, not the motor.',
  },
  alternator: {
    name: 'Alternator connections',
    what: 'A thick cable to the battery plus and one data wire for the regulator.',
    signal:
      'The computer sets the voltage, between about 12 and 15 V. It charges more when the car slows down and less when it accelerates.',
    fault: 'The battery light comes on, and the battery runs flat within an hour or so.',
  },
  vehicle: {
    name: 'Vehicle connector',
    what: 'The plug between the engine harness and the rest of the car.',
    signal:
      'It brings fused battery supply and one pair of data wires. Pedal, gearbox and brakes talk to the engine over this pair.',
    fault: 'Without supply the engine is dead. With a data fault it often runs, but warning lights come on.',
  },
};
