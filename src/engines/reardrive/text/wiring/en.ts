import type { RearDriveText } from '../../catalog';

export const wiring: RearDriveText['wiring'] = {
  unit: {
    name: 'Inverter control',
    what: 'The control board inside the inverter, facing the gears. Outside wires reach it through the black plug on top, drawn as X1 and X2. High voltage ends on screws, drawn as X3.',
    signal:
      'It compares the wish of the driver with rotor angle and currents, and sets the pulses of the six groups of modules anew about 10,000 times a second.',
    fault: 'The drive does not switch on, or runs with reduced power. Other systems of the car keep working.',
  },
  resolver: {
    name: 'Rotor position sensor',
    what: 'A ring of twelve small coils behind the round lid on the end cover. A steel disc with three waves turns inside it.',
    signal:
      'The inverter feeds one winding with about 7 V at 10,000 Hz. Two others return this voltage, stronger or weaker with the angle. Their ratio gives the position to a fraction of a degree.',
    fault: 'Jerking, or no drive at all: without the angle, the inverter cannot place the field.',
  },
  winding: {
    name: 'Winding temperature sensors',
    what: 'Two thermistors among the copper ends of the stator. Their wires come out through small flanges in the end cover.',
    signal:
      'The resistance falls from 10,000 Ω at 25 °C to about 200 Ω at 150 °C. Near that limit the inverter takes back power, to protect enamel and magnets.',
    fault: 'Reduced power even when cold, because the inverter assumes the worst if a signal is missing.',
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
    what: 'A brass probe in the side wall of the inverter, below the inlet hose.',
    signal:
      'Its resistance falls as it warms: about 2,500 Ω at 20 °C and 500 Ω at 65 °C. The car sets coolant pump and radiator fan by this value.',
    fault: 'Fan and pump run all the time, and power may be limited as a precaution.',
  },
  current: {
    name: 'Phase current sensors',
    what: 'Black iron rings around two of the three copper bars, inside the inverter. No plug can be seen from outside.',
    signal:
      'A Hall chip in each ring measures the magnetic field of the bar. Its signal rests at 2.5 V, and moves up to 4.5 V or down to 0.5 V with the direction of the current. The board calculates the third current.',
    fault:
      'Immediate shutdown, since the torque can no longer be controlled. A slow drift is felt as a slight shudder.',
  },
  module: {
    name: 'Module temperature sensors',
    what: 'Three tiny thermistors on the floor of the inverter, one for each phase, between its two groups of modules.',
    signal:
      'Each has 5,000 Ω at 25 °C and about 500 Ω at 100 °C. The chips heat up within a fraction of a second, so the inverter calculates their peak from this value.',
    fault: 'Power is limited, or the inverter stops one step before the chips would be damaged.',
  },
  voltage: {
    name: 'Battery voltage sensor',
    what: 'A chain of resistors across the two input terminals of the large capacitor, inside the inverter.',
    signal:
      'It divides 350 V down to about 2 V, and an insulated amplifier passes that on. The inverter also checks here that the voltage falls below 60 V after switching off.',
    fault: 'The drive does not switch on, because the inverter cannot tell whether the capacitor is charged.',
  },
  interlock: {
    name: 'High-voltage interlock',
    what: 'A bridge between two small pins inside the orange plug. It closes only when the plug is fully seated.',
    signal:
      'A few milliamperes flow through the loop. When the plug is pulled, this current stops first, and the battery opens its main relays before the large contacts part.',
    fault: 'The car reports a high-voltage fault and will not start. Often a plug was not pushed fully home.',
  },
  oilpump: {
    name: 'Oil pump motor',
    what: 'A brushless motor with its own electronics, on the end of the pump below the drive motor.',
    signal:
      'It draws up to about 5 A at 12 V. A single data wire brings the wanted speed, and the pump answers with its real speed and any fault.',
    fault: 'An overheating warning and less power, because stator, windings and rotor lose their oil cooling.',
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
    what: 'Three flat copper bars of 15 × 3.2 mm that lead from the inverter past the gears to the windings.',
    signal:
      'Each carries an alternating current, shifted by a third of a cycle against the next. Its frequency follows the speed, up to 900 cycles a second at 18,000 rpm.',
    fault: 'With one phase broken, the motor shudders and will not start. The inverter notices and shuts down.',
  },
  traction: {
    name: 'High-voltage battery',
    what: 'The two thick orange cables in the orange plug, 50 mm² each. Both are insulated from the metal of the car.',
    signal:
      'They bring about 350 V and up to about 600 A. When the car brakes, the current flows back. Main relays and the fuse sit in the battery, far from this drive.',
    fault:
      'No drive at all. Never touch orange cables: only trained people may work on them, with the battery switched off.',
  },
};
