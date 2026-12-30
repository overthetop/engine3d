/* What a wiring harness is made of. The 3D harness, the drawings and the tables all come from this one description. */
import type { Vec3 } from '../types';
import type { Finish } from './finishes';

/** The part of every engine that holds its wiring. */
export const HARNESS = 'harness';
/** The control unit, or whatever all wires lead to. */
export const UNIT = 'unit';

/** Color codes of IEC 60757, with the paint of a wire in the drawings. */
export const WIRE_COLORS = {
  BK: '#1d1f23',
  BN: '#7a4a25',
  RD: '#c92f27',
  OG: '#e4701a',
  YE: '#eebf1c',
  GN: '#2f8f4a',
  BU: '#2b62b8',
  VT: '#7d4bab',
  GY: '#8d949c',
  WH: '#ffffff',
  PK: '#e58bab',
} as const;
export type WireColor = keyof typeof WIRE_COLORS;

/**
 * What a wire carries, as printed beside a pin. "B+" goes straight to the battery, and "E" is the metal of the engine:
 * neither ends at the control unit.
 */
export type WireRole =
  | 'SIG'
  | 'GND'
  | 'SHD'
  | 'CTL'
  | 'EXC'
  | 'CAN H'
  | 'CAN L'
  | 'LIN'
  | 'BUS A'
  | 'BUS B'
  | 'L1'
  | 'L2'
  | 'L3'
  | 'U'
  | 'V'
  | 'W'
  | 'DC+'
  | 'DC−'
  | 'B+'
  | 'E'
  | '+'
  | '−'
  | `${number} V`
  | `${number} V AC`;

/** Main color, a second color for the stripe if there is one, and what the wire carries. */
export type Wire = readonly [color: WireColor | `${WireColor}/${WireColor}`, role: WireRole];

/** Circuit symbols of the wiring diagram. */
export type CircuitSymbol =
  | 'thermistor'
  | 'thermocouple'
  | 'hall'
  | 'coil'
  | 'piezo'
  | 'pressure'
  | 'slider'
  | 'divider'
  | 'switch'
  | 'lambda'
  | 'flow'
  | 'solenoid'
  | 'motor'
  | 'generator'
  | 'heater'
  | 'spark'
  | 'plug'
  | 'battery'
  | 'optical';

/** Bodies that shapes.ts can build. "none" is for hardware that another part already shows. */
export type DeviceShape =
  | 'thread'
  | 'pressure'
  | 'flange'
  | 'knock'
  | 'probe'
  | 'plug'
  | 'eyelet'
  | 'round'
  | 'head'
  | 'pickup'
  | 'box'
  | 'ecu'
  | 'cabinet'
  | 'none';

/** Where one piece sits: its foot, the direction away from the engine, and the way of its cable to the loom. */
export interface Spot {
  at: Vec3;
  out: Vec3;
  lead?: readonly Vec3[];
  /** Turn around its own axis, in degrees. */
  turn?: number;
}

export interface Device {
  id: string;
  kind: 'unit' | 'sensor' | 'actuator' | 'supply';
  shape: DeviceShape;
  symbol: CircuitSymbol;
  /** One for each copy, such as the injectors of all cylinders. */
  spots: readonly [Spot, ...Spot[]];
  /** Wires of one copy, in the order of its pins. */
  wires: readonly Wire[];
  /** Cross-section of the wires in mm², 0.5 if left out. Beside a battery cable, the others stay at 0.5. */
  gauge?: number;
  /** Parts that turn to glass to show it, for a device inside a closed housing. */
  hiddenBy?: readonly string[];
  /** Fuse in the first wire, such as "30 A". */
  fuse?: string;
  /** On the screw terminals X3 of an inverter, apart from the plugs with low voltage. */
  highVoltage?: boolean;
  /** Twisted together inside a screen, because the signal is weak. */
  screened?: boolean;
}

/** A piece of the loom that several cables share. */
export interface Run {
  path: readonly Vec3[];
  r: number;
}

export interface WiringDefinition {
  /** Size of the plugs and sensors, 1 for 100 mm in one unit. */
  scale: number;
  /** Outside of the loom. Conduit has ribs this far apart. */
  cover: { finish: Finish; pitch?: number };
  /** Azimuth and elevation of the harness layout, in degrees. */
  view: readonly [azimuth: number, elevation: number];
  runs: readonly Run[];
  /** The unit comes first. */
  devices: readonly Device[];
}

/** The middle of a device, a little above its foot. */
export const middleOf = ({ at, out }: Spot, scale: number): Vec3 => {
  const lift = (0.12 * scale) / Math.hypot(...out);
  return [at[0] + out[0] * lift, at[1] + out[1] * lift, at[2] + out[2] * lift];
};

export interface Pin {
  wire: Wire;
  /** Number on the plug of the device. */
  pin: number;
  /** Plug and number on the control unit, if it ends there. */
  unitPin: string | null;
  /** Cross-section in mm². */
  gauge: number;
}

/** On which plug of the unit a device ends: high voltage on X3, sensors on X1, everything else on X2. */
function plugOf({ kind, highVoltage }: Device) {
  if (highVoltage) return 'X3';
  return kind === 'sensor' ? 'X1' : 'X2';
}

const DIRECT = new Set<WireRole>(['B+', 'E']);

/** The pins of every device. The plugs of the unit are filled in the order of the devices. */
export function pinsOf(devices: readonly Device[]): ReadonlyMap<string, readonly Pin[]> {
  const used: Record<string, number> = {};
  return new Map(
    devices.map((device) => {
      const plug = plugOf(device);
      const hasCable = device.wires.some(([, role]) => role === 'B+');
      const pins = device.wires.map((wire, i) => {
        const [, role] = wire;
        const gauge = hasCable && role !== 'B+' ? 0.5 : (device.gauge ?? 0.5);
        if (DIRECT.has(role)) return { wire, pin: i + 1, unitPin: null, gauge };
        used[plug] = (used[plug] ?? 0) + 1;
        return { wire, pin: i + 1, unitPin: `${plug}.${used[plug]}`, gauge };
      });
      return [device.id, pins];
    }),
  );
}
