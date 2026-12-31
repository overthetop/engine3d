import type { AudiText } from '../../catalog';

export const wiring: AudiText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A Simos 18.4 control unit. All signal wires of the engine end at its plugs.',
    signal:
      'It reads the sensors, then sets boost, throttle, injection, ignition, cam position, valve lift and coolant flow. All of them serve one goal: the torque that the pedal asks for.',
    fault: 'The engine does not start, or runs on default values with reduced power.',
  },
  crank: {
    name: 'Crankshaft speed sensor',
    what: 'A Hall sensor at the rear of the block. It looks at a wheel with room for 60 teeth, of which two are missing.',
    signal:
      'Each of the 58 teeth switches the voltage. The gap tells the computer where piston 1 is. The sensor also notices when the engine rocks back while it stops.',
    fault: 'The engine dies or does not start. The starter turns, but nothing happens.',
  },
  cam: {
    name: 'Camshaft position sensors',
    what: 'Two Hall sensors in the cover, one above each camshaft.',
    signal:
      'Each looks at a ring with two long and two short teeth. The computer compares it with the crankshaft and sees how far the adjuster has turned the camshaft.',
    fault: 'Long cranking, weak pulling and a fault code for the camshaft position.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A probe at the rear of the cylinder head, on the intake side.',
    signal:
      'Its resistance falls as it warms: the warmer, the lower. It sits at the hottest place of the head, and the computer uses it to steer the rotary valves.',
    fault: 'Hard starting, a fan that never stops, or reduced power as a precaution.',
  },
  knock: {
    name: 'Knock sensor',
    what: 'A ring of piezo ceramic, bolted to the middle of the block. It listens to all four cylinders.',
    signal:
      'Knocking makes the block ring at several thousand vibrations per second. The ceramic turns that into a tiny voltage, and the computer fires that cylinder later or lowers the boost.',
    fault:
      'Less power, since the ignition stays late as a precaution. It only hears well if its bolt has the exact torque from the repair manual.',
  },
  rail: {
    name: 'Fuel pressure sensor',
    what: 'A steel membrane in the fuel rail that bends under the pressure.',
    signal:
      'It gives about 0.5 V without pressure and 4.5 V at the top of its range. The computer compares it with the target and adjusts the pump.',
    fault: 'Reduced power and long cranking. The engine then runs on the low pressure of the tank pump.',
  },
  boost: {
    name: 'Boost pressure sensor',
    what: 'A pressure sensor right at the throttle, on the side of the charge air.',
    signal:
      'It measures the pressure the turbo delivers, up to about 2.2 bar including the 1 bar of the outside air. The computer moves the wastegate until it fits.',
    fault: 'Weak pulling and a fault code for boost. Often a hose has slipped off and the sensor is fine.',
  },
  manifold: {
    name: 'Manifold pressure sensor',
    what: 'A sensor on the intake manifold that measures pressure and air temperature together.',
    signal:
      'From pressure, temperature and engine speed the computer works out how much air each cylinder gets. A separate air mass meter is not needed.',
    fault: 'Rough idle, black smoke or hesitation, because the amount of fuel no longer fits.',
  },
  oillevel: {
    name: 'Oil level and temperature sensor',
    what: 'A heated probe at the oil pan. It has no moving pieces.',
    signal:
      'It is warmed briefly and then cools down. Oil cools it faster than air does, so the time shows the level. In between it reports the oil temperature.',
    fault: 'No oil level on the display, or a warning although the level is right.',
  },
  oilpressure: {
    name: 'Oil pressure switches',
    what: 'Two simple contacts in the bracket of the oil filter, one for each pressure level.',
    signal:
      'F378 switches at 0.5 to 0.8 bar, F22 at 2.3 to 3.0 bar. The computer can see whether the pump has really switched to the higher level.',
    fault: 'The oil light comes on. Measure the pressure with a gauge before you blame the switch.',
  },
  jetswitch: {
    name: 'Piston jet pressure switch F447',
    what: 'A contact at the end of the oil gallery that feeds the piston cooling jets.',
    signal:
      'It closes when the gallery has pressure. The computer compares this with its order to the valve N522, and so notices jets that stay off or never stop.',
    fault: 'A warning, and the engine speed is limited to 4,000 rpm to protect the pistons.',
  },
  flapsensor: {
    name: 'Intake flap sensor G336',
    what: 'A sensor at the front end of the shaft that carries the four intake flaps.',
    signal: 'It reports the angle of the shaft as a voltage. The computer checks whether the flaps have really moved.',
    fault: 'A fault code for the intake flaps. Often the shaft or the vacuum motor is stuck and the sensor is fine.',
  },
  lambda: {
    name: 'Oxygen sensor before the catalyst',
    what: 'A heated broadband probe in the outlet of the turbo.',
    signal:
      'It measures exactly how much oxygen is left, from rich to lean. The computer corrects the injected fuel many times per second. Its heater brings it to about 750 °C.',
    fault: 'Higher consumption, rough idle and a smell of fuel. Old sensors react slowly.',
  },
  lambdacat: {
    name: 'Oxygen sensor after the catalyst',
    what: 'A second, simpler probe behind the catalyst. It checks what the catalyst has done with the gas.',
    signal:
      'Behind a healthy catalyst the voltage stays calm at about 0.7 V. If it swings quickly, the catalyst no longer works.',
    fault: 'An engine warning light. The car usually drives as before.',
  },
  injectors: {
    name: 'Injectors',
    what: 'Four fast solenoid valves whose tips reach into the combustion chambers.',
    signal:
      'A kick of about 65 V opens each one in a fraction of a thousandth of a second. A smaller current then holds it open. Several short sprays per cycle are possible.',
    fault: 'One cylinder shakes or knocks. The plug sits under the intake manifold, which must come off first.',
  },
  pump: {
    name: 'Fuel metering valve',
    what: 'A solenoid valve at the inlet of the high-pressure pump.',
    signal:
      'It closes at some moment during each stroke. The earlier it closes, the more fuel goes to the rail. The pump thus delivers only what is needed.',
    fault: 'The pressure stays low, about 5 bar, and the engine runs with little power.',
  },
  coils: {
    name: 'Ignition coils',
    what: 'Four coils with built-in power electronics, each pushed directly onto its spark plug.',
    signal:
      'The computer sends only a weak signal. The coil then switches about 8 A itself, and when it cuts them off, some 30,000 V jump across the plug.',
    fault: 'Misfires under load. Swapping two coils shows whether the fault moves with them.',
  },
  throttle: {
    name: 'Throttle motor',
    what: 'An electric motor with gears on the throttle housing. There is no cable from the pedal.',
    signal:
      'Two wires drive it in both directions. Two sensors report the angle, one with rising and one with falling voltage, so that the computer notices any error.',
    fault: 'A warning light and a gentle emergency mode with raised idle. Often the plate is only dirty.',
  },
  camvalves: {
    name: 'Cam adjuster solenoids',
    what: 'Two solenoids in the upper timing cover, one in front of each camshaft.',
    signal:
      'The computer pulses the current. The pin of the solenoid pushes the oil valve in the adjuster, and the oil turns the camshaft earlier or later.',
    fault: 'Uneven idle, less torque and a code for the camshaft position. Oil in the plug is a warning sign.',
  },
  lift: {
    name: 'Valve lift actuators',
    what: 'Eight solenoids above the exhaust camshaft, two for each cylinder.',
    signal:
      'A short pulse pushes a pin into the groove of the sliding piece. One actuator shifts to the large lobe, the other back. The returning pin gives a voltage that proves the shift.',
    fault: 'A fault code for one cylinder, and the engine stays on one set of lobes with less power.',
  },
  wastegate: {
    name: 'Wastegate motor',
    what: 'An electric motor with gears that moves the flap at the turbine through a rod.',
    signal:
      'Two wires drive it, and a sensor reports the position of the rod. It can hold the flap anywhere, even without boost.',
    fault: 'Too much or too little boost, a rattle and reduced power. A new motor has to learn its end stops.',
  },
  recirculation: {
    name: 'Recirculation valve',
    what: 'A solenoid valve on the housing of the compressor.',
    signal:
      'When the driver lifts off, the throttle shuts and the air has nowhere to go. The valve opens a way back to the inlet, so that the turbo keeps spinning.',
    fault: 'Fluttering noises on lifting off, or weak boost because the membrane is torn.',
  },
  coolantvalve: {
    name: 'Rotary valve motor',
    what: 'An electric motor on the coolant module. It turns both rotary drums through gears.',
    signal:
      'It receives its target over a data wire and reports the angle back. Without power, a wax element opens an emergency way to the radiator.',
    fault: 'The engine runs hot or never gets warm, and the fan runs at full speed.',
  },
  jets: {
    name: 'Piston jet valve',
    what: 'A solenoid valve in the bracket of the oil filter.',
    signal:
      'With current, it shuts off the oil to the jets under the pistons. This is done when the engine is cold or runs with little load.',
    fault: 'The jets then spray all the time. This does no harm, but costs a little fuel and slows the warm-up.',
  },
  oilvalve: {
    name: 'Oil pressure valve N428',
    what: 'A solenoid valve near the front of the upper oil pan, on the intake side.',
    signal:
      'The computer switches it to change between the low and the high oil pressure. Oil then moves a slider in the pump, and the pump delivers less or more.',
    fault: 'The pressure stays at one level, and a fault code is stored. Check the oil pressure with a gauge.',
  },
  flapvalve: {
    name: 'Intake flap valve N316',
    what: 'A small solenoid valve on the intake manifold.',
    signal:
      'It lets vacuum into the motor of the flaps, or shuts it off. The flaps know two positions, open and closed.',
    fault: 'The flaps do not move. Rough running when cold, or less power at high speed.',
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
      'It brings fused battery supply. One pair of data wires links to the car at 500,000 bits per second, and a second, faster pair called FlexRay carries 10 million.',
    fault: 'Without supply the engine is dead. With a data fault it often runs, but warning lights come on.',
  },
};
