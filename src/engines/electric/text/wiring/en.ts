import type { ElectricText } from '../../catalog';

export const wiring: ElectricText['wiring'] = {
  unit: {
    name: 'Inverter control J841',
    what: 'The control board under the inverter lid. Outside wires reach it through the black plug on the front, drawn as X1 and X2. High voltage ends on screws, drawn as X3.',
    signal:
      'It compares the wish of the driver with rotor angle and currents, and sets the pulses of the six switches anew about 10,000 times a second.',
    fault: 'The drive does not switch on, or runs with reduced power. Other systems of the car keep working.',
  },
  resolver: {
    name: 'Rotor position sensor G713',
    what: 'A ring of small coils behind the connection cover. A steel disc with four waves turns inside it.',
    signal:
      'The turning disc changes the voltage in the coils. Two pairs of wires carry waves that are shifted by a quarter cycle, and the inverter calculates the angle from both.',
    fault: 'Jerking, or no drive at all: without the angle, the inverter cannot place the field.',
  },
  winding: {
    name: 'Winding temperature sensor G712',
    what: 'A thermistor between two coils at the welded end of the stator. Its wires share the black plug with the position sensor.',
    signal:
      'Its resistance falls as it gets hotter, typically from 10,000 Ω at 25 °C to a few hundred at 150 °C. From about 160 °C the inverter reduces the power.',
    fault: 'Reduced power even when cold, because the inverter assumes the worst if the signal is missing.',
  },
  current: {
    name: 'Phase current sensors',
    what: 'A black ring around each of the three copper bars, inside the inverter. No plug can be seen from outside.',
    signal:
      'A Hall chip measures the magnetic field of the bar without touching it. The signal typically rests at 2.5 V, and moves up to 4.5 V or down to 0.5 V with the direction of the current.',
    fault:
      'Immediate shutdown, since the torque can no longer be controlled. A slow drift is felt as a slight shudder.',
  },
  module: {
    name: 'Power module temperature sensors',
    what: 'A tiny thermistor for each phase on the ceramic plate of the power module, close to the chips.',
    signal:
      'It typically has 5,000 Ω at 25 °C and about 500 Ω at 100 °C. The chips heat up within a fraction of a second, so the inverter calculates their peak from this value.',
    fault: 'Power is limited, or the inverter stops one step before the chips would be damaged.',
  },
  voltage: {
    name: 'Battery voltage sensor',
    what: 'A chain of resistors at the input of the large capacitor, inside the inverter.',
    signal:
      'It divides 400 V down to about 2 V, and an insulated amplifier passes that on. The inverter also checks here that the voltage falls below 60 V after switching off.',
    fault: 'The drive does not switch on, because the inverter cannot tell whether the capacitor is charged.',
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
    what: 'Three flat copper bars, in this model 15 × 3 mm, that lead from the power module down to the windings.',
    signal:
      'Each carries an alternating current, shifted by a third of a cycle against the next. Its frequency follows the speed, up to 1,067 cycles a second at 16,000 rpm.',
    fault: 'With one phase broken, the motor shudders and will not start. The inverter notices and shuts down.',
  },
  traction: {
    name: 'High-voltage battery',
    what: 'The two thick orange cables in the orange plug. Both are insulated from the metal of the car.',
    signal:
      'They bring 150 to 475 V and up to 450 A. When the car brakes, the current flows back. Main relays and the fuse sit in the battery, far from this drive.',
    fault:
      'No drive at all. Never touch orange cables: only trained people may work on them, with the battery switched off.',
  },
};
