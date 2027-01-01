import type { ElectricText } from '../../catalog';

export const housing = {
  housing: {
    name: 'Stator housing',
    material: 'Die-cast aluminum',
    what: 'A smooth aluminum tube around the stator. Long channels for coolant run through its wall from one end to the other.',
    purpose:
      'It holds the stator against the full motor torque and carries its heat into the coolant. The covers at both ends turn the coolant around and close the channels.',
    note: 'A diesel block must withstand burning gas. Here nothing burns, so a thin tube is enough, and its wall serves mainly as a cooler.',
    wear: [
      ['Coolant level falls without a visible leak', 'a bad joint at one of the two ends of the tube.'],
      ['Insulation warning in the instrument cluster', 'coolant has reached the windings.'],
    ],
    service: ['Volkswagen maintenance schedule: check coolant level and frost protection every 2 years.'],
  },
  tiebolts: {
    name: 'Tie bolts',
    material: 'Steel',
    what: 'Long bolts outside the stator housing. They run from the bearing shield at the free end to the intermediate housing at the gears.',
    purpose:
      'They clamp three castings together like a sandwich. Their steady tension presses the sealed joints shut and keeps both rotor bearings in line.',
    note: 'An engine holds its head down with bolts in the same way. Here they only have to resist sealing and torque, not combustion.',
    wear: [
      ['Damp line at the end of the stator housing', 'lost tension or damaged sealing compound.'],
      ['White crust around a bolt head', 'salt water between steel and aluminum.'],
    ],
  },
  shield: {
    name: 'Bearing shield',
    material: 'Die-cast aluminum',
    what: 'The cover at the free end of the motor. It carries one rotor bearing and has a deep chamber for all electrical connections.',
    purpose:
      'It centers the rotor in the stator and takes coolant from the inverter into the housing. The neck on top lets the three phase bars pass.',
    note: 'Such a cover once had only a bearing. Here it also replaces a cable: inverter and motor are joined directly, without orange phase leads outside.',
    wear: [
      ['Howling that rises with road speed', 'a worn bearing in this cover.'],
      ['Insulation warning after work on the inverter', 'a joint that was not sealed again correctly.'],
    ],
    service: [
      'Volkswagen SSP 811213: if inverter and motor were separated, a tightness test is required when they are assembled.',
    ],
  },
  shieldcover: {
    name: 'Connection cover',
    material: 'Die-cast aluminum',
    what: 'The lid over the chamber of the bearing shield. Behind it are the phase terminals and the plugs of both motor sensors.',
    purpose:
      'It keeps water, dust and fingers away from parts with high voltage. Take it off only after a qualified person has switched the system off and measured zero voltage.',
    note: 'On an engine, a cover like this hides a timing belt. Here it hides up to 450 V, which can kill without any warning.',
    wear: [
      ['Moisture inside the chamber', 'an old or broken bead of sealing compound.'],
      ['Traces of an earlier repair', 'read the history of the car before you go on.'],
    ],
    service: [
      'Volkswagen SSP 811213: covers over high-voltage parts use coded screws and must not be opened in normal service.',
    ],
  },
  sealant: {
    name: 'Sealing compound',
    material: 'Silicone rubber',
    what: 'Thin black beads in the joints at both ends of the stator housing and below the connection cover.',
    purpose:
      'They replace paper or rubber gaskets. The paste fills the joint, hardens in air, and keeps coolant inside and water outside.',
    note: 'A robot lays such a bead quickly and exactly. By hand, both faces must be clean, dry and free of grease first.',
    wear: [
      ['Weeping coolant at a joint', 'a gap in the bead or an old layer left below it.'],
      ['Loose strings of silicone inside', 'too much compound was used.'],
    ],
    service: ['Munro teardown of an ID.4: sealing compound is used between the housings instead of gaskets.'],
  },
  midcase: {
    name: 'Intermediate housing',
    material: 'Die-cast aluminum',
    what: 'The casting between motor and gears. One side closes the stator housing, and the other side is half of the gearbox.',
    purpose:
      'It holds the middle bearing of the rotor and one bearing of each gear shaft. Coolant leaves the motor through the port on top.',
    note: 'The electric motor of an older design has a gearbox bolted to it. Here both share one wall, which saves weight and keeps the shafts short.',
    wear: [
      ['Oil inside the motor', 'a worn seal around the rotor shaft in this wall.'],
      ['Cracks near a mounting leg', 'a hard impact or a worn rubber mount.'],
    ],
  },
  coolantlink: {
    name: 'Coolant link',
    material: 'Aluminum, rubber seals',
    what: 'A short pipe with two sealing rings between inverter and bearing shield. It can only be seen once the inverter is off.',
    purpose:
      'It passes the coolant from the electronics down into the motor. The rubber rings allow small movements and make up for tolerances.',
    note: 'A diesel needs several hoses for the same step. Here the two housings plug into each other, so there is no clamp to come loose.',
    wear: [
      ['Puddle between inverter and motor', 'a cut sealing ring.'],
      ['Coolant level falls after inverter work', 'a ring was twisted or used twice.'],
    ],
  },
  inlet: {
    name: 'Coolant inlet hose',
    material: 'Rubber hose, steel clamps',
    what: 'The hose that brings cool liquid from the front of the car to the port on the inverter.',
    purpose:
      'It feeds the electronics first, because they tolerate the least heat. The same liquid then cools the motor.',
    note: 'An engine hose carries liquid close to boiling. This circuit stays far cooler, so the hose lives longer, but trapped air harms it just as much.',
    wear: [
      ['Power drops on a long climb', 'trapped air, a kinked hose or a weak pump.'],
      ['Sweet smell or colored drops', 'a loose clamp or cracked hose.'],
    ],
    service: [
      'Munro teardown of an ID.4: coolant flows through the inverter first, then through the bearing shield and the motor.',
    ],
  },
  outlet: {
    name: 'Coolant outlet',
    material: 'Plastic elbow, rubber hose',
    what: 'A black elbow on top of the intermediate housing, with the hose that returns the warm coolant.',
    purpose:
      'It leads the heat of inverter and motor away. The car can use this heat or release it in the radiator at the front.',
    note: 'It sits high, so air bubbles in the motor rise toward it and leave with the flow instead of collecting above the windings.',
    wear: [
      ['Gurgling after filling', 'air is still in the circuit.'],
      ['Crack at the base of the elbow', 'brittle plastic or a careless lever.'],
    ],
  },
} satisfies Partial<ElectricText['parts']>;
