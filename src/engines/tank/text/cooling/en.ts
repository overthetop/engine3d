import type { TankText } from '../../catalog';

export const cooling = {
  fanshafts: {
    name: 'Fan Drive Shafts',
    material: 'Steel with bevel gears',
    what: 'Two upright shafts, each with a pair of bevel gears at its foot.',
    purpose:
      'They turn the drive of the accessory shaft upward and double its speed, so the fans turn at 4,800 rpm at full speed.',
    note: 'The ship and car engines here move water with a pump. This one spends its power on moving air.',
    wear: [
      ['Fan runs unevenly', 'a worn bearing or spline.'],
      ['Growl from the V', 'bevel gears without oil.'],
    ],
    service: ['The fans turn 2:1 to the crankshaft (WP 0003).'],
  },
  fantowers: {
    name: 'Fan Drive Housings',
    material: 'Cast aluminum',
    what: 'Two towers in the V with the upright shafts and their bearings.',
    purpose: 'They carry the fans, and lead oil to the clutches on top.',
    note: 'The injection pump stands between them, with very little room on either side.',
    wear: [
      ['Oil in the V below a fan', 'a seal at the top of the tower.'],
      ['Fan touches its ring', 'a bent shaft or a loose tower.'],
    ],
    service: ['Rear fan drive: WP 0168. Front fan drive and housing: WP 0169.'],
  },
  fanclutches: {
    name: 'Fan Clutches',
    material: 'Steel and friction disks',
    what: 'A pack of disks on top of each tower, between shaft and fan.',
    purpose: 'They slip when the engine speeds up or stops suddenly. So the heavy fan does not break its gears.',
    note: 'It works like an overload clutch. The fan of a truck uses a clutch to save power instead.',
    wear: [
      ['Engine gets hot, one fan is slow', 'worn disks.'],
      ['Scorched smell from the top', 'a clutch that always slips.'],
    ],
    service: [
      'Slip torque 25–42 lb-ft (34–57 Nm), measured at the nut of the fan (WP 0045).',
      'Disks 0.1860 and 0.1900 in thick (4.72 and 4.83 mm), wear limit 0.1840 in (4.67 mm).',
    ],
  },
  fans: {
    name: 'Cooling Fans',
    material: 'Cast magnesium alloy',
    what: 'Two wide fans lying flat on top of the engine.',
    purpose:
      'They move the air through the oil coolers and past the fins of the cylinders. At full speed that is 20,000 cubic feet (570 m³) a minute.',
    note: 'They take the place of the whole water cooling: no pump, no radiator, no hoses, and nothing that freezes.',
    wear: [
      ['High oil temperature', 'dirty fins, or a slow fan.'],
      ['Scraping noise', 'a tip that touches its ring.'],
    ],
    service: [
      'Nut, WP 0174: 600–625 in-lb (68–71 Nm), with a new cotter pin.',
      'Gap at the tips at least 0.062 in (1.57 mm) at four points (WP 0054).',
    ],
  },
  fanhousings: {
    name: 'Fan Rings',
    material: 'Sheet aluminum',
    what: 'A ring round each fan, bolted to the deck.',
    purpose: 'A narrow gap at the tips keeps the air from flowing back round the blades.',
    note: 'The ring can be shifted on its screws. That is how the gap is set.',
    wear: [
      ['Less air and a hot engine', 'a dented ring, or a gap too wide.'],
      ['Ticking at each turn', 'a ring that has moved.'],
    ],
    service: ['Shift the ring until the gap is at least 0.062 in (1.57 mm) all round, then tighten and check again.'],
  },
  fanvanes: {
    name: 'Fan Vane Housings',
    material: 'Cast aluminum',
    what: 'A star of fixed vanes in a ring over each fan.',
    purpose:
      'They take the swirl out of the air, so that the fan wastes less power on it. They also keep hands and tools away.',
    note: 'Jet engines use the same trick with their fixed rows of vanes.',
    wear: [
      ['Rattle on top', 'a screw that fell out.'],
      ['Broken vane', 'somebody stood on it.'],
    ],
    service: [
      'The screws have three lengths: the longest at the flywheel end, the shortest in the middle, medium ones at the damper end (WP 0054).',
    ],
  },
  topshroud: {
    name: 'Top Shroud',
    material: 'Sheet aluminum',
    what: 'The deck over the whole engine, with two round openings for the fans.',
    purpose: 'It closes the space over the cylinders, so that all the air must pass the coolers and the fins.',
    note: 'Without its deck the engine overheats, although both fans turn. A missing cover matters here.',
    wear: [
      ['Hot engine after a repair', 'an access cover left open.'],
      ['Loose dirt under the deck', 'torn seals at the edge.'],
    ],
    service: ['Twelve self-locking nuts hold it, always with new ones (WP 0055).'],
  },
  coolerframes: {
    name: 'Cooler Frames',
    material: 'Aluminum',
    what: 'A frame along each side that carries the coolers.',
    purpose: 'It holds the coolers in the stream of air and seals their edges with rubber.',
    note: 'With coolers and frame off, the cylinders can be reached from the side.',
    wear: [
      ['Coolers shake', 'a cracked bracket.'],
      ['Air passes beside the cooler', 'a torn rubber strip.'],
    ],
    service: ['Frames and access covers: WP 0090.'],
  },
  enginecoolers: {
    name: 'Engine Oil Coolers',
    material: 'Aluminum',
    what: 'Two coolers at the front, one on each side of the engine.',
    purpose:
      'Hot oil flows through flat tubes, and the air of the fans takes its heat. The oil carries a large part of the heat of this engine.',
    note: 'In a car, water cools the oil. Here it is the air alone.',
    wear: [
      ['Oil hotter than 250 °F (121 °C)', 'dirt between the fins, or a stuck valve.'],
      ['Oil film on the cooler', 'a cracked tube.'],
    ],
    service: [
      'A thermostat valve leads cold oil past the cooler. It closes at 148 °F (64 °C), and opens again at 90–125 psi (6.2–8.6 bar).',
      'Normal oil temperature 180 °F (82 °C).',
    ],
  },
  transcoolers: {
    name: 'Transmission Oil Coolers',
    material: 'Aluminum',
    what: 'Two more coolers of the same kind, behind those of the engine.',
    purpose: 'They cool the oil of the transmission, which gets very hot when the tank steers and brakes.',
    note: 'The oil of engine and transmission never mix, although their coolers look the same.',
    wear: [
      ['Transmission too hot, engine normal', 'these coolers are dirty.'],
      ['Low oil in the transmission', 'a leaking tube here.'],
    ],
    service: ['Engine and transmission coolers: WP 0072.'],
  },
  coolerscreens: {
    name: 'Cooler Screens',
    material: 'Steel wire in frames',
    what: 'Four wire screens on the outside of the coolers.',
    purpose: 'They keep leaves, stones and tools out of the soft fins of the coolers.',
    note: 'Off the road they fill up fast. A look at them is the first step when the engine gets hot.',
    wear: [
      ['Oil temperature climbs slowly', 'a blocked screen.'],
      ['Bent cooler fins', 'a screen that was left off.'],
    ],
    service: ['The wiring harness is strapped over them. Move it aside first (WP 0089).'],
  },
  deflectors: {
    name: 'Cylinder Deflectors',
    material: 'Sheet aluminum',
    what: 'Thin plates between the cylinders, and round the first and last of each bank.',
    purpose: 'They press the air close to the fins all round, also on the side away from the stream.',
    note: 'Every air-cooled engine with many cylinders needs them, aircraft engines too. Without them the rear of a cylinder gets too hot.',
    wear: [
      ['One cylinder too hot', 'a missing or bent plate.'],
      ['Rattle between the cylinders', 'a loose screw.'],
    ],
    service: ['Deflectors and shrouds: WP 0127. Fit all of them before the engine runs.'],
  },
  endshrouds: {
    name: 'End & Turbocharger Shrouds',
    material: 'Sheet steel',
    what: 'Walls at the front and rear, and plates round the turbochargers.',
    purpose: 'They keep the hot air of the exhaust apart from the cooling air.',
    note: 'Hot and cold are close together in a tank. These plain sheets keep the fans from breathing hot air.',
    wear: [
      ['High oil temperature at idle', 'a gap in a wall.'],
      ['Burned paint near a turbocharger', 'a plate left off.'],
    ],
    service: ['Turbocharger and transmission shrouds: WP 0095.'],
  },
} satisfies Partial<TankText['parts']>;
