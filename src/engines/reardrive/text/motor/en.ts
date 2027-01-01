import type { RearDriveText } from '../../catalog';

export const motor = {
  stator: {
    name: 'Stator core',
    material: 'Stacked electrical steel sheets',
    what: 'The iron part that stands still around the rotor. It has 54 slots for copper inside, and 54 small channels for oil near its outside.',
    purpose:
      'It leads the magnetic field to the rotor, and its teeth take the turning force. Oil enters in the middle and flows through the channels to both ends.',
    note: 'The oil touches the steel right where heat arises. The stator is only 225 mm across and 134 mm long, about the size of a cooking pot.',
    wear: [
      ['Reduced power on long climbs', 'oil channels blocked by dirt or old oil.'],
      ['High whine, louder than before', 'a loose core.'],
    ],
  },
  liners: {
    name: 'Slot liners',
    material: 'Insulating paper',
    what: 'Thin folded papers, one in each of the 54 slots of the stator.',
    purpose: 'They keep the copper of the coils apart from the steel, which is joined to the body of the car.',
    note: 'Each paper is thinner than a fingernail, yet it holds back 350 V. Oil does not harm it, but heat makes it brittle over the years.',
    wear: [
      ['Insulation warning', 'a paper worn through by a moving wire.'],
      ['Insulation falls only when hot', 'aged paper or dirty oil.'],
    ],
  },
  windings: {
    name: 'Windings',
    material: 'Round enameled copper wire, cord',
    what: 'Bundles of thin round copper wire that run through the slots and bend over at both ends. Cord ties them together, and resin makes them hard.',
    purpose:
      'They carry the three currents that make the turning field. Oil sprays onto the bends, the hottest place in the motor.',
    note: 'Many thin wires suffer less from fast currents than a few thick bars. The other electric drive on this page uses flat hairpins instead.',
    wear: [
      ['Sudden loss of drive with a fault message', 'a short circuit between two wires.'],
      ['Slowly falling insulation value', 'enamel aged by heat and vibration.'],
    ],
  },
  leads: {
    name: 'Winding leads',
    material: 'Copper, orange sleeves',
    what: 'Three thick ends of the windings in orange sleeves. Each ends in a flat lug at the tunnel of the gear housing.',
    purpose: 'They bring the current of each phase from the bars to its coils.',
    note: 'There is no cable between inverter and motor. These leads and three short bars are the whole way, which saves weight and loss.',
    wear: [
      ['Shuddering and a fault in one phase', 'a loose lug.'],
      ['Burnt smell in the oil', 'a lead has overheated.'],
    ],
  },
  windingsensor: {
    name: 'Winding temperature sensor',
    material: 'Thermistor, insulated wires',
    what: 'A tiny sensor pushed between the copper bends, with thin wires to the end cover.',
    purpose: 'It tells the inverter how hot the copper is. Before it gets too hot, the car reduces the power.',
    note: 'It measures at one spot only. The inverter calculates the rest from current and oil temperature.',
    wear: [
      ['Reduced power even when cold', 'a broken sensor wire.'],
      ['Strange values after a repair', 'the sensor has slipped out of the coils.'],
    ],
  },
  oilrings: {
    name: 'Oil spray rings',
    material: 'Heat-resistant plastic',
    what: 'Two light plastic rings, one at each end of the stator. Small nozzles all around point inward at the copper.',
    purpose:
      'They catch the oil that leaves the channels of the stator and spray it evenly onto the ends of the windings. From there it drips back down.',
    note: 'Plastic does not conduct, so it can sit close to copper under high voltage. Without these rings the upper windings would stay dry.',
    wear: [
      ['Overheating warning in spite of enough oil', 'clogged nozzles.'],
      ['Pieces of plastic in the filter', 'a cracked ring.'],
    ],
  },
  rotor: {
    name: 'Rotor core',
    material: 'Stacked electrical steel sheets',
    what: 'The iron drum that turns inside the stator. It is built from four short stacks, and wide slots under its surface hold the magnets.',
    purpose:
      'It leads the field of the magnets across an air gap of only 0.7 mm. The pull on its rim is the torque of the motor.',
    note: 'About half the work is done by plain iron: the slots leave paths that line up with the field by themselves. Each stack is turned a little further than the last.',
    wear: [
      ['Scraping noise', 'the rotor touches the stator, usually after a bearing failure.'],
      ['Vibration that grows with speed', 'the rotor is out of balance.'],
    ],
  },
  magnets: {
    name: 'Permanent magnets',
    material: 'Neodymium, iron and boron',
    what: 'Forty-eight flat magnets, two in a wide V at each of the six poles, in four stacks. Each one is glued together from thin slices.',
    purpose:
      'They give the rotor a strong field that needs no current, so the motor wastes little energy in steady driving.',
    note: 'Thin slices with glue between them stop stray currents, which would heat a solid magnet. Too much heat weakens a magnet for good.',
    wear: [
      ['Less torque after severe overheating', 'the magnets have lost part of their strength.'],
      ['Rattle inside the motor', 'a cracked magnet has come loose.'],
    ],
  },
  endplates: {
    name: 'Rotor end plates',
    material: 'Aluminum discs, steel rings',
    what: 'Two aluminum discs that close the rotor at both ends, each held by a steel ring on the shaft.',
    purpose:
      'They press the sheets together and keep the magnets from sliding out. Small holes are drilled into their rims until the rotor runs true.',
    note: 'At full speed the rim of the rotor moves at about 500 km/h. Even a gram in the wrong place would shake the whole car.',
    wear: [
      ['Vibration at high speed', 'a balancing hole was covered or a plate has shifted.'],
      ['Ticking in the motor', 'a loose ring on the shaft.'],
    ],
  },
  shaft: {
    name: 'Rotor shaft with first gear',
    material: 'Hardened alloy steel',
    what: 'A wide hollow shaft, 70 mm thick inside the rotor. A gear with 31 slanted teeth is cut into one end.',
    purpose:
      'It passes the torque of the rotor to the gears. Oil flows through its center and is thrown from small holes onto the windings.',
    note: 'Shaft and first gear are one piece, so the torque crosses no joint. A worn tooth means a new rotor.',
    wear: [
      ['Whine under load', 'worn or pitted teeth on the first gear.'],
      ['Clicking when the pull changes direction', 'too much play in the gears.'],
    ],
  },
  innerbearing: {
    name: 'Inner rotor bearing',
    material: 'Steel races, ceramic balls',
    what: 'A ball bearing in the wall of the gear housing, between the rotor and the first gear.',
    purpose: 'It carries the rotor at the side where the gear pushes on it, so it has the heaviest load of the three.',
    note: 'Its balls are ceramic. They do not conduct, so the inverter cannot send small sparks through the bearing and burn ripples into it.',
    wear: [
      ['Hum or growl that rises with motor speed', 'worn races.'],
      ['Metal dust in the filter', 'the bearing is breaking up.'],
    ],
  },
  rearbearing: {
    name: 'Rear rotor bearing',
    material: 'Steel races, ceramic balls',
    what: 'A ball bearing in the end cover, at the free end of the rotor.',
    purpose: 'It keeps the rotor in the middle of its air gap, which is thinner than a credit card.',
    note: 'It has little to carry, but it turns faster than any bearing in an engine: up to 18,000 turns per minute.',
    wear: [
      ['High whistling from the end cover', 'a dry or worn bearing.'],
      ['Unsteady signal of the position sensor', 'the shaft has too much play here.'],
    ],
  },
  pinionbearing: {
    name: 'Outer pinion bearing',
    material: 'Steel races, ceramic balls',
    what: 'A small ball bearing behind the first gear, in the outer half of the gear housing.',
    purpose: 'It supports the end of the shaft, so that the gear does not bend away from its partner under load.',
    note: 'With three bearings the shaft is held on both sides of the gear. They must be in line within hundredths of a millimeter.',
    wear: [
      ['Whine only under strong pull', 'play in this bearing.'],
      ['Noise on the inverter side of the gears', 'worn races.'],
    ],
  },
  groundring: {
    name: 'Shaft grounding ring',
    material: 'Copper ring, conductive bristles',
    what: 'A copper ring with fine bristles that touch the turning shaft, beside the rear bearing.',
    purpose: 'It leads stray voltage from the shaft to the housing before it can jump through a bearing.',
    note: 'The fast switching of the inverter charges the shaft like a comb in dry hair. An engine has no such problem.',
    wear: [
      ['Humming bearings in a motor of low mileage', 'worn bristles let the sparks pass the bearings.'],
      ['Radio noise while driving', 'the ring has lost contact.'],
    ],
  },
  senderwheel: {
    name: 'Sender wheel',
    material: 'Electrical steel',
    what: 'A steel disc with three waves on the end of the shaft.',
    purpose:
      'As it turns, its waves come closer to the coils of the sensor and move away again. That tells the angle of the rotor.',
    note: 'There is one wave for each pair of poles, so the signal repeats exactly as often as the current.',
    wear: [
      ['Jerking after a repair', 'the disc sits at the wrong angle.'],
      ['Drive fails at certain angles', 'a damaged wave.'],
    ],
  },
} as const satisfies Partial<RearDriveText['parts']>;
