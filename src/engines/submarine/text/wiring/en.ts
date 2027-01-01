import type { SubmarineText } from '../../catalog';

export const wiring: SubmarineText['wiring'] = {
  unit: {
    name: 'Alarm panel',
    what: 'A steel case on the front cover, above the gauge board. Every wire of the engine ends at a terminal inside it.',
    signal:
      'A knob picks one probe, and the meter behind the dark window shows its temperature. Green, yellow and red lamps show the alarms. The panel only warns: stopping the engine is up to the crew.',
    fault: 'All lamps stay dark. Check the fuse first, and watch the gauges until it works again.',
  },
  exhaust: {
    name: 'Exhaust temperature probes',
    what: 'Ten probes, one per cylinder, in the wall of the left exhaust manifold, above the hand covers.',
    signal:
      'Two different metals joined at the tip make about 0.055 mV per degree, or 19 mV at 350 °C. The meter on the panel needs no other current for this.',
    fault:
      'One hot cylinder gets too much fuel or too little air. One cold cylinder does not fire. Swap two probes to rule out a bad one.',
  },
  overspeed: {
    name: 'Overspeed contact',
    what: 'A small switch under the overspeed governor, moved by its flyweights.',
    signal:
      'It closes at about 790 rpm, a tenth above full speed, and sounds the horn. By then the overspeed governor has already cut the fuel by purely mechanical means.',
    fault:
      'An alarm at normal speed points to a contact out of adjustment. Without the contact, the governor still protects the engine.',
  },
  oil: {
    name: 'Oil pressure contact',
    what: 'A pressure switch on the side of the oil strainer, in the oil that flows to the bearings.',
    signal:
      'A spring closes the contact when the pressure falls below about 1.5 bar. It is also closed while the engine stands still, so the crew mutes the horn before starting.',
    fault: 'Stop the engine at once if the alarm comes. Compare it with the gauge only after that.',
  },
  oiltemp: {
    name: 'Oil temperature probe',
    what: 'A probe with a round head in the side of the oil pan, near the front. It sits in the hot oil that comes back from bearings and pistons.',
    signal:
      'A thin nickel wire has 100 Ω at 0 °C and about 142 Ω at 70 °C, a normal value here. Above 90 °C the panel gives an alarm.',
    fault:
      'A slow rise means a dirty oil cooler or warm sea water. A quick one can come from a bearing that is running hot.',
  },
  water: {
    name: 'Cooling water contact',
    what: 'A brass switch on the water outlet at the front, where the cooling water leaves the engine hot.',
    signal: 'A metal strip bends as it warms and closes the contact at about 85 °C. Below that, no current flows.',
    fault:
      'An alarm means too little water, a worn pump or a closed valve. A broken wire gives no warning at all, so the crew tests it often.',
  },
  genair: {
    name: 'Generator air probe',
    what: 'A probe with a round head in the side of the air duct, between the generator and its cooler.',
    signal:
      'It measures the air after it has passed the hot windings. Its nickel wire has about 142 Ω at 70 °C. At 80 °C the panel gives an alarm.',
    fault: 'Air that gets warmer at the same load means a clogged cooler. The crew then has to reduce the current.',
  },
  genbearing: {
    name: 'Generator bearing probe',
    what: 'A probe with a round head in the rear end cover of the generator, next to the bearing of the shaft.',
    signal:
      'It watches the only bearing of the generator, because the crankshaft carries the other end. About 135 Ω means 60 °C. At 85 °C the panel gives an alarm.',
    fault: 'A quick rise is nearly always real: too little oil or a damaged bearing.',
  },
  shunt: {
    name: 'Current shunt',
    what: 'Two brass blocks joined by metal strips, in one of the three thick cables of the generator.',
    signal:
      'The whole current flows through it. At 3,000 A it loses just 60 mV, and a sensitive meter shows that as amps. Full power is about 2,650 A.',
    fault:
      'A reading that jumps means loose screws at the thin wires. Never work on it while the generator runs: it carries 415 V.',
  },
  tacho: {
    name: 'Tachometer generator',
    what: 'A small generator on the front end of the lower crankshaft. It turns at the same speed as the engine.',
    signal:
      'A magnet turns inside a coil and makes an alternating voltage that rises with speed, up to about 20 V at 720 rpm. It moves the needle of a dial in the control room.',
    fault: 'The needle drops to zero or trembles while the engine runs evenly. Look for a loose plug or a worn drive.',
  },
  horn: {
    name: 'Alarm horn',
    what: 'The red horn on the plate beside the alarm panel.',
    signal:
      'At 24 V a magnet makes a steel plate vibrate hundreds of times per second. It has to be louder than the engine. The lamp stays lit until the fault is gone.',
    fault: 'A silent horn leaves only the lamps, and they are easy to miss. The crew tests both before every start.',
  },
  boat: {
    name: 'Boat connector',
    what: 'The round metal plug below the horn. It joins the panel with the batteries and the control room of the boat.',
    signal:
      'It brings 24 V through a 10 A fuse. Speed and generator current go out to the dials in the control room, and one more wire repeats every alarm there.',
    fault: 'The panel goes dark and the dials in the control room drop to zero, but the engine keeps running.',
  },
};
