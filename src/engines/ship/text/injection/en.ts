import type { ShipText } from '../../catalog';

export const injection = {
  pumps: {
    name: 'Fuel Pumps',
    material: 'Steel and cast iron',
    what: 'One tall pump per cylinder on the camshaft side, right above its cam.',
    purpose:
      'They press heavy fuel into the cylinder at the top of the stroke, as much as the regulating shaft allows.',
    note: 'Each cylinder has its own pump, so one can be switched off at sea while the other five go on.',
    wear: [
      ['Exhaust gets colder on one cylinder', 'a worn or stuck pump.'],
      ['Fuel in the drain', 'worn sealing rings.'],
    ],
    service: ['Service letter SL09-509: overhaul every 16,000 hours, suction and puncture valves every 8,000.'],
  },
  plungers: {
    name: 'Plungers and Barrels',
    material: 'Hardened steel, lapped as a pair',
    what: 'Steel plungers that fit their barrels to a few thousandths of a millimeter, with a slanted edge.',
    purpose: 'They squeeze the fuel. When the slanted edge meets a hole in the barrel, the injection ends.',
    note: 'Turning the plunger changes the amount of fuel. That is the whole speed control of this engine.',
    wear: [
      ['Hard to start, low pressure', 'a worn pair.'],
      ['Plunger sticks', 'cold or dirty fuel.'],
    ],
    service: ['Service letter SL09-509: guiding life 40,000 hours. Always change plunger and barrel together.'],
  },
  puncture: {
    name: 'Puncture Valves',
    material: 'Steel, worked by air',
    what: 'A small valve on top of every fuel pump, with a thin air pipe along all six.',
    purpose: 'Compressed air opens it, and the fuel flows back instead of into the cylinder: the engine stops.',
    note: 'This works at any speed and without moving the regulating shaft, so it is the emergency stop.',
    wear: [
      ['Engine stops for no reason', 'an air leak from the control valve.'],
      ['One cylinder does not fire', 'its valve is stuck open.'],
    ],
    service: ['Service letter SL09-509: overhaul every 8,000 hours.'],
  },
  fuelrollers: {
    name: 'Fuel Pump Roller Guides',
    material: 'Case-hardened steel',
    what: 'Rollers on a movable link that follow the fuel cams below the pumps.',
    purpose: 'They lift the plungers. When the link swings over, the roller meets the cam earlier or later.',
    note: 'This is how the engine runs backward: the same cam works for both directions.',
    wear: [
      ['Engine fires in one direction only', 'a roller in the wrong position.'],
      ['Flat spot', 'the roller did not turn.'],
    ],
    service: ['Service letter SL09-509: check surfaces and free turning in place every 1,500 hours.'],
  },
  reversing: {
    name: 'Reversing Cylinders',
    material: 'Aluminum, worked by air',
    what: 'Small air cylinders beside the fuel pumps, with two air pipes along the engine.',
    purpose: 'They push the rollers of the fuel pumps to the other side before the engine starts backward.',
    note: 'The ship has no reverse gear. The whole engine stops and starts again the other way.',
    wear: [
      ['One cylinder stays cold after reversing', 'its link did not swing over.'],
      ['Air hisses', 'a worn seal.'],
    ],
    service: ['Service letter SL09-509: check the moving parts every 3,000–4,000 hours.'],
  },
  regshaft: {
    name: 'Regulating Shaft and Governor',
    material: 'Steel, electric actuator',
    what: 'A long shaft along the fuel pumps, turned by the governor at the front end.',
    purpose: 'It sets how much fuel all six pumps deliver, by turning their plungers together.',
    note: 'The governor keeps the speed steady in heavy seas, when the propeller comes out of the water.',
    wear: [
      ['Speed swings up and down', 'play in the joints.'],
      ['Shaft is hard to move', 'a sticking pump. Find it before the next start.'],
    ],
    service: ['Service letter SL09-509: check the moving parts every 3,000–4,000 hours.'],
  },
  fuelpipes: {
    name: 'High-Pressure Fuel Pipes',
    material: 'Steel, double-walled',
    what: 'Thick steel pipes from every pump to a block, and from there to both fuel valves.',
    purpose: 'They carry the fuel to the valves. A second pipe around them catches any leak and leads it to an alarm.',
    note: 'Fuel spraying onto a hot exhaust pipe is the worst danger in an engine room. The outer pipe prevents it.',
    wear: [
      ['Leak alarm', 'a cracked inner pipe or a bad seat.'],
      ['Drip at a nut', 'a damaged conical seat.'],
    ],
    service: [
      'Service letter SL2020-707: never tighten a leaking nut. Take the pipe off, clean the conical seats and check them.',
    ],
  },
  injectors: {
    name: 'Fuel Valves',
    material: 'Steel, hard nozzles',
    what: 'Two valves in every cover, on either side of the exhaust valve.',
    purpose: 'They open by themselves under the pressure of the fuel and spray it in fine jets along the cover.',
    note: 'There is no valve in the middle because the exhaust valve sits there. Two jets meet from the sides instead.',
    wear: [
      ['Black smoke, hot cylinder', 'worn nozzle holes.'],
      ['Burned spots on the piston', 'a dripping valve.'],
    ],
    service: ['Service letter SL09-509: overhaul every 8,000 hours. Renew nozzle and spindle guide every 16,000.'],
  },
  fuelmain: {
    name: 'Fuel Supply and Return Pipes',
    material: 'Steel, lagged and heated',
    what: 'Two lagged pipes along the pumps, with shut-off valves and an overflow valve at the rear end.',
    purpose: 'They keep more hot fuel moving than the engine burns, so that it never cools down and thickens.',
    note: 'Hot fuel even flows while the engine stands still. It can then start at once, without changing to diesel oil.',
    wear: [
      ['Pumps stick after a stop', 'the heating failed.'],
      ['Pressure drops', 'a dirty filter or gas in the fuel.'],
    ],
    service: ['Project guide S50MC-C8: 5.7 m³ of fuel circulate per hour. The overflow valve is set to 12 bar.'],
  },
} satisfies Partial<ShipText['parts']>;
