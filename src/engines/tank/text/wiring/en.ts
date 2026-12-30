import type { TankText } from '../../catalog';

export const wiring: TankText['wiring'] = {
  unit: {
    name: 'Junction box',
    what: 'A sealed metal box on the front of the timing case. Every wire of the engine ends at a terminal inside it.',
    signal:
      'It measures and decides nothing. It only connects each engine wire with a pin of the two plugs that lead to the hull, so a mechanic can test every circuit in one place.',
    fault: 'Several gauges fail together. Look for water, a loose terminal or a corroded ground screw.',
  },
  tacho: {
    name: 'Tachometer generator',
    what: 'A small generator on the front end of a camshaft of the right bank. It turns at half the speed of the crankshaft.',
    signal:
      'Its magnet produces three alternating voltages. They rise with speed, up to about 24 V, and drive a small motor inside the gauge. It needs no supply of its own.',
    fault: 'The rpm gauge falls to zero or trembles while the engine runs evenly.',
  },
  coolant: {
    name: 'Coolant temperature sensors',
    what: 'Two brass probes, one in the front cylinder head of each bank, where the coolant leaves hot.',
    signal:
      'The resistance falls as it warms: about 2,500 Ω at 20 °C and 300 Ω at 80 °C. Each bank has its own reading, because each has its own pump.',
    fault: 'One bank seems too hot or too cold. Swap the two plugs: if the fault moves along, the sensor is good.',
  },
  boost: {
    name: 'Boost pressure sensor',
    what: 'A pressure cell on the intake manifold of the right bank, behind the turbochargers and the charge cooler.',
    signal:
      'It reports the pressure of the charge air, from zero at idle to about 2 bar above the outside air at full power.',
    fault: 'A low reading with black smoke points to an air leak or a worn turbocharger, not to the sensor.',
  },
  oil: {
    name: 'Oil pressure sensor',
    what: 'A steel pressure cell on the filter bracket, at the left of the engine. It measures behind the filters, just before the bearings.',
    signal: 'It reports about 5 bar at speed and at least 2 bar at hot idle. The driver sees the value on a gauge.',
    fault:
      'Stop the engine at once if the reading drops. Confirm it with a mechanical gauge before you blame the sensor.',
  },
  clogging: {
    name: 'Oil filter switch',
    what: 'A switch on the filter bracket. It compares the oil pressure before and after the four filters.',
    signal:
      'It has only two states. When clogged paper raises the difference above about 2 bar, it closes and lights a warning lamp.',
    fault:
      'A lamp that stays on with warm oil calls for new filters. After a cold start it may light briefly, because the oil is thick.',
  },
  oiltemp: {
    name: 'Oil temperature sensor',
    what: 'A brass probe in the left wall of the oil pan. The oil that drips from bearings and pistons runs over it.',
    signal:
      'Its resistance falls as the oil warms. About 80 to 100 °C is normal, and above 115 °C the driver must reduce the load.',
    fault: 'A wrong reading hides an overheated engine, or keeps the driver from using full power.',
  },
  oillevel: {
    name: 'Oil level switch',
    what: 'A float switch in the right wall of the oil pan. This pan should be almost empty, because pumps move the oil to a separate tank.',
    signal:
      'It is open while the pan is empty. If oil collects, the float rises, closes the contact and lights a lamp.',
    fault: 'A lamp on level ground means that a scavenge pump has failed. A stuck float gives no warning at all.',
  },
  exhaust: {
    name: 'Exhaust temperature sensors',
    what: 'A long probe in each exhaust pipe, just before the turbine. It reaches into the gas of six cylinders.',
    signal:
      'Two different metals joined at the tip make about 0.04 mV per degree, or 30 mV at 750 °C. The two gauges let the driver compare the banks.',
    fault:
      'One low reading means a dead cylinder or a burnt probe. Two high ones mean overload or a clogged charge cooler.',
  },
  stop: {
    name: 'Stop solenoid',
    what: 'An electromagnet on the rear of the governor, at the end of the injection pump.',
    signal:
      'A press of the stop button sends 24 V through its coil. It pulls the control rod of the pump to zero, no more fuel is injected and the engine runs down.',
    fault: 'The engine does not stop at the button. The driver then has to pull the mechanical stop lever.',
  },
  heater: {
    name: 'Intake air heaters',
    what: 'A heating element in each intake manifold. The metal of the engine is the way back for the current.',
    signal:
      'At 24 V each draws about 20 A for up to a minute before a cold start. The air it warms helps the first fuel to catch fire.',
    fault: 'White smoke and long cranking in frost. Often only the terminal nut is loose.',
  },
  starter: {
    name: 'Starter connections',
    what: 'A heavy cable straight from the batteries, and a thin wire that tells the solenoid to engage.',
    signal:
      'The thin wire carries a few amps. The cable, 70 mm² thick, then feeds many hundreds of amps at 24 V, so any poor contact costs cranking speed.',
    fault: 'Only a click, or slow cranking. Often it is a loose nut or a corroded cable, not the motor.',
  },
  instruments: {
    name: 'Instrument connector',
    what: 'The round metal plug on the right of the timing case. A cable leads from it to the gauges and lamps of the driver.',
    signal:
      'Every sensor wire passes through here unchanged: three phases for the rpm gauge, four wires for the exhaust probes, one for each other reading, and a shared ground.',
    fault: 'If all gauges jump over bumps, check that the coupling ring of this plug is tight.',
  },
  vehicle: {
    name: 'Power connector',
    what: 'The round metal plug on the left of the timing case. It joins the engine with the batteries and switches in the hull.',
    signal:
      'It brings 24 V through a 50 A fuse, and the switched wires for starter, heaters and stop solenoid. The generator that charges the batteries is driven from the gearbox.',
    fault: 'The starter stays silent and the stop button does nothing, but a running engine keeps running.',
  },
};
