import type { DieselText } from '../../catalog';

export const ancillaries = {
  waterpump: {
    name: 'Switchable Coolant Pump',
    material: 'Aluminum with a sliding sleeve',
    what: 'The pump behind the timing belt. A sleeve can slide over its wheel, and an electric valve commands it.',
    purpose:
      'It pushes coolant through block and head. After a cold start the sleeve covers the wheel, and no coolant flows.',
    note: 'Standing coolant lets the engine warm up in less time. Without current the sleeve is open, so a fault never stops the cooling.',
    wear: [
      ['Coolant at the lower belt cover', 'a worn seal in the pump.'],
      ['Engine gets hot and the heater stays cold', 'the sleeve sticks over the wheel.'],
    ],
    service: ['The valve is N489. With current, no coolant flows.'],
  },
  thermostat: {
    name: 'Thermostat',
    material: 'Plastic housing, wax valve',
    what: 'A housing on the side of the block with a valve that works by the swelling of wax.',
    purpose:
      'It sends cold coolant straight back to the pump and hot coolant through the radiator. So the engine keeps its temperature.',
    note: 'A valve that hangs open costs fuel all winter and keeps the filter from getting hot enough to clean itself.',
    wear: [
      ['Engine never gets warm', 'the valve stays open.'],
      ['Overheating', 'the valve stays shut.'],
    ],
    service: ['Coolant G13. The CVCA engine holds 8.0 liters.'],
  },
  coolantpipes: {
    name: 'Coolant Pipes',
    material: 'Plastic and steel',
    what: 'The connection at the flywheel end of the head, and the pipe along the block back to the pump.',
    purpose:
      'Hot coolant leaves here for the heater and the exhaust cooler. An electric pump helps when the main pump is switched off.',
    note: 'This engine has three circuits: a small one for the heater, a large one with the radiator, and a separate one for the charge air.',
    wear: [
      ['Pink crust at a joint', 'a slow leak.'],
      ['Gurgling behind the dashboard', 'air in the system.'],
    ],
    service: ['After a repair run “Filling Cooling System” in the tester. Rear coolant pipe 10 Nm.'],
  },
  ribbedbelt: {
    name: 'Ribbed Belt',
    material: 'Rubber with fibers, six ribs',
    what: 'The belt in front of the engine, around the crankshaft, the alternator and the compressor.',
    purpose: 'It takes power from the crankshaft. Its ribs wedge into the grooves and hold without teeth.',
    note: 'It drives only two machines. The coolant pump hangs on the timing belt instead, so the engine stays cool even if this belt breaks.',
    wear: [
      ['Squeal in wet weather', 'a worn belt or a weak tensioner.'],
      ['Battery lamp lights up', 'the belt is torn.'],
    ],
    service: ['Volkswagen’s plan for the 2015 Jetta TDI: check it at 40,000, 80,000 and 120,000 miles.'],
  },
  ribbedtensioner: {
    name: 'Ribbed Belt Tensioner',
    material: 'Aluminum arm with a spring',
    what: 'A roller on an arm. A coiled spring presses it on the back of the belt.',
    purpose: 'It keeps the belt tight and swings with the jerks of the engine, so that the belt does not slip.',
    note: 'It is the only roller of this belt. To take the belt off, turn the arm against its spring and lock it.',
    wear: [
      ['Chirping at idle', 'a dry bearing in the roller.'],
      ['Arm shakes strongly', 'the damping is worn out.'],
    ],
  },
  alternator: {
    name: 'Alternator with Bracket',
    material: 'Aluminum housing, copper windings',
    what: 'The generator at the front on the intake side, on a bracket that also carries the compressor.',
    purpose: 'It turns motion into electric power for the car and charges the battery.',
    note: 'The engine computer raises its output while the car brakes and lowers it while it accelerates. That saves fuel.',
    wear: [
      ['Battery lamp lights up', 'worn brushes or a failed regulator.'],
      ['Howling that rises with speed', 'a worn bearing.'],
    ],
  },
  compressor: {
    name: 'Air Conditioning Compressor',
    material: 'Aluminum',
    what: 'The lowest machine on the ribbed belt. It belongs to the air conditioning.',
    purpose:
      'It compresses the refrigerant, which then cools the air for the cabin. A valve inside sets how much it pumps.',
    note: 'Unbolt it with its hoses and tie it aside. Opening the circuit needs a special station and training.',
    wear: [
      ['No cold air', 'too little refrigerant or a failed valve.'],
      ['Grinding with the air conditioning on', 'a worn compressor.'],
    ],
  },
  starter: {
    name: 'Starter',
    material: 'Steel, with a solenoid',
    what: 'An electric motor low on the intake side, next to the ring gear of the flywheel.',
    purpose: 'The solenoid pushes a small gear into the ring gear, and the motor turns the engine until it fires.',
    note: 'A diesel needs a strong starter, since it has to squeeze the air until fuel lights by itself. Diesel needs no spark, only heat from compression.',
    wear: [
      ['Only a click', 'a weak battery or a worn solenoid.'],
      ['Grinding noise', 'worn teeth on gear or ring.'],
    ],
  },
  harness: {
    name: 'Wiring Harness',
    material: 'Copper wires in a woven sleeve',
    what: 'All wires of the engine in one loom, with a plug for each sensor and actuator. The box at the rear stands for the engine computer.',
    purpose: 'It carries supply, signals and commands between the computer and the engine.',
    note: 'In the car the computer sits below the windshield. Wire colors and pin numbers here only show how it works and are not those of Volkswagen.',
    wear: [
      ['Faults that come and go', 'a loose or wet plug.'],
      ['Several fault codes at once', 'a shared supply or ground is broken.'],
    ],
    service: ['Work on the wiring only with Volkswagen’s diagram for your car.'],
  },
} satisfies Partial<DieselText['parts']>;
