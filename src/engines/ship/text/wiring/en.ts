import type { ShipText } from '../../catalog';

export const wiring: ShipText['wiring'] = {
  unit: {
    name: 'Control cabinet',
    what: 'A steel cabinet at the front of the frame, under the lower platform. Every cable of the engine ends at a terminal inside it.',
    signal:
      'It compares all readings with their limits, sets the fuel through the governor and starts the blowers. Lamps and a small display show the state to the crew.',
    fault: 'A dark display with healthy fuses. The crew then controls the engine by hand and reads the gauges.',
  },
  speed: {
    name: 'Engine speed sensors',
    what: 'Two pickups on a bracket at the rear, close to the teeth of the turning wheel.',
    signal:
      'Each of the 120 teeth makes one pulse, so 127 rpm gives 254 pulses per second. One pickup sits a quarter of a tooth further on, and that tells the cabinet which way the engine turns.',
    fault: 'With one pickup lost, the other carries on. With both lost, the governor cannot hold the speed.',
  },
  turbo: {
    name: 'Turbocharger speed sensor',
    what: 'A coil with a magnet in the bearing casing of the turbocharger. Its tip reaches in to a small toothed ring on the shaft.',
    signal:
      'Six teeth pass in every turn. At 13,000 rpm that makes 1,300 pulses per second. The cabinet compares this speed with the load and the air pressure.',
    fault:
      'The reading drops to zero while the air pressure stays normal. If both fall, the turbocharger is dirty or damaged.',
  },
  exhaust: {
    name: 'Exhaust temperature sensors',
    what: 'One for each cylinder, screwed through the insulation into the exhaust receiver, just behind the exhaust valve.',
    signal:
      'Two different metals joined at the tip make about 0.04 mV per degree, or 16 mV at 400 °C. If one cylinder is 50 °C away from the average, the alarm sounds, and at 60 °C the engine slows down.',
    fault:
      'One hot cylinder means a leaking exhaust valve or a bad fuel valve, one cold cylinder means too little fuel.',
  },
  water: {
    name: 'Cooling water sensors',
    what: 'A probe with a round head in every outlet pipe, where the cooling water leaves the exhaust valve hot.',
    signal:
      'A thin platinum wire has 100 Ω at 0 °C and about 131 Ω at 80 °C. Three wires let the cabinet subtract the resistance of the cable itself.',
    fault: 'One cylinder running hot points to a closed valve or trapped air. All six together point to the pump.',
  },
  scavenge: {
    name: 'Scavenge air pressure sensor',
    what: 'A pressure cell on top of the scavenge air receiver, near the front.',
    signal:
      'It turns 0 to 4 bar into a current of 4 to 20 mA, so 2 bar means 12 mA. When the pressure is too low, the cabinet starts the auxiliary blowers.',
    fault: 'No current at all means a broken wire, because even zero pressure gives 4 mA.',
  },
  airtemp: {
    name: 'Scavenge air temperature sensor',
    what: 'A probe with a round head on top of the receiver, behind the air cooler.',
    signal:
      'Its platinum wire has about 116 Ω at 40 °C. Warmer air is thinner, so less of it fits into each cylinder, while colder air lets water drops form.',
    fault:
      'A slow rise means a dirty cooler or warm sea water. A sudden one can come from a fire in the scavenge space.',
  },
  fire: {
    name: 'Scavenge fire sensors',
    what: 'One for each cylinder, screwed into the wall of the cylinder frame under the camshaft case.',
    signal:
      'Its resistance falls as it warms. If one cylinder gets much warmer than the others, the cabinet gives an alarm and slows the engine down, because oil and soot may be burning in there.',
    fault: 'Trust the alarm first and test the sensor later. Never open a door to check.',
  },
  oil: {
    name: 'Oil pressure sensor',
    what: 'A pressure cell with a round head on the main oil pipe beside the bedplate.',
    signal:
      'It reports 0 to 4 bar as 4 to 20 mA. If the pressure drops too far, the cabinet first slows the engine down and then cuts off the fuel.',
    fault:
      'Look at the pressure gauge first. If it agrees with the alarm, the pump or a filter is to blame, not the sensor.',
  },
  oiltemp: {
    name: 'Oil temperature sensor',
    what: 'A probe with a round head in the main oil pipe, next to the pressure sensor.',
    signal:
      'It measures the oil before it reaches the bearings. About 117 Ω means 45 °C, which is normal. Hotter oil is thinner and carries less load.',
    fault: 'A steady rise means a dirty oil cooler or a stuck valve in its water pipe.',
  },
  bearing: {
    name: 'Thrust bearing sensor',
    what: 'A probe with a round head in the rear of the bedplate, at the height of the thrust bearing.',
    signal:
      'It watches the bearing that takes the whole push of the propeller. About 123 Ω means 60 °C. If it gets too hot, the cabinet slows the engine down and finally stops it.',
    fault: 'A quick rise is nearly always real: too little oil, or a ship pushing against ice or mud.',
  },
  mist: {
    name: 'Oil mist detector',
    what: 'A metal box on the exhaust side of the frame, between two relief valves. It draws in a little air from the crankcase.',
    signal:
      'A beam of light shines through the air. A hot bearing turns oil into fine mist, and the beam gets weaker. The alarm comes at about a hundredth of the amount that can explode.',
    fault: 'A dirty lens can give a false alarm. Slow down first, and clean the lens only after that.',
  },
  axial: {
    name: 'Axial vibration monitor',
    what: 'A sensor on the front casing that points at the end of the crankshaft from a short distance.',
    signal:
      'It measures how far the shaft moves forward and back with every firing, and reports it as 4 to 20 mA. The project guide requires it for engines with 5 or 6 cylinders.',
    fault:
      'If the reading rises, slow down and check the oil supply of the vibration damper. A sudden jump to zero is a broken wire.',
  },
  leak: {
    name: 'Fuel leak alarm',
    what: 'A float switch in the small box at the front, where the leak pipes of all high-pressure fuel pipes end.',
    signal:
      'If an inner fuel pipe cracks, the fuel runs through its outer jacket into this box. The float rises and closes a contact at 24 V.',
    fault:
      'Find the pipe that leaks and stop the engine before you touch it. Water in the box can raise the float too.',
  },
  level: {
    name: 'Water level switch',
    what: 'A float switch low on the chamber under the air cooler, where the water from the mist catcher collects.',
    signal:
      'The water should run out by itself. If it rises up to the float, the contact closes, before the air can carry water into the cylinders.',
    fault: 'First look for a blocked drain. If water keeps coming in dry weather, the air cooler leaks.',
  },
  rack: {
    name: 'Fuel index sensor',
    what: 'A position sensor on the front of the governor, at the end of the regulating shaft.',
    signal:
      'It reports the angle of the shaft as 4 to 20 mA. This angle sets how much fuel every pump delivers, so the cabinet knows how hard the engine works.',
    fault: 'If the reading does not follow the governor, look for a loose coupling or a pump that sticks.',
  },
  governor: {
    name: 'Governor motor',
    what: 'An electric motor with a gearbox on the front of the camshaft case. It turns the regulating shaft of the fuel pumps.',
    signal:
      'Two wires drive it either way. In heavy seas the propeller leaves the water again and again, and the governor cuts the fuel before the engine races.',
    fault:
      'Speed that swings up and down, or a shaft that no longer moves. The crew then sets the fuel with the handwheel on the console.',
  },
  stop: {
    name: 'Emergency stop valve',
    what: 'A solenoid valve on top of the governor. A thin copper pipe leads from it to all six fuel pumps.',
    signal:
      'At 24 V it lets compressed air into the pipe. The air opens a valve on each pump, the fuel pressure collapses and injection ends within one turn.',
    fault: 'It must work on the first try, so the crew tests it before the ship leaves port.',
  },
  startair: {
    name: 'Starting air solenoid',
    what: 'A solenoid on the air drive of the main starting valve at the front of the engine.',
    signal:
      'At 24 V it opens the main valve, and air at up to 30 bar flows to the cylinders. The cabinet closes it as soon as the engine fires.',
    fault:
      'The engine does not move, although the air bottles are full. The crew can start it from the console instead.',
  },
  blowers: {
    name: 'Auxiliary blower motors',
    what: 'The two blue motors below the scavenge air receiver. Their cables run up the frame from below.',
    signal:
      'Each has 43 kW and takes about 70 A at 440 V in three phases. The cabinet starts them one after the other, and stops them when the turbocharger can manage alone.',
    fault: 'One failed blower makes starting difficult. Check the fan for dirt before the motor.',
  },
  turning: {
    name: 'Turning gear motor',
    what: 'The upright blue motor beside the turning wheel, with a switch on its small gear.',
    signal:
      'Three phases at 440 V turn the engine for maintenance. Two thin wires tell the cabinet that the small gear is in mesh, and it then blocks the starting air.',
    fault: 'Start stays blocked with the gear pulled out. The switch is out of place or its wire is broken.',
  },
  power: {
    name: 'Motor power connector',
    what: 'A round metal plug below the cabinet. It brings power from the ship’s generators.',
    signal:
      'Three phases at 440 V with a 160 A fuse in each. They feed the two blowers and the turning gear, which never runs together with them.',
    fault: 'The blowers stay silent and the engine will not start. A running engine at high load does not notice.',
  },
  vehicle: {
    name: 'Ship connector',
    what: 'A round metal plug at the front of the frame, below the cylinder oil pumps. It joins the cabinet with the bridge and the control room.',
    signal:
      'It brings 24 V from batteries, so the cabinet stays alive in a blackout. A twisted pair of wires carries orders and readings at 250,000 bits per second.',
    fault: 'With no data from the bridge, the engine keeps its speed, and the crew takes over beside it.',
  },
};
