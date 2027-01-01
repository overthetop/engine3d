import type { VTwinText } from '../../catalog';

export const topEnd = {
  heads: {
    name: 'Cylinder Heads',
    material: 'Cast aluminum',
    what: 'One head on each cylinder, with a chamber, two ports, fins and a deck for the rocker box.',
    purpose:
      'It closes the cylinder and holds valves, plug and compression release. It gets hotter than any other casting of the engine.',
    note: 'Both intake ports face into the V and share one throttle. Both exhaust ports face away from it, the front one into the wind.',
    wear: [
      ['Pinging under load', 'a hot head, carbon or poor fuel.'],
      ['Oil smoke after coasting', 'worn valve guides.'],
    ],
    service: [
      'While running in, keep the heads below 225 °F (107 °C) at the sensor.',
      'S&S mounts the temperature sensor on the front head, and the knock sensor on the rear one.',
    ],
  },
  headbolts: {
    name: 'Head Bolts',
    material: 'Plated steel sleeve nuts',
    what: 'Eight long nuts that go through the heads onto the studs.',
    purpose:
      'They press head, gasket and cylinder onto the crankcase. Their last quarter turn stretches the studs a known amount.',
    note: 'They hide below the rocker boxes. So they cannot be tightened again without taking the boxes off, and S&S leaves them out of the regular check.',
    wear: [
      ['Leak at the head gasket', 'bolts tightened in one go.'],
      ['Warped head', 'a wrong order.'],
    ],
    service: ['Tighten in three steps: 8 ft-lb (11 Nm), then 18 ft-lb (24 Nm), then 90° more. Oil the threads.'],
  },
  intakevalves: {
    name: 'Intake Valves',
    material: 'Stainless steel',
    what: 'The larger valve of each head, on the side towards the V.',
    purpose: 'It opens to let the fresh mixture in, and seals while the gas burns. A spring closes it again.',
    note: 'It opens more than 16 mm, about twice as far as in the small cars here. With only two valves, lift must make up for it.',
    wear: [
      ['Weak compression in one cylinder', 'a burned or bent valve.'],
      ['Popping back into the intake', 'a valve that does not close.'],
    ],
    service: [
      'Lift with the 640 camshaft: 0.640 in (16.26 mm).',
      'Opens 25° before top dead center, closes 60° after bottom dead center.',
    ],
  },
  exhaustvalves: {
    name: 'Exhaust Valves',
    material: 'Heat-resistant steel',
    what: 'The smaller valve of each head, on the side away from the V.',
    purpose:
      'It lets the burned gas out. It gets red hot under load, and can give off its heat only through seat and guide.',
    note: 'In an air-cooled head this is the hottest moving part. A mixture that is too lean wears it first.',
    wear: [
      ['Hissing in the exhaust', 'a burned edge.'],
      ['Popping in the pipes while coasting', 'a leaking valve, or false air.'],
    ],
    service: ['Opens 65° before bottom dead center, closes 20° after top dead center.'],
  },
  seats: {
    name: 'Valve Seats',
    material: 'Hard iron alloy',
    what: 'Four hard rings pressed into the soft aluminum of the heads.',
    purpose: 'The valves close against them. They seal, and take most of the heat out of the valve.',
    note: 'Aluminum alone would be beaten down in a short time. The rings are pressed in so firmly that the head must be hot to change them.',
    wear: [
      ['Valve moves up over time', 'a worn seat.'],
      ['Ring comes loose', 'an overheated head.'],
    ],
    service: [
      'Press fit: 0.0050–0.0070 in (0.127–0.178 mm).',
      'Width, intake: 0.031 in (0.787 mm), worn 0.041 in (1.041 mm) at most. Exhaust: 0.047 in (1.194 mm), worn 0.057 in (1.448 mm) at most.',
    ],
  },
  guides: {
    name: 'Valve Guides & Seals',
    material: 'Bronze, rubber seal',
    what: 'Four bronze sleeves in which the valve stems slide, each with a rubber seal on top.',
    purpose:
      'They keep the valves straight above their seats and carry heat away. The seals keep oil out of the ports.',
    note: 'The rocker arms push a little sideways, and there is much oil in the box above. So guides and seals wear together.',
    wear: [
      ['Blue smoke at start-up', 'hard seals.'],
      ['Ticking and uneven idle', 'too much play at the stem.'],
    ],
    service: [
      'Play, intake: 0.0012–0.0020 in (0.030–0.051 mm), worn 0.0035 in (0.089 mm) at most.',
      'Play, exhaust: 0.0017–0.0025 in (0.043–0.064 mm), worn 0.0040 in (0.102 mm) at most.',
    ],
  },
  springs: {
    name: 'Valve Springs',
    material: 'Spring steel',
    what: 'An outer and an inner spring on each valve.',
    purpose: 'They close the valves and keep tappet, pushrod and rocker arm in touch with the camshaft.',
    note: 'They also have to bring a long pushrod back. This is one reason why such an engine turns more slowly than one with overhead camshafts.',
    wear: [
      ['Loss of power near top speed', 'tired springs.'],
      ['Misfire and clatter', 'a broken spring.'],
    ],
    service: ['S&S wants at least 0.025 in (0.635 mm) of room between the springs and the rocker box.'],
  },
  retainers: {
    name: 'Retainers & Keepers',
    material: 'Titanium, steel',
    what: 'A collar on top of each pair of springs, and two small wedges that lock it on the valve.',
    purpose:
      'The springs push the collar up, and it pulls the valve closed. The harder they push, the tighter the wedges hold.',
    note: 'S&S sets how far the valve stem may stand above the head. If it stands higher, the spring no longer fits.',
    wear: [
      ['Valve falls into the cylinder', 'a keeper that came out.'],
      ['Scratches inside the rocker box', 'a collar that touches it.'],
    ],
    service: ['Height of the valve tip: 2.045–2.060 in (51.94–52.32 mm), worn 2.080 in (52.83 mm) at most.'],
  },
  rockerbase: {
    name: 'Rocker Box Bases',
    material: 'Aluminum',
    what: 'The lower half of the box on each head. The springs stick out through two round windows.',
    purpose:
      'It makes an oil-tight room around the rocker arms and carries their support. Oil runs from here back to the crankcase.',
    note: 'The pushrods come up through two holes at its end. In engines with overhead camshafts this box would be the cam cover.',
    wear: [
      ['Oil runs down the cylinder', 'a leaking joint at the base.'],
      ['Dull knock from above', 'a spring that touches the box.'],
    ],
    service: ["Bolts of the base, 5/16 inch: 15–18 ft-lb (20–24 Nm). Tighten them in S&S's order."],
  },
  rockergaskets: {
    name: 'Rocker Box Gaskets',
    material: 'Coated sheet, rubber',
    what: 'A gasket below each box, a rubber seal below its cover, and a small O-ring.',
    purpose:
      'They keep the oil inside. The upper seal is rubber, so the cover can be taken off and put back many times.',
    note: 'These are the joints you open most often on this engine. Clean faces help more than extra sealant.',
    wear: [
      ['Oil mist on the fins', 'a flattened seal.'],
      ['Leak right after the work', 'a pinched seal or a missing O-ring.'],
    ],
  },
  rockershafts: {
    name: 'Rocker Shafts',
    material: 'Hardened steel',
    what: 'Four short hollow shafts, one in each rocker arm.',
    purpose:
      'The arms swing on them, and oil comes through their bore. A notch lets one bolt of the support pass and stops the shaft from turning.',
    note: 'The notch must line up with its bolt, or the bolt cannot be pushed in. S&S wants the notches to face away from the middle of the engine.',
    wear: [
      ['Ticking from the rocker box', 'worn shaft or bushing.'],
      ['Bolt does not go in', 'shaft turned the wrong way.'],
    ],
    service: ['Play in the bushing: 0.0007–0.0018 in (0.018–0.046 mm), worn 0.0035 in (0.089 mm) at most.'],
  },
  rockerarms: {
    name: 'Roller Rocker Arms',
    material: 'Forged steel',
    what: 'Four arms, each with a cup for the pushrod and a roller for the valve.',
    purpose:
      'The pushrod lifts one end, and the other end pushes the valve open. The roller rolls over the tip of the valve and does not rub it.',
    note: 'The longer side is at the valve. So the valve moves farther than the pushrod, and the lobes can stay small.',
    wear: [
      ['Loud ticking on one valve', 'a worn roller or cup.'],
      ['Misfire and noise', 'a broken arm.'],
    ],
    service: ['Endplay on the shaft: 0.001–0.012 in (0.025–0.305 mm).'],
  },
  rockersupports: {
    name: 'Rocker Arm Supports',
    material: 'Aluminum',
    what: 'A bridge in each rocker box that holds both shafts.',
    purpose: 'It takes the force of the springs through the shafts, and passes it by four bolts into the head.',
    note: 'It presses on springs while you tighten it. So S&S asks for a few turns at each bolt in turn, and then a wait until the tappets have given way.',
    wear: [
      ['All valves of one head tick', 'loose bolts.'],
      ['Bent pushrod after the work', 'engine turned too early.'],
    ],
    service: [
      'Bolts: 15–18 ft-lb (20–24 Nm).',
      'Wait five to ten minutes. Turn the engine only when both pushrods can be turned by hand.',
    ],
  },
  rockercovers: {
    name: 'Rocker Covers',
    material: 'Die-cast aluminum, chrome',
    what: 'The chrome lids on top of both rocker boxes.',
    purpose: 'They close the boxes and keep the oil in. Six screws with soft washers hold each one.',
    note: 'The box is made of several layers. So the lid comes off alone, and you can look at the rocker arms at once.',
    wear: [
      ['Oil at the edge of the lid', 'an old seal, or a screw without its washer.'],
      ['Chrome flakes off', 'water and salt.'],
    ],
    service: ['Screws, 1/4 inch: 100–120 in-lb (11–14 Nm).'],
  },
  releases: {
    name: 'Compression Releases',
    material: 'Steel with an electric coil',
    what: 'A small electric valve in each head, on the drive side.',
    purpose:
      'It opens while the starter turns. Some pressure gets out, so the starter and the battery have less to do.',
    note: 'A cylinder of one liter at 10.8:1 is hard to turn over. Car engines have smaller cylinders and need no such help.',
    wear: [
      ['Starter struggles on a hot engine', 'a valve that does not open.'],
      ['Hissing while riding', 'a valve that leaks.'],
    ],
    service: ['Torque: 32–37 ft-lb (43–50 Nm), with anti-seize.'],
  },
} satisfies Partial<VTwinText['parts']>;
