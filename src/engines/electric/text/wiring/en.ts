import type { ElectricText } from '../../catalog';

export const wiring: ElectricText['wiring'] = {
  unit: {
    name: 'Inverter control',
    what: 'The control board under the inverter lid. Outside wires reach it through the black plug on the front, drawn as X1 and X2. High voltage ends on screws, drawn as X3.',
    signal:
      'It compares the wish of the driver with rotor angle and currents, and sets the pulses of the six switches anew about 10,000 times a second.',
    fault: 'The drive does not switch on, or runs with reduced power. Other systems of the car keep working.',
  },
  resolver: {
    name: 'Rotor position sensor',
    what: 'A ring of small coils behind the round cap on the end cover. A steel disc with four waves turns inside it.',
    signal:
      'The inverter feeds one coil with about 7 V at 10,000 Hz. Two others return this voltage, stronger or weaker with the angle. Their ratio gives the position to a fraction of a degree.',
    fault: 'Jerking, or no drive at all: without the angle, the inverter cannot place the field.',
  },
  winding: {
    name: 'Winding temperature sensor',
    what: 'A thermistor among the copper ends of the stator. Its wire comes out through a small flange in the end cover.',
    signal:
      'Its resistance falls from 10,000 Ω at 25 °C to about 200 Ω at 150 °C. Near that limit the inverter takes back power, to protect enamel and magnets.',
    fault: 'Reduced power even when cold, because the inverter assumes the worst if the signal is missing.',
  },
  oil: {
    name: 'Oil temperature sensor',
    what: 'A brass probe on top of the gear housing. Its tip sits in the oil that the gears throw up.',
    signal:
      'Its resistance is about 2,500 Ω at 20 °C and 300 Ω at 80 °C. The inverter sets the speed of the oil pump by it, since cold oil is thick.',
    fault: 'The pump runs at a fixed high speed. That can be heard at standstill and costs a little range.',
  },
  coolant: {
    name: 'Coolant temperature sensor',
    what: 'A brass probe in the front wall of the inverter, beside the hose where the coolant enters.',
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 500 Ω at 65 °C. The car sets coolant pump and radiator fan by this value.',
    fault: 'Fan and pump run all the time, and power may be limited as a precaution.',
  },
  current: {
    name: 'Phase current sensors',
    what: 'A black ring around each of the three copper bars, inside the inverter. No plug can be seen from outside.',
    signal:
      'A Hall chip measures the magnetic field of the bar without touching it. The signal rests at 2.5 V, and moves up to 4.5 V or down to 0.5 V with the direction of the current.',
    fault:
      'Immediate shutdown, since the torque can no longer be controlled. A slow drift is felt as a slight shudder.',
  },
  module: {
    name: 'Power module temperature sensors',
    what: 'A tiny thermistor on the ceramic plate of every power module, close to the chips.',
    signal:
      'It has 5,000 Ω at 25 °C and about 500 Ω at 100 °C. The chips heat up within a fraction of a second, so the inverter calculates their peak from this value.',
    fault: 'Power is limited, or the inverter stops one step before the chips would be damaged.',
  },
  voltage: {
    name: 'Battery voltage sensor',
    what: 'A chain of resistors at the input of the large capacitor, inside the inverter.',
    signal:
      'It divides 400 V down to about 2 V, and an insulated amplifier passes that on. The inverter also checks here that the voltage falls below 60 V after switching off.',
    fault: 'The drive does not switch on, because the inverter cannot tell whether the capacitor is charged.',
  },
  interlock: {
    name: 'High-voltage interlock',
    what: 'A bridge between two small pins inside the orange plug. It closes only when the plug is fully seated.',
    signal:
      'A few milliamperes flow through the loop. When the plug is pulled, this current stops first, and the battery opens its main relays before the large contacts part.',
    fault: 'The car reports a high-voltage fault and will not start. Often a plug was not pushed fully home.',
  },
  park: {
    name: 'Parking lock actuator',
    what: 'A small motor with gears on top of the gear housing. It moves the cone under the pawl.',
    signal:
      'Two wires drive the motor in both directions. Three more belong to a sensor that reports whether the lock is really in.',
    fault: 'A warning that Park was not reached. Use the parking brake, because the car may roll.',
  },
  oilpump: {
    name: 'Oil pump motor',
    what: 'A brushless motor with its own electronics, on the end of the pump below the drive motor.',
    signal:
      'It draws up to about 5 A at 12 V. A single data wire brings the wanted speed, and the pump answers with its real speed and any fault.',
    fault: 'An overheating warning and less power, because rotor and windings lose their oil cooling.',
  },
  vehicle: {
    name: 'Vehicle connector',
    what: 'The plug between this harness and the rest of the car.',
    signal:
      'It brings 12 V through a fuse, and a wire that wakes the inverter. A twisted pair of data wires carries the wanted torque from the pedal, at 500,000 bits per second.',
    fault: 'Without 12 V or data there is no drive, even with a full high-voltage battery.',
  },
  motor: {
    name: 'Motor phases',
    what: 'Three flat copper bars of 17 × 3.4 mm that lead from the power modules down to the windings.',
    signal:
      'Each carries an alternating current, shifted by a third of a cycle against the next. Its frequency follows the speed, up to 1,067 cycles a second at 16,000 rpm.',
    fault: 'With one phase broken, the motor shudders and will not start. The inverter notices and shuts down.',
  },
  traction: {
    name: 'High-voltage battery',
    what: 'The two thick orange cables in the orange plug, 50 mm² each. Both are insulated from the metal of the car.',
    signal:
      'They bring 400 V and up to about 400 A. When the car brakes, the current flows back. Main relays and the fuse sit in the battery, far from this drive.',
    fault:
      'No drive at all. Never touch orange cables: only trained people may work on them, with the battery switched off.',
  },
};
