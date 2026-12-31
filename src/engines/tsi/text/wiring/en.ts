import type { TsiText } from '../../catalog';

export const wiring: TsiText['wiring'] = {
  unit: {
    name: 'Engine computer',
    what: 'A Bosch MG1 control unit. All signal wires of the engine end at its plugs. Its place on the power electronics is an example.',
    signal:
      'It reads the sensors, then sets boost, injection, ignition, cam position, oil pressure and coolant flow. It also agrees with the hybrid drive on who supplies the torque.',
    fault: 'The engine does not start, or runs on default values with reduced power.',
  },
  crank: {
    name: 'Crankshaft speed sensor G28',
    what: 'A sensor in the rear seal flange. It looks at a ring with magnets on the crankshaft.',
    signal:
      'It gives a pulse for each pole of the ring. The computer takes speed, position and direction of rotation from it, which helps with a quick restart.',
    fault: 'The engine dies or does not start, while the generator turns it as usual.',
  },
  cam: {
    name: 'Camshaft sensors G1002 and G1003',
    what: 'Two sensors on the camshaft housing, one above each camshaft. Break-away bolts hold them.',
    signal:
      'Each looks at a ring with teeth of different length. The computer compares it with the crankshaft and sees how far the adjuster has turned the camshaft.',
    fault: 'Long cranking, weak pulling and a fault code for the camshaft position.',
  },
  coolant: {
    name: 'Coolant sensors G62 and G82',
    what: 'Two probes: one in the coolant module, and one in the engine itself.',
    signal:
      'Their resistance falls as they warm. From the difference, the computer sets the rotary valves, so that the engine warms up fast and stays below its limit.',
    fault: 'A fan that never stops, hard starting, or reduced power as a precaution.',
  },
  knock: {
    name: 'Knock sensor G61',
    what: 'A ring of piezo ceramic, bolted to the block below the charge air cooler. It listens to all four cylinders.',
    signal:
      'Knocking makes the block ring. The ceramic turns that into a tiny voltage, and the computer fires that cylinder later. At 12.5:1 this protection matters.',
    fault: 'Less power, since the ignition stays late as a precaution. The torque of its bolt affects the signal.',
  },
  rail: {
    name: 'Fuel pressure sensor G247',
    what: 'A steel membrane in the fuel rail that bends under the pressure.',
    signal:
      'It measures the fuel pressure, up to 350 bar. The computer compares it with the target and adjusts the high-pressure pump.',
    fault: 'Reduced power and long cranking, because the injection no longer has a reliable pressure.',
  },
  boost: {
    name: 'Charge pressure sensor GX26',
    what: 'A sensor at the front tank of the charge air cooler, just before the throttle.',
    signal:
      'It measures pressure and temperature of the air behind the cooler. The computer moves the vanes of the turbo until the pressure fits, at most 2.8 bar absolute.',
    fault: 'Weak pulling and a fault code for boost. Often a pipe has slipped off and the sensor is fine.',
  },
  manifold: {
    name: 'Manifold sensor GX9',
    what: 'A sensor on the intake manifold that measures pressure and temperature of the air together.',
    signal:
      'From both and the engine speed, the computer works out how much air each cylinder gets. A separate air mass meter is not needed.',
    fault: 'Rough idle, soot or hesitation, because the amount of fuel no longer fits.',
  },
  oilpressure: {
    name: 'Oil pressure sensor G10',
    what: 'A sensor on the oil gallery. Its place on the block is an estimate.',
    signal:
      'It reports the pressure all the time with the digital SENT protocol. The computer uses it to steer the pump between 1.4 and 3.3 bar.',
    fault: 'Red oil light or full pressure at all times. Measure with a gauge before you replace the sensor.',
  },
  lambda: {
    name: 'Oxygen sensor before the converter',
    what: 'A wide-band probe in the exhaust pipe behind the turbo.',
    signal:
      'It measures how much oxygen is left in the exhaust, and the computer corrects the amount of fuel many times per second. Its heater keeps it hot.',
    fault: 'Higher consumption, rough idle and a warning light for the exhaust.',
  },
  lambdacat: {
    name: 'Oxygen sensor after the converter',
    what: 'A two-point probe at the lower end of the catalytic converter.',
    signal:
      'It jumps between about 0.1 and 0.8 V. A steady voltage shows that the converter stores oxygen well, so the computer can check it.',
    fault: 'Warning light with a code for the converter. Test the probe first, since it is much cheaper.',
  },
  injectors: {
    name: 'Injectors N30 to N33',
    what: 'The plugs of the four injectors, below the fuel rail.',
    signal:
      'Short pulses of current open each valve up to five times per cycle. The length of a pulse decides the amount of fuel.',
    fault: 'One cylinder misfires, the engine shakes, and the code names the cylinder.',
  },
  pump: {
    name: 'Valve of the high-pressure pump',
    what: 'A solenoid on the side of the high-pressure pump.',
    signal:
      'It closes the pump chamber at the right moment of each stroke. The earlier it closes, the more fuel goes to the rail.',
    fault: 'Fuel pressure stays too low, so the engine starts slowly and has little power.',
  },
  coils: {
    name: 'Ignition coils',
    what: 'The plugs of the four coils on top of the engine.',
    signal:
      'The computer sends a weak signal, and the electronics in the coil switch the strong current. When it stops, the spark jumps.',
    fault: 'One cylinder misfires. Swap two coils: if the fault moves along, the coil is bad.',
  },
  throttle: {
    name: 'Throttle GX3',
    what: 'Motor and position sensor in one housing, between cooler and manifold.',
    signal:
      'The motor turns the flap against a spring, and the sensor reports its angle. Without current, the spring leaves a small gap open.',
    fault: 'Warning light and very little power, because the flap stays in its emergency position.',
  },
  camvalves: {
    name: 'Valves for the cam adjusters',
    what: 'The plugs of both solenoid valves on the camshaft housing.',
    signal:
      'The computer switches them on and off many times per second. The share of on time decides which way the adjuster turns, and how far.',
    fault: 'Rough idle or weak pulling, with a code for one camshaft.',
  },
  oilvalve: {
    name: 'Oil pressure valve N428',
    what: 'The plug of the valve on the upper oil pan, on the exhaust side.',
    signal:
      'Pulses of varying length open the way for control oil to the pump. Without current, the pump works at its highest pressure.',
    fault: 'Oil pressure is always high. That does no harm at first, but costs fuel and sets a code.',
  },
  vanes: {
    name: 'Turbo vane actuator GX34',
    what: 'The plug of the actuator with the motor V465 and the sensor G581.',
    signal:
      'The motor moves the vanes, and the sensor reports where they really are. The computer corrects until target and position agree.',
    fault: 'Late or uneven boost, reduced power, and a code for the position of the vanes.',
  },
  coolantvalves: {
    name: 'Coolant valve actuator GX33',
    what: 'The plug of the actuator with the motor N493 and the sensor G1004.',
    signal: 'The motor turns both rotary valves to one of five modes, and the sensor reports the angle.',
    fault: 'The engine warms up slowly or runs too hot, and the fan works at full speed.',
  },
  purge: {
    name: 'Fuel vapor valve N80',
    what: 'A solenoid valve in the line from the vapor canister.',
    signal: 'It opens in short pulses while the engine runs warm, so that the vapor is burned with the mixture.',
    fault: 'Rough idle after filling up, or a code for the tank system.',
  },
  separator: {
    name: 'Oil separator motor V704',
    what: 'The plug with three pins on the lid of the oil separator. The control unit J1240 is inside the lid.',
    signal:
      'The engine computer sends the wanted speed over the LIN bus: 2,000 rpm at idle, up to 12,000 rpm at full load. The motor reports faults the same way.',
    fault: 'Warning light, and later oil in the pressure pipe. The coarse stage still works.',
  },
  hybrid: {
    name: 'Plug of the hybrid drive',
    what: 'The low-voltage plug of the power electronics. The orange high-voltage cables are not part of this harness.',
    signal:
      'Over the CAN bus, the engine computer and the hybrid drive agree on torque, starting and charging, many times per second.',
    fault: 'The car does not get ready to drive, or runs with reduced power.',
  },
  vehicle: {
    name: 'Plug to the car',
    what: 'The plug that joins the engine harness to the wiring of the car.',
    signal: 'It brings 12 V through a fuse of 30 A, ground, and the CAN bus to the other computers of the car.',
    fault: 'Everything is dead, or many fault codes appear at once. Check fuse and ground points first.',
  },
};
